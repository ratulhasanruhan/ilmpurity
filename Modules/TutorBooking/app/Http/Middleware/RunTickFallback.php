<?php

namespace Modules\TutorBooking\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Modules\TutorBooking\Services\TickService;
use Symfony\Component\HttpFoundation\Response;

/**
 * Runs the tick after the response has been sent, on any web request.
 *
 * Throttled to once per interval, so it costs the visitor nothing: the work
 * happens in terminate(), when the browser already has the page.
 */
class RunTickFallback
{
    public function __construct(private TickService $tick) {}

    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        return $next($request);
    }

    public function terminate(Request $request, Response $response): void
    {
        $this->tick->runThrottled('web');
    }
}
