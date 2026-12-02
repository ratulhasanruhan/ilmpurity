<?php

namespace Modules\Billing\Http\Middleware;

use Closure;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Sends the buyer to the page a Payable asked for after a successful payment.
 *
 * Every gateway ends its callback by redirecting to the student courses tab,
 * which is right for courses and exams but wrong for anything else a module
 * sells. A Payable stores its own return URL in the session while the payment
 * is recorded; this swaps it into the redirect that is about to be sent, so
 * no gateway controller has to know about it.
 */
class PayableReturnRedirect
{
    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $returnUrl = $request->hasSession() ? $request->session()->pull('payable_return_url') : null;

        if ($returnUrl && $response instanceof RedirectResponse) {
            $response->setTargetUrl($returnUrl);
        }

        return $response;
    }
}
