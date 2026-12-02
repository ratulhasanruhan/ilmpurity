<?php

namespace Modules\TutorBooking\Services;

use App\Http\Middleware\SmtpConfig;
use Illuminate\Http\Request;
use Throwable;

/**
 * Applies the site's saved SMTP settings outside a normal web request.
 *
 * Mentor LMS reads mail settings from the database in the `smtpConfig`
 * middleware, which does not run for the scheduler or for the throttled tick
 * that runs after a response. Without this, those emails would use the
 * default mailer instead of the one the admin configured.
 */
class MailConfigurator
{
    private bool $configured = false;

    public function ensureConfigured(): void
    {
        if ($this->configured) {
            return;
        }

        $this->configured = true;
        $default = config('mail.default');

        try {
            app(SmtpConfig::class)->handle(Request::create('/'), fn () => response('ok'));
        } catch (Throwable) {
            // Mail simply falls back to the default mailer.
        }

        // Missing or half-filled settings must never leave the site without a mailer.
        if (! is_string(config('mail.default')) || config('mail.default') === '') {
            config(['mail.default' => $default]);
        }
    }
}
