document.addEventListener('DOMContentLoaded', function () {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    function reveal() {
        for (let i = 0; i < reveals.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = reveals[i].getBoundingClientRect().top;
            let elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }
    window.addEventListener('scroll', reveal);
    reveal(); // Run on load

    // Product Data
    const products = [
        { id: 1, name: 'Cool Water', brand: 'Davidoff', category: 'Gents', price: '$80', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop', desc: 'A refreshing and vibrant fragrance.' },
        { id: 2, name: "Jadore Dior", brand: 'Dior', category: 'Ladies', price: '$120', image: './images/dior.jpg', desc: 'The iconic golden fragrance of absolute femininity and luxury.' },
        { id: 3, name: 'The One', brand: 'kelvin kelin', category: 'ladies', price: '$95', image: './images/calvin.jpg', desc: 'A sophisticated, spicy and oriental fragrance for a modern classic.' },
        { id: 4, name: 'Sauvage', brand: 'Dior', category: 'Gents', price: '$110', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop', desc: 'A radical composition, raw and noble all at once.' },
        { id: 5, name: 'Euphoria', brand: 'Calvin Klein', category: 'Ladies', price: '$85', image: 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?q=80&w=1000&auto=format&fit=crop', desc: 'A glamorous, sexy and sensual fragrance.' },
        { id: 6, name: 'Horizon', brand: 'Davidoff', category: 'Gents', price: '$75', image: './images/horizon.jpg', desc: 'Capturing the tension between earth and sky.' },
        { id: 7, name: 'Miss Dior', brand: 'Dior', category: 'Ladies', price: '$135', image: './images/missdior.jpg', desc: 'A floral declaration of love, elegant and spirited.' },
        { id: 8, name: 'Eternity', brand: 'Calvin Klein', category: 'Gents', price: '$90', image: './images/eternity.jpg', desc: 'A harmonious blend of classic and contemporary scents.' },
        { id: 9, name: 'Adventure', brand: 'Davidoff', category: 'Gents', price: '$85', image: './images/davidoff.jpg', desc: 'Inspired by untamed nature and the spirit of exploration.' },
        { id: 10, name: 'CK Everyone', brand: 'Calvin Klein', category: 'Common', price: '$70', image: './images/calvin2.jpg', desc: 'A clean, green, citrus fragrance for everyone today.' },
        { id: 11, name: 'Silver Shadow', brand: 'Davidoff', category: 'Common', price: '$80', image: './images/silver.jpg', desc: 'A sophisticated scent with a visionary character.' },
        { id: 12, name: 'CK Be', brand: 'Calvin Klein', category: 'Common', price: '$65', image: './images/kelvin.jpg', desc: 'A unique woody blend for a truly individual expression.' }
    ];

    const productContainer = document.getElementById('product-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function displayProducts(filterType, value) {
        productContainer.innerHTML = '';
        const filteredProducts = products.filter(product => {
            if (value === 'all') return true;
            if (filterType === 'category') return product.category === value;
            if (filterType === 'brand') return product.brand === value;
            return true;
        });

        filteredProducts.forEach(product => {
            const card = `
                <div class="col-lg-4 col-md-6 mb-4 filter-item reveal active">
                    <div class="card perfume-card">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}">
                        <div class="card-body">
                            <span class="perfume-brand-name">${product.brand}</span>
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text text-muted small">${product.desc}</p>
                            <p class="fw-bold">${product.price}</p>
                            <div class="d-grid gap-2">
                                <button class="btn btn-outline-accent btn-sm">View Details</button>
                                <a href="documents/sample_features.docx" class="btn btn-accent btn-sm" download>Download Features</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            productContainer.innerHTML += card;
        });
    }

    // Initial Display
    if (productContainer) displayProducts('category', 'all');

    // Filtering Logic
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            const filterType = this.getAttribute('data-type');
            displayProducts(filterType, filterValue);
        });
    });

    // Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                alert('Thank you for contacting MAHII PERFUMES! We will get back to you soon.');
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
});
