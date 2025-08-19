@extends('layouts.app')

@section('content')
<section class="hero">
    <div class="hero-text">
        <h1>Roco Wireless Headphone</h1>
        <p>Enhance Your Music Experience</p>
        <a href="{{ route('products') }}" class="btn">Shop Now</a>
    </div>
    <div class="hero-img">
        <img src="images/HeadPhone.png" alt="Headphone">
    </div>
</section>

<section class="categories">
    <h2>Browse by Category</h2>
    <div class="category-list">
        <div class="cat-item">Phones</div>
        <div class="cat-item">Computers</div>
        <div class="cat-item">Accessories</div>
        <div class="cat-item">Laptops</div>
        <div class="cat-item">Monitors</div>
        <div class="cat-item">Gaming</div>
    </div>
</section>

<section class="banner">
    <div class="banner-content">
        <h2>Enhance Your Music Experience</h2>
        <div class="numbers">
            <span>16</span>
            <span>10</span>
            <span>56</span>
            <span>54</span>
        </div>
        <button class="btn">Check it Out</button>
    </div>
    <div class="banner-img">
        <img src="images/HeadPhone.png" alt="Headphone White">
    </div>
</section>

<section class="products">
    <h2>Explore our Products</h2>
    
    <div class="product-grid" id="productGrid">
    </div>
    <div class="text-center mt-5">
        <a href="{{ route('products') }}" class="btn">View All Products</a>
    </div>
</section>

<div id="productModal" class="modal">
    <div class="modal-content">
        <span class="close-btn">&times;</span>
        <img id="modalImage" src="" alt="Product Image">
        <h2 id="modalTitle"></h2>
        <p id="modalCategory" class="product-category"></p>
        <p id="modalDesc"></p>
        <p id="modalPrice" class="price"></p>
        <div id="modalRating" class="product-rating"></div>
        <button id="modalAddCart" class="btn">Add to Cart</button>
    </div>
</div>

@endsection