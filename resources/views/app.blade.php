<!DOCTYPE html>
<html lang="{{ session()->get('locale', 'id') }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title inertia>{{ config('app.name', 'Perpustakaan') }}</title>

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=inter:400,500,600&display=swap" rel="stylesheet" />

    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', 'resources/css/app.css'])
    @inertiaHead
    
    <script>
        window.LOCALE = "{{ session()->get('locale', 'id') }}";
    </script>
</head>
<body class="font-sans antialiased">
    @inertia
</body>
</html>