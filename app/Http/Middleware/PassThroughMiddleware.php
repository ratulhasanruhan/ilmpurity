<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Stands in for a middleware alias that a disabled module would have
 * registered, so routes in other modules that still reference the alias keep
 * working instead of failing with "Target class does not exist".
 */
class PassThroughMiddleware
{
    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        return $next($request);
    }
}
