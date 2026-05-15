document.addEventListener('DOMContentLoaded', function() {
    
    // Мобильное меню
    const burger = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (burger && mobileMenu) {
        burger.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            burger.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                burger.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Галерея
    const thumbs = document.querySelectorAll('.thumb');
    const mainImg = document.getElementById('mainImg');
    
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            thumbs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            if (mainImg) mainImg.src = this.dataset.src;
        });
    });
    
    // Количество
    const qtyInput = document.getElementById('qtyInput');
    document.getElementById('qtyMinus')?.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) qtyInput.value = val - 1;
    });
    document.getElementById('qtyPlus')?.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val < 99) qtyInput.value = val + 1;
    });
    
    // Табы
    const tabBtns = document.querySelectorAll('.tabs__btn');
    const tabPanes = document.querySelectorAll('.tabs__pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            const target = document.getElementById(this.dataset.tab);
            if (target) target.classList.add('active');
        });
    });
    
    // Корзина
    let cart = [];
    const cartCount = document.getElementById('cartCount');
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const modalClose = document.getElementById('modalClose');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    function addToCart(name, price = 30000) {
        const qty = parseInt(document.getElementById('qtyInput')?.value) || 1;
        cart.push({ name, price, qty });
        updateCart();
    }
    
    function updateCart() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCount.textContent = totalQty;
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p>Товаров пока нет</p>';
            cartTotal.textContent = '0';
            return;
        }
        
        let html = '<ul style="list-style:none;padding:0;">';
        let total = 0;
        
        cart.forEach((item, i) => {
            const sum = item.price * item.qty;
            total += sum;
            html += `<li style="padding:8px 0;border-bottom:1px solid #eee;display:flex;justify-content:space-between;">
                <span>${item.name} × ${item.qty}</span>
                <strong>${sum.toLocaleString('ru-RU')} ₽</strong>
            </li>`;
        });
        html += '</ul>';
        
        cartItems.innerHTML = html;
        cartTotal.textContent = total.toLocaleString('ru-RU');
    }
    
    document.getElementById('addToCart')?.addEventListener('click', () => {
        addToCart('Инфракрасный пирометр Fluke 62 MAX');
        showToast('✓ Добавлено в корзину');
    });
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            addToCart('Похожий товар');
            showToast('✓ Добавлено в корзину');
        });
    });
    
    cartBtn?.addEventListener('click', () => {
        updateCart();
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    function closeCartModal() {
        cartModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    modalClose?.addEventListener('click', closeCartModal);
    cartModal?.querySelector('.modal__overlay')?.addEventListener('click', closeCartModal);
    
    function showToast(msg) {
        const toast = document.createElement('div');
        toast.textContent = msg;
        toast.style.cssText = `
            position:fixed;bottom:20px;right:20px;
            background:#3b1d0e;color:#fff;
            padding:12px 20px;border-radius:8px;
            z-index:400;animation:slideIn 0.3s;
        `;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
    
    const style = document.createElement('style');
    style.textContent = `@keyframes slideIn{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}`;
    document.head.appendChild(style);
    
    // Карусель
    const carouselTrack = document.querySelector('.carousel__track');
    const prevBtn = document.querySelector('.carousel__btn--prev');
    const nextBtn = document.querySelector('.carousel__btn--next');

    if (carouselTrack && prevBtn && nextBtn) {
        const scrollAmount = 235;
        
        prevBtn.addEventListener('click', () => {
            carouselTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
            carouselTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
        
        carouselTrack.addEventListener('scroll', () => {
            prevBtn.disabled = carouselTrack.scrollLeft <= 0;
            nextBtn.disabled = carouselTrack.scrollLeft + carouselTrack.clientWidth >= carouselTrack.scrollWidth - 1;
        });
    }
});