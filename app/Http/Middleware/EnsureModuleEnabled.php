<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Nwidart\Modules\Contracts\ActivatorInterface;
use Symfony\Component\HttpFoundation\Response;

/**
 * Makes a disabled module unreachable.
 *
 * A module's own routes disappear when it is disabled, but routes that live in
 * the application's routes/*.php files (or in routes/plugin.php) can still point
 * at a disabled module's controllers. Those are answered with a 404 here.
 */
class EnsureModuleEnabled
{
    public function __construct(private ActivatorInterface $activator) {}

    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $action = $request->route()?->getActionName();

        if (is_string($action) && preg_match('/^Modules\\\\([A-Za-z0-9]+)\\\\/', $action, $matches) === 1) {
            if ($this->activator->hasStatus($matches[1], false)) {
                abort(404);
            }
        }

        return $next($request);
    }
}
