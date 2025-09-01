@extends('layouts.app')

@section('content')
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ethiopia Ecommerce</title>
    <div id="app"></div>
@vite('resources/js/app.jsx')

</head>
<body>
    
</body>
</html>

<div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">Products</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        @foreach($products as $product)
            <div class="border p-4 rounded shadow">
                <img src="{{ asset('storage/' . $product->image) }}" alt="{{ $product->name }}" class="w-full h-48 object-cover mb-2">
                <h2 class="text-xl font-semibold">{{ $product->name }}</h2>
                <p class="text-gray-700 mb-2">{{ $product->description }}</p>
                <p class="font-bold mb-2">ETB {{ $product->price }}</p>
                
                <form action="{{ route('cart.add', $product->id) }}" method="POST">
                    @csrf
                    <input type="number" name="quantity" value="1" min="1" class="border rounded p-1 w-20">
                    <button type="submit" class="bg-blue-500 text-white px-3 py-1 rounded">Add to Cart</button>
                </form>
            </div>
        @endforeach
    </div>
</div>
@endsection
