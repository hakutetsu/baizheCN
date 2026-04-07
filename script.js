// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');

if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('-translate-x-full');
    });
}

// Form Confirmation for Contact
function confirmContact() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    const name = form.elements['name'].value;
    const furigana = form.elements['furigana'].value;
    const email = form.elements['email'].value;
    const tel = form.elements['tel'].value;
    const sex = form.elements['sex'].value;
    const item = form.elements['item'].value;
    const content = form.elements['content'].value;

    // Store form data in localStorage
    localStorage.setItem('contactFormData', JSON.stringify({
        name,
        furigana,
        email,
        tel,
        sex,
        item,
        content
    }));

    // Redirect to confirmation page
    window.location.href = 'contact-confirm.html';
}

// Submit Contact Form
function submitContact() {
    // In a real application, this would send the form data to a server
    alert('お問い合わせを受け付けました');
    window.location.href = 'index.html';
}

// Form Confirmation for Purchasing
function confirmPurchasing() {
    const form = document.getElementById('purchasing-form');
    if (!form) return;
    
    const item = form.elements['item'].value;
    const name = form.elements['name'].value;
    const furigana = form.elements['furigana'].value;
    const email = form.elements['email'].value;
    const tel = form.elements['tel'].value;
    const content = form.elements['content'].value;

    // Store form data in localStorage
    localStorage.setItem('purchasingFormData', JSON.stringify({
        item,
        name,
        furigana,
        email,
        tel,
        content
    }));

    // Redirect to confirmation page
    window.location.href = 'purchasing-confirm.html';
}

// Submit Purchasing Form
function submitPurchasing() {
    // In a real application, this would send the form data to a server
    alert('お問い合わせを受け付けました');
    window.location.href = 'index.html';
}

// Load form data on confirmation pages
document.addEventListener('DOMContentLoaded', function() {
    // Load contact form data
    if (window.location.pathname.includes('contact-confirm.html')) {
        const formData = localStorage.getItem('contactFormData');
        if (formData) {
            const data = JSON.parse(formData);
            document.getElementById('confirm-item').textContent = data.item;
            document.getElementById('confirm-name').textContent = data.name;
            document.getElementById('confirm-furigana').textContent = data.furigana;
            document.getElementById('confirm-email').textContent = data.email;
            document.getElementById('confirm-tel').textContent = data.tel;
            document.getElementById('confirm-content').textContent = data.content;
        }
    }

    // Load purchasing form data
    if (window.location.pathname.includes('purchasing-confirm.html')) {
        const formData = localStorage.getItem('purchasingFormData');
        if (formData) {
            const data = JSON.parse(formData);
            document.getElementById('confirm-purchasing-name').textContent = data.name;
            document.getElementById('confirm-purchasing-furigana').textContent = data.furigana;
            document.getElementById('confirm-purchasing-email').textContent = data.email;
            document.getElementById('confirm-purchasing-tel').textContent = data.tel;
            document.getElementById('confirm-purchasing-sex').textContent = data.sex;
            document.getElementById('confirm-purchasing-item').textContent = data.item;
            document.getElementById('confirm-purchasing-content').textContent = data.content;
        }
    }

    // Initialize Swiper on home page
    if (window.location.pathname.includes('index.html')) {
        class Swiper {
            constructor() {
                this.slides = document.querySelectorAll('.swiper-slide');
                this.currentIndex = 0;
                this.totalSlides = this.slides.length;
                this.autoplayInterval = null;
                this.pagination = document.createElement('div');
                this.pagination.className = 'swiper-pagination';
                
                // Initialize
                this.init();
            }

            init() {
                // Create pagination
                this.createPagination();
                
                // Show first slide
                this.showSlide(0);
                
                // Start autoplay
                this.startAutoplay();
            }

            createPagination() {
                const swiperContainer = document.querySelector('.swiper-container');
                if (swiperContainer) {
                    swiperContainer.appendChild(this.pagination);
                    
                    for (let i = 0; i < this.totalSlides; i++) {
                        const bullet = document.createElement('span');
                        bullet.className = 'swiper-pagination-bullet';
                        bullet.setAttribute('data-index', i);
                        bullet.addEventListener('click', () => {
                            this.showSlide(i);
                            this.resetAutoplay();
                        });
                        this.pagination.appendChild(bullet);
                    }
                }
            }

            showSlide(index) {
                // Hide all slides
                this.slides.forEach(slide => {
                    slide.style.display = 'none';
                });
                
                // Show selected slide
                this.slides[index].style.display = 'block';
                
                // Update current index
                this.currentIndex = index;
                
                // Update pagination
                this.updatePagination();
            }

            updatePagination() {
                const bullets = document.querySelectorAll('.swiper-pagination-bullet');
                bullets.forEach((bullet, index) => {
                    if (index === this.currentIndex) {
                        bullet.classList.add('swiper-pagination-bullet-active');
                    } else {
                        bullet.classList.remove('swiper-pagination-bullet-active');
                    }
                });
            }

            startAutoplay() {
                this.autoplayInterval = setInterval(() => {
                    this.nextSlide();
                }, 2000);
            }

            resetAutoplay() {
                clearInterval(this.autoplayInterval);
                this.startAutoplay();
            }

            nextSlide() {
                const nextIndex = (this.currentIndex + 1) % this.totalSlides;
                this.showSlide(nextIndex);
            }
        }

        new Swiper();
    }
});