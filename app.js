// Theme Toggle
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

const sunIcon = '<i class="fa-regular fa-sun"></i>';
const moonIcon = '<i class="fa-regular fa-moon"></i>';

const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
    body.classList.add(savedTheme);
    toggleButton.innerHTML = savedTheme === 'dark-theme' ? sunIcon : moonIcon;
} else {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.classList.add('dark-theme');
        toggleButton.innerHTML = sunIcon;
        localStorage.setItem('theme', 'dark-theme');
    } else {
        body.classList.add('light-theme');
        toggleButton.innerHTML = moonIcon;
        localStorage.setItem('theme', 'light-theme');
    }
}

toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    body.classList.toggle('light-theme');

    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark-theme');
        toggleButton.innerHTML = sunIcon;
        showNotification('Dark mode activated');
    } else {
        localStorage.setItem('theme', 'light-theme');
        toggleButton.innerHTML = moonIcon;
        showNotification('Light mode activated');
    }
});

// Modal functionality
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".close");
const userIcon = document.querySelector(".user-icon");

userIcon.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("activ");
    document.body.style.overflow = 'hidden';
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("activ");
    document.body.style.overflow = 'auto';
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("activ");
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("activ")) {
        modal.classList.remove("activ");
        document.body.style.overflow = 'auto';
    }
});

// Product functionality
document.addEventListener('DOMContentLoaded', function () {
    // Smooth page load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // Product data
    const products = {
        asl: {
            name: "GORILLA ENERGY DRINK",
            type: "ORIGINAL",
            year: "2024 Edition",
            flavor: "Classic Energy Taste",
            description: "The original formula that started it all! Perfect blend of energy and taste for maximum performance.",
            ingredients: [
                "Caffeine – 32mg per 100ml",
                "Taurine, L-Carnitine",
                "Vitamins B3, B5, B6, B7, B12",
                "Natural Flavors",
                "Preservative Free"
            ],
            color: "#38ea38",
            image: "./images/products_big_can_original.f05e880b.png"
        },
        Shakarsiz: {
            name: "GORILLA ENERGY ZERO SUGAR",
            type: "SUGAR FREE",
            flavor: "MANGO-COCONUT | LYCHEE-PEAR",
            description: "0% Sugar, 100% Energy! All the power without the sugar. Perfect for fitness enthusiasts.",
            ingredients: [
                "Caffeine – 30mg per 100ml",
                "Taurine, L-Carnitine",
                "Vitamins B3, B5, B6, B12",
                "Zero Sugar!",
                "No Artificial Sweeteners"
            ],
            color: "#ffd700",
            image: "./images/products_big_can_sugar.39048f88.png"
        },
        extra: {
            name: "GORILLA ENERGY EXTRA",
            type: "EXTRA STRENGTH",
            flavor: "EXTRA ENERGY BOOST",
            description: "Maximum power for maximum performance! For those who need that extra push.",
            ingredients: [
                "Maximum Caffeine Content",
                "7x More Taurine",
                "3x More L-Carnitine",
                "Vitamins B2, B3, B5, B12",
                "Advanced Energy Formula"
            ],
            color: "#dc143c",
            image: "./images/products_big_can_extra.a7450f28.png"
        },
        mango: {
            name: "GORILLA ENERGY MANGO",
            type: "SUGAR FREE",
            year: "Tropical Edition",
            flavor: "MANGO-COCONUT",
            description: "Tropical paradise in a can! Experience the exotic taste of mango and coconut.",
            ingredients: [
                "Caffeine – 30mg per 100ml",
                "Taurine, L-Carnitine",
                "Vitamins B3, B5, B6, B7, B12",
                "Natural Mango Puree",
                "Coconut Extract"
            ],
            color: "#ffa500",
            image: "./images/products_big_can_mango.40f22711.png"
        },
        nok: {
            name: "GORILLA ENERGY LYCHEE",
            type: "SUGAR FREE",
            flavor: "LYCHEE-PEAR",
            description: "Exotic lychee and sweet pear combination. A unique taste experience!",
            ingredients: [
                "Caffeine – 30mg per 100ml",
                "Taurine",
                "Vitamins B3, B5, B6, B7, B9, B12",
                "Natural Lychee Flavor",
                "Pear Extract"
            ],
            color: "#9370db",
            image: "./images/products_big_can_lychee.21654ae1.png"
        }
    };

    const productButtons = document.querySelectorAll('.butim');
    const keyImg = document.querySelector('.key img');
    const valueDiv = document.querySelector('.value');

    function updateProductDisplay(productId) {
        const product = products[productId];
        if (!product) return;

        // Image animation
        keyImg.classList.remove('animate__bounceIn');
        void keyImg.offsetWidth; // Trigger reflow
        keyImg.classList.add('animate__bounceIn');

        keyImg.src = product.image;
        keyImg.alt = product.name;

        // Update value div with animation
        valueDiv.classList.remove('animate__fadeInRight');
        void valueDiv.offsetWidth;
        valueDiv.classList.add('animate__fadeInRight');

        // Create product info HTML
        const contentHTML = `
            <div class="value-content">
                <div class="product-header">
                    <div class="product-name">${product.name}</div>
                    <div class="product-type" style="color: ${product.color}">${product.type}</div>
                    ${product.year ? `<div class="product-year">${product.year}</div>` : ''}
                    ${product.flavor ? `<div class="product-flavor">${product.flavor}</div>` : ''}
                </div>
                
                <div class="product-description">
                    ${product.description}
                </div>
                
                <div class="section-title" style="border-bottom-color: ${product.color}">
                    INGREDIENTS
                </div>
                <ul class="ingredients-list">
                    ${product.ingredients.map(ing => `
                        <li style="border-left-color: ${product.color}">
                            ${ing}
                        </li>
                    `).join('')}
                </ul>
                
                <button class="buy-now-btn" style="background: ${product.color}">
                    <i class="fas fa-shopping-cart"></i> Buy Now
                </button>
            </div>
        `;

        valueDiv.innerHTML = contentHTML;
        valueDiv.style.background = `linear-gradient(135deg, rgba(255,255,255,0.95) 0%, ${product.color}20 100%)`;

        // Add click event to buy button
        const buyBtn = valueDiv.querySelector('.buy-now-btn');
        buyBtn.addEventListener('click', () => {
            showNotification(`Added ${product.name} to cart!`);
            // Add cart animation
            const cartIcon = document.querySelector('.cart-icon');
            cartIcon.classList.add('animate__tada');
            setTimeout(() => {
                cartIcon.classList.remove('animate__tada');
            }, 1000);
        });
    }

    // Add click events to product buttons
    productButtons.forEach(button => {
        button.addEventListener('click', function () {
            const productId = this.id;

            // Update active state
            productButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Add click animation
            this.classList.add('animate__pulse');
            setTimeout(() => {
                this.classList.remove('animate__pulse');
            }, 300);

            // Update product display
            updateProductDisplay(productId);
        });
    });

    // Initialize with first product
    updateProductDisplay('asl');

    // CTA button functionality
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        showNotification('Redirecting to store...');
        ctaButton.classList.add('animate__rubberBand');
        setTimeout(() => {
            ctaButton.classList.remove('animate__rubberBand');
            // In real app, you would redirect to store
            // window.location.href = '/store';
        }, 1000);
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    const loginForm = document.querySelector('.login-form');
    const subscribeForm = document.querySelector('.subscribe-form');

    [contactForm, loginForm].forEach(form => {
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                // Add loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.innerHTML = '<div class="loading"></div>';
                submitBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    submitBtn.textContent = 'Success!';
                    submitBtn.classList.add('success');

                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.classList.remove('success');
                        submitBtn.disabled = false;
                        this.reset();
                        showNotification('Form submitted successfully!');
                    }, 2000);
                }, 1500);
            });
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated');
                if (entry.target.id === 'action-page') {
                    entry.target.classList.add('animate__fadeInUp');
                }
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => observer.observe(section));

    // Cart functionality
    const cartIcon = document.querySelector('.cart-icon');
    let cartCount = 0;

    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification(`Cart has ${cartCount} item${cartCount !== 1 ? 's' : ''}`);
    });

    // Image error handling
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function () {
            this.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.className = 'image-placeholder';
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #38ea38, #ffd700);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 14px;
                text-align: center;
                border-radius: 10px;
            `;
            placeholder.textContent = this.alt || 'Gorilla Energy';
            this.parentNode.insertBefore(placeholder, this.nextSibling);
        });
    });

    // Add to cart animation
    document.querySelectorAll('.aksiya-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            cartCount++;
            const cartBadge = document.querySelector('.cart-badge') || createCartBadge();
            cartBadge.textContent = cartCount;
            cartBadge.classList.add('animate__bounce');

            showNotification('Added to cart!');

            setTimeout(() => {
                cartBadge.classList.remove('animate__bounce');
            }, 1000);
        });
    });

    function createCartBadge() {
        const badge = document.createElement('span');
        badge.className = 'cart-badge animate__animated';
        badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background: #ff4444;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        `;
        cartIcon.parentNode.style.position = 'relative';
        cartIcon.parentNode.appendChild(badge);
        return badge;
    }

    // Initialize cart badge
    createCartBadge().textContent = cartCount;
});

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #38ea38, #00cc00)' : 'linear-gradient(45deg, #ff4444, #cc0000)'};
        color: ${type === 'success' ? '#000' : '#fff'};
        padding: 15px 30px;
        border-radius: 10px;
        font-weight: bold;
        z-index: 9999;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        cursor: pointer;
        max-width: 300px;
        word-wrap: break-word;
    `;

    document.body.appendChild(notification);

    // Show animation
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);

    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Close modal with Escape
    if (e.key === 'Escape') {
        modal.classList.remove('activ');
        document.body.style.overflow = 'auto';
    }

    // Navigate products with arrow keys
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const productButtons = document.querySelectorAll('.butim');
        const activeIndex = Array.from(productButtons).findIndex(btn => btn.classList.contains('active'));

        let newIndex;
        if (e.key === 'ArrowRight') {
            newIndex = (activeIndex + 1) % productButtons.length;
        } else {
            newIndex = (activeIndex - 1 + productButtons.length) % productButtons.length;
        }

        productButtons[newIndex].click();
        productButtons[newIndex].focus();
    }
});

// Add service worker for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(error => {
            console.log('ServiceWorker registration failed:', error);
        });
    });
}

// Add offline detection
window.addEventListener('online', () => {
    showNotification('You are back online!', 'success');
});

window.addEventListener('offline', () => {
    showNotification('You are offline. Some features may not work.', 'error');
});

// Performance monitoring
const startTime = performance.now();
window.addEventListener('load', () => {
    const loadTime = performance.now() - startTime;
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
});