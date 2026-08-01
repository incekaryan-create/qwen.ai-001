// ==================== Navigation Scroll Effect ====================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==================== Smooth Scroll to Section ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ==================== Scroll to Top Button ====================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ==================== Booking Form Date Validation ====================
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');
const bookingForm = document.getElementById('bookingForm');

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
checkinInput.setAttribute('min', today);
checkoutInput.setAttribute('min', today);

checkinInput.addEventListener('change', () => {
    checkoutInput.setAttribute('min', checkinInput.value);
    if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
        checkoutInput.value = '';
    }
});

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const checkin = checkinInput.value;
    const checkout = checkoutInput.value;
    const adults = document.getElementById('adults').value;
    const children = document.getElementById('children').value;
    
    if (!checkin || !checkout) {
        showNotification('Please select both check-in and check-out dates', 'error');
        return;
    }
    
    // Simulate availability check
    showNotification(`Checking availability for ${adults} adults and ${children} children from ${checkin} to ${checkout}...`, 'success');
    
    setTimeout(() => {
        showNotification('Available rooms found! Redirecting to booking page...', 'success');
    }, 2000);
});

// ==================== Room Filter ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const roomCards = document.querySelectorAll('.room-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        roomCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                if (card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Initialize room cards with transition styles
roomCards.forEach(card => {
    card.style.transition = 'all 0.3s ease';
});

// ==================== Room Modal ====================
const roomModal = document.getElementById('roomModal');
const modalBody = document.getElementById('modalBody');

const roomDetails = {
    'Deluxe Ocean View': {
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
        description: 'Wake up to breathtaking ocean views in this spacious deluxe room. Featuring a private balcony, modern amenities, and elegant decor that combines comfort with luxury.',
        features: ['King Size Bed', 'Ocean View Balcony', '45 m²', 'Max 2 Guests', 'Free WiFi', 'Mini Bar', 'Rain Shower', 'Air Conditioning'],
        price: 250
    },
    'Executive Suite': {
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        description: 'Luxury suite with separate living area and premium amenities. Perfect for business travelers or those seeking extra space and comfort during their stay.',
        features: ['King Size Bed', 'Separate Living Area', '75 m²', 'Max 3 Guests', 'Free WiFi', 'Work Desk', 'Bathtub', 'City View'],
        price: 450
    },
    'Beachfront Villa': {
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
        description: 'Private villa with direct beach access and infinity pool. Experience ultimate privacy and luxury with personalized butler service and stunning ocean views.',
        features: ['2 King Beds', 'Private Infinity Pool', '200 m²', 'Max 4 Guests', 'Beach Access', 'Butler Service', 'Outdoor Shower', 'Full Kitchen'],
        price: 850
    },
    'Garden Deluxe': {
        image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800',
        description: 'Serene room overlooking our tropical gardens. A peaceful retreat featuring natural light, garden views, and all the modern comforts you need.',
        features: ['Queen Size Bed', 'Garden View', '40 m²', 'Max 2 Guests', 'Free WiFi', 'Balcony', 'Rain Shower', 'Mini Fridge'],
        price: 200
    },
    'Presidential Suite': {
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
        description: 'Ultimate luxury with panoramic views and butler service. Our most prestigious accommodation featuring premium furnishings and exclusive amenities.',
        features: ['King Size Bed', 'Panoramic Views', '150 m²', 'Max 4 Guests', '24/7 Butler', 'Jacuzzi', 'Dining Area', 'Premium Mini Bar'],
        price: 1200
    },
    'Family Villa': {
        image: 'https://images.unsplash.com/photo-1600596542815-e32c2159f828?w=800',
        description: 'Spacious villa perfect for families with private garden. Multiple bedrooms, living spaces, and a private pool ensure comfort for the whole family.',
        features: ['3 Bedrooms', 'Private Garden', '250 m²', 'Max 6 Guests', 'Private Pool', 'Full Kitchen', 'Living Room', 'BBQ Area'],
        price: 950
    }
};

// Add click event to all "View Details" buttons
document.querySelectorAll('.btn-room').forEach(button => {
    button.addEventListener('click', () => {
        const roomCard = button.closest('.room-card');
        const roomName = roomCard.querySelector('h3').textContent;
        const roomData = roomDetails[roomName];
        
        if (roomData) {
            modalBody.innerHTML = `
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
                    <div>
                        <img src="${roomData.image}" alt="${roomName}" style="width: 100%; border-radius: 10px; object-fit: cover; height: 400px;">
                    </div>
                    <div>
                        <h2 style="font-size: 32px; color: var(--primary-color); margin-bottom: 15px;">${roomName}</h2>
                        <p style="color: var(--text-light); line-height: 1.8; margin-bottom: 25px;">${roomData.description}</p>
                        <h4 style="margin-bottom: 15px; color: var(--primary-color);">Room Features:</h4>
                        <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 30px;">
                            ${roomData.features.map(feature => `
                                <li style="display: flex; align-items: center; gap: 10px; color: var(--text-light);">
                                    <i class="fas fa-check" style="color: var(--secondary-color);"></i>
                                    ${feature}
                                </li>
                            `).join('')}
                        </ul>
                        <div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 30px;">
                            <span style="font-size: 42px; font-weight: 700; color: var(--primary-color); font-family: 'Playfair Display', serif;">$${roomData.price}</span>
                            <span style="color: var(--text-light);">/ night</span>
                        </div>
                        <button class="btn-primary" onclick="bookRoom('${roomName}')" style="width: 100%; justify-content: center;">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
            
            roomModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

function closeModal() {
    roomModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function bookRoom(roomName) {
    showNotification(`Booking initiated for ${roomName}. Redirecting to payment...`, 'success');
    closeModal();
}

// Close modal when clicking outside
roomModal.addEventListener('click', (e) => {
    if (e.target === roomModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && roomModal.classList.contains('active')) {
        closeModal();
    }
});

// ==================== Testimonial Slider ====================
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Auto-advance testimonials every 5 seconds
setInterval(() => {
    nextTestimonial();
}, 5000);

// Initialize first testimonial
showTestimonial(0);

// ==================== Contact Form ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name') || contactForm.querySelector('input[type="text"]').value;
    const email = formData.get('email') || contactForm.querySelector('input[type="email"]').value;
    
    showNotification(`Thank you, ${name}! Your message has been sent. We'll contact you at ${email} soon.`, 'success');
    contactForm.reset();
});

// ==================== Counter Animation ====================
const statNumbers = document.querySelectorAll('.stat-number');
let counterAnimated = false;

function animateCounters() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.ceil(current);
                setTimeout(updateCounter, 30);
            } else {
                stat.textContent = target;
                if (target >= 1000) {
                    stat.textContent = target / 1000 + 'K+';
                }
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when about section is visible
const aboutSection = document.getElementById('about');
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            animateCounters();
            counterAnimated = true;
        }
    });
}, observerOptions);

observer.observe(aboutSection);

// ==================== Notification System ====================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : '#e74c3c'};
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    // Add animation keyframes
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ==================== Gallery Lightbox (Simple Implementation) ====================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const imgSrc = img.src;
        
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.9); z-index: 3000; display: flex; align-items: center; justify-content: center;" onclick="this.parentElement.remove()">
                <img src="${imgSrc}" alt="Gallery Image" style="max-width: 90%; max-height: 90%; object-fit: contain; border-radius: 10px;">
                <button style="position: absolute; top: 20px; right: 20px; background: white; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 20px;" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        document.body.appendChild(lightbox);
    });
});

// ==================== Newsletter Form ====================
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    showNotification(`Thank you for subscribing! We'll send exclusive offers to ${email}`, 'success');
    emailInput.value = '';
});

// ==================== Preload Images ====================
function preloadImages(images) {
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Preload hero and key images
preloadImages([
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
    'https://images.unsplash.com/photo-1571896349842-6e53ce41e8f2?w=400'
]);

// ==================== Page Load Animation ====================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Smooth reveal animations for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        sectionObserver.observe(section);
    });
});

console.log('Serenity Resort & Villa website loaded successfully! 🌴');
