<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

         $response->headers->set(
            'Content-Security-Policy-Report-Only',
            "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self';"
        );


        return $response;
    }
}