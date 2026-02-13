<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="csrf-token" content="{{ csrf_token() }}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('/assets/css/styles.css') }}">
<link rel="shortcut icon" href="{{ asset('/assets/images/logo.png')
}}" />
<script
    src="https://app.sandbox.midtrans.com/snap/snap.js"
    data-client-key="{{ config('Mid-client-HaYimP5W2x6jKkF3') }}">
</script>
@viteReactRefresh
@vite('resources/js/app.jsx')
@inertiaHead
</head>
<body class="hold-transition sidebar-mini">
@inertia
<script
src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/js/bootstrap.bund
le.min.js"></script>


</body>
</html>