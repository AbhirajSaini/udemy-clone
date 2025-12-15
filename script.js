document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Categories scroll functionality
    const categoriesScroll = document.querySelector('.categories-scroll');
    const scrollLeftBtn = document.querySelector('.scroll-left');
    const scrollRightBtn = document.querySelector('.scroll-right');
    
    if (categoriesScroll && scrollLeftBtn && scrollRightBtn) {
        // Initial check for scroll arrows visibility
        checkScrollArrows();
        
        // Check if scroll arrows should be visible
        function checkScrollArrows() {
            const { scrollLeft, scrollWidth, clientWidth } = categoriesScroll;
            
            // Show left arrow if scrolled to the right
            if (scrollLeft > 0) {
                scrollLeftBtn.classList.add('visible');
            } else {
                scrollLeftBtn.classList.remove('visible');
            }
            
            // Show right arrow if there's more content to scroll
            if (scrollLeft + clientWidth < scrollWidth - 10) {
                scrollRightBtn.classList.add('visible');
            } else {
                scrollRightBtn.classList.remove('visible');
            }
            
            // Hide both arrows if no scrolling is needed
            if (scrollWidth <= clientWidth) {
                scrollLeftBtn.classList.remove('visible');
                scrollRightBtn.classList.remove('visible');
            }
        }
        
        // Scroll left when left arrow is clicked
        scrollLeftBtn.addEventListener('click', function() {
            categoriesScroll.scrollBy({
                left: -200,
                behavior: 'smooth'
            });
        });
        
        // Scroll right when right arrow is clicked
        scrollRightBtn.addEventListener('click', function() {
            categoriesScroll.scrollBy({
                left: 200,
                behavior: 'smooth'
            });
        });
        
        // Update arrows when scrolling
        categoriesScroll.addEventListener('scroll', checkScrollArrows);
        
        // Update arrows on window resize
        window.addEventListener('resize', checkScrollArrows);
        
        // Make category links clickable
        const categoryLinks = document.querySelectorAll('.category-link');
        categoryLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links
                categoryLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
            });
        });
    }
});










// caarrrttttt




// Carousel Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Course Carousel
    setupCarousel('.course-carousel', '.course-card');
    
    // Featured Carousel
    setupCarousel('.featured-carousel', '.card');
    
    // Topics Carousel
    setupCarousel('.topics-carousel', '.topic-btn');
    
    // Instructors Carousel
    setupCarousel('.instructors-carousel', '.instructor-card');
    
    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

function setupCarousel(carouselSelector, itemSelector) {
    const carousel = document.querySelector(carouselSelector);
    if (!carousel) return;
    
    const prevBtn = carousel.parentElement.querySelector('.prev');
    const nextBtn = carousel.parentElement.querySelector('.next');
    const items = carousel.querySelectorAll(itemSelector);
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            carousel.scrollBy({
                left: -getScrollAmount(carousel, items),
                behavior: 'smooth'
            });
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            carousel.scrollBy({
                left: getScrollAmount(carousel, items),
                behavior: 'smooth'
            });
        });
    }
}

function getScrollAmount(carousel, items) {
    if (items.length === 0) return 0;
    
    // Calculate the width of visible items
    const carouselWidth = carousel.offsetWidth;
    const itemWidth = items[0].offsetWidth;
    const itemMargin = parseInt(window.getComputedStyle(items[0]).marginRight);
    const itemsPerPage = Math.floor(carouselWidth / (itemWidth + itemMargin));
    
    // Scroll by the width of visible items
    return (itemWidth + itemMargin) * Math.max(1, itemsPerPage - 1);
}

// Tab Navigation
const tabLinks = document.querySelectorAll('.nav-link');
tabLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all tabs
        tabLinks.forEach(tab => tab.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
    });
});

// Filter Accordion Toggle Icons
const accordionButtons = document.querySelectorAll('.accordion-button');
accordionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const isCollapsed = this.classList.contains('collapsed');
        const icon = this.querySelector('i');
        
        if (icon) {
            if (isCollapsed) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        }
    });
});

// Responsive behavior for course cards
function adjustCardHeight() {
    const cards = document.querySelectorAll('.course-card .card');
    let maxHeight = 0;
    
    // Reset heights
    cards.forEach(card => {
        card.style.height = 'auto';
        maxHeight = Math.max(maxHeight, card.offsetHeight);
    });
    
    // Set all cards to max height for uniformity in each row
    if (window.innerWidth >= 768) {
        cards.forEach(card => {
            card.style.height = maxHeight + 'px';
        });
    }
}

// Run on load and resize
window.addEventListener('load', adjustCardHeight);
window.addEventListener('resize', adjustCardHeight);



















document.addEventListener("DOMContentLoaded", function() {
    const searchInput = document.querySelector(".search-container input");
    searchInput.addEventListener("focus", function() {
        searchInput.style.borderColor = "#5624d0";
    });
    searchInput.addEventListener("blur", function() {
        searchInput.style.borderColor = "#ccc";
    });

    // const loginButton = document.querySelector(".login");
    // loginButton.addEventListener("click", function() {
    //     alert("Login functionality not implemented yet!");
    // });

    // const signupButton = document.querySelector(".signup");
    // signupButton.addEventListener("click", function() {
    //     alert("Signup functionality not implemented yet!");
    // });

    const menuIcon = document.querySelector(".menu-icon");
    const navLinks = document.querySelector(".nav-links");

    menuIcon.addEventListener("click", function() {
        if (navLinks.style.display === "flex") {
            navLinks.style.display = "none";
        } else {
            navLinks.style.display = "flex";
        }
    });
});








// -------img silder----


        let currentIndex = 0;
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;

        function showSlide(index) {
            const slider = document.getElementById('slider');
            slider.style.transform = `translateX(-${index * 100}%)`;
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            showSlide(currentIndex);
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            showSlide(currentIndex);
        }

        



document.querySelectorAll('.next-slide').forEach(button => {
    button.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides();
    });
});

document.querySelectorAll('.prev-slide').forEach(button => {
    button.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlides();
    });
});

function updateSlides() {
    slides.forEach((slide, index) => {
        slide.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
}

setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlides();
}, 3000);






