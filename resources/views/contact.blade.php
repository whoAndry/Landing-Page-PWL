@extends('layouts.app')

@section('content')
<section class="contact">
    <div class="contact-container">
        <h2>Contact Us</h2>
        <p class="contact-subtitle">Punya pertanyaan atau ingin kerja sama? Kirim pesanmu melalui form di bawah</p>

        <form id="contactForm" class="contact-form">
            <div class="input-group">
                <span class="icon"><i class="fas fa-user"></i></span>
                <input type="text" placeholder="Nama Lengkap" required>
            </div>
            <div class="input-group">
                <span class="icon"><i class="fas fa-envelope"></i></span>
                <input type="email" placeholder="Alamat Email" required>
            </div>
            <div class="input-group textarea">
                <span class="icon"><i class="fas fa-comment-dots"></i></span>
                <textarea placeholder="Tulis pesanmu..." required></textarea>
            </div>
            <button type="submit" class="btn">Kirim Pesan</button>
            <p id="message-status"></p> 
        </form>
    </div>
</section>
@endsection