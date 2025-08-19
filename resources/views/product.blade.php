@extends('layouts.app')

@section('content')
<section class="products">
    <h2>Explore Our Products</h2>
    <div id="productGrid" class="product-grid"></div>
</section>

<div id="productModal" class="modal">
    <div class="modal-content">
        <span class="close-btn">&times;</span>
        <img id="modalImage" src="" alt="Product Image">
        <h2 id="modalTitle"></h2>
        <p class="product-category" id="modalCategory"></p>
        <p class="product-desc" id="modalDesc"></p>
        <p class="price" id="modalPrice"></p>
        <div class="product-rating" id="modalRating"></div>
        <button id="modalAddCart" class="btn">+ Add to Cart</button>
    </div>
</div>
@endsection
