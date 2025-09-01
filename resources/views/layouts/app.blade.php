<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>E-commerce Ethiopia</title>
    @vite('resources/css/app.css')
</head>
<body class="bg-gray-100">
    <nav class="p-4 bg-white shadow">
        <a href="{{ url('/') }}" class="font-bold">Home</a>
        <a href="{{ route('login') }}" class="ml-4">Log in</a>
        <a href="{{ route('register') }}" class="ml-4">Register</a>
    </nav>

    <main class="p-4">
        @yield('content')
    </main>
</body>
</html>
