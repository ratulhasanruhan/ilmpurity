<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Services\MailConfigurator;

uses(RefreshDatabase::class);

it('keeps the default mailer when the SMTP settings are missing', function () {
    config(['mail.default' => 'log']);

    (new MailConfigurator)->ensureConfigured();

    expect(config('mail.default'))->toBe('log');
});
