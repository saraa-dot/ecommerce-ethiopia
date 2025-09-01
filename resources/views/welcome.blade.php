<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Ecommerce Ethiopia</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
<div id="app"></div>


        <!-- Vite React Refresh & Assets -->
        @viteReactRefresh
        @vite(['resources/js/app.jsx'])
    </head>
    <body>
        <!-- React Root Element -->
        <div id="root"></div>
    </body>
</html>