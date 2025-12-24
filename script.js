// 📝 NYUMBANIHUB - Real Estate Platform JavaScript
// Author: Mohamed Nur's NyumbaniHub

console.log('NyumbaniHub - Karibu! 🇰🇪');
console.log('Loading Kenyan real estate platform...');

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MOBILE MENU TOGGLE =====
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const headerActions = document.querySelector('.header-actions');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            // Toggle mobile menu visibility
            if (mainNav.style.display === 'flex') {
                mainNav.style.display = 'none';
                if (headerActions) headerActions.style.display = 'none';
            } else {
                mainNav.style.display = 'flex';
                mainNav.style.flexDirection = 'column';
                mainNav.style.position = 'absolute';
                mainNav.style.top = '100%';
                mainNav.style.left = '0';
                mainNav.style.width = '100%';
                mainNav.style.backgroundColor = 'var(--kenya-white)';
                mainNav.style.padding = '20px';
                mainNav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                mainNav.style.zIndex = '1000';
                
                // Style mobile navigation links
                const navList = mainNav.querySelector('.nav-list');
                if (navList) {
                    navList.style.flexDirection = 'column';
                    navList.style.gap = '15px';
                    navList.style.width = '100%';
                }
                
                // Show header actions in mobile menu
                if (headerActions) {
                    headerActions.style.display = 'flex';
                    headerActions.style.flexDirection = 'column';
                    headerActions.style.gap = '10px';
                    headerActions.style.marginTop = '20px';
                    headerActions.style.width = '100%';
                }
            }
        });
    }
    
    // ===== SEARCH TAB FUNCTIONALITY =====
    const searchTabs = document.querySelectorAll('.search-tab');
    const searchForm = document.getElementById('propertySearch');
    
    searchTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            searchTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update search form action based on tab
            const tabType = this.getAttribute('data-tab');
            console.log(`Search tab changed to: ${tabType}`);
            
            // You could update form fields based on tab selection here
            if (tabType === 'rent') {
                // Update placeholder for rent
                const priceSelect = document.getElementById('price-range');
                if (priceSelect) {
                    priceSelect.innerHTML = `
                        <option value="">Any Price</option>
                        <option value="0-50k">Up to KSh 50,000/mo</option>
                        <option value="50k-100k">KSh 50K - 100K/mo</option>
                        <option value="100k-200k">KSh 100K - 200K/mo</option>
                        <option value="200k+">KSh 200K+/mo</option>
                    `;
                }
            } else if (tabType === 'buy') {
                // Update placeholder for buy
                const priceSelect = document.getElementById('price-range');
                if (priceSelect) {
                    priceSelect.innerHTML = `
                        <option value="">Any Price</option>
                        <option value="0-5m">Up to 5M</option>
                        <option value="5m-10m">5M - 10M</option>
                        <option value="10m-20m">10M - 20M</option>
                        <option value="20m+">20M+</option>
                    `;
                }
            }
        });
    });
    
    // ===== PROPERTY SEARCH FORM HANDLING =====
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent actual form submission for demo
            
            // Get form values
            const location = document.getElementById('location').value;
            const propertyType = document.getElementById('property-type').value;
            const priceRange = document.getElementById('price-range').value;
            const bedrooms = document.getElementById('bedrooms').value;
            
            // Get active tab
            const activeTab = document.querySelector('.search-tab.active');
            const searchType = activeTab ? activeTab.getAttribute('data-tab') : 'buy';
            
            // Construct search parameters
            const searchParams = {
                type: searchType,
                location: location,
                propertyType: propertyType,
                priceRange: priceRange,
                bedrooms: bedrooms,
                timestamp: new Date().toISOString()
            };
            
            console.log('🔍 Property Search Submitted:', searchParams);
            
            // Show search results notification
            showNotification(`Searching for ${searchType} properties in ${location || 'Kenya'}...`, 'info');
            
            // In a real application, you would:
            // 1. Send search parameters to your server
            // 2. Redirect to search results page
            // 3. Or dynamically load results via AJAX
            
            // For demo purposes, simulate search delay
            setTimeout(() => {
                showNotification(`Found 24 properties matching your criteria!`, 'success');
                
                // Scroll to featured properties section
                const featuredSection = document.querySelector('.featured-properties');
                if (featuredSection) {
                    window.scrollTo({
                        top: featuredSection.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }, 1500);
        });
    }
    
    // ===== PROPERTY CARD INTERACTIONS =====
    const propertyCards = document.querySelectorAll('.property-card');
    
    propertyCards.forEach(card => {
        // Add click event to "View Details" buttons
        const viewDetailsBtn = card.querySelector('.btn-outline.btn-sm');
        if (viewDetailsBtn) {
            viewDetailsBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent card click event
                
                const propertyTitle = card.querySelector('.property-title').textContent;
                const propertyLocation = card.querySelector('.property-location').textContent;
                const propertyPrice = card.querySelector('.property-price').textContent;
                
                console.log(`Viewing details for: ${propertyTitle}`);
                
                // In a real application, you would:
                // 1. Redirect to property detail page
                // 2. Or show a modal with property details
                
                showNotification(`Loading details for ${propertyTitle}...`, 'info');
            });
        }
        
        // Make entire card clickable
        card.addEventListener('click', function() {
            const propertyTitle = this.querySelector('.property-title').textContent;
            console.log(`Card clicked: ${propertyTitle}`);
            
            // In a real app, this would navigate to property detail page
            // window.location.href = `/property/${propertyId}`;
        });
    });
    
    // ===== NEIGHBORHOOD GUIDE INTERACTIONS =====
    const neighborhoodLinks = document.querySelectorAll('.neighborhood-link');
    
    neighborhoodLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const neighborhoodName = this.closest('.neighborhood-card').querySelector('h3').textContent;
            console.log(`Exploring neighborhood: ${neighborhoodName}`);
            
            showNotification(`Loading ${neighborhoodName} neighborhood guide...`, 'info');
            
            // In a real application, redirect to neighborhood guide page
            // window.location.href = `/neighborhood/${neighborhoodSlug}`;
        });
    });
    
    // ===== CONTACT MOHAMED BUTTON =====
    const contactMohamedBtn = document.querySelector('.about-founder .btn-primary');
    if (contactMohamedBtn) {
        contactMohamedBtn.addEventListener('click', function() {
            console.log('Opening contact form for Mohamed Nur');
            
            // Scroll to footer contact section
            const footer = document.querySelector('.main-footer');
            if (footer) {
                window.scrollTo({
                    top: footer.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                showNotification('Scroll to footer to find contact information', 'info');
            }
        });
    }
    
    // ===== NEWSLETTER SUBSCRIPTION =====
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            console.log(`Newsletter subscription: ${email}`);
            
            // Simulate API call
            setTimeout(() => {
                showNotification('Thank you for subscribing to NyumbaniHub updates!', 'success');
                emailInput.value = ''; // Clear input
            }, 1000);
        });
    }
    
    // ===== SMOOTH SCROLLING FOR NAVIGATION =====
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Update active nav link
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Smooth scroll to target
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (window.innerWidth <= 768 && mainNav.style.display === 'flex') {
                        mainNav.style.display = 'none';
                        if (headerActions) headerActions.style.display = 'none';
                    }
                }
            }
        });
    });
    
    // ===== HELPER FUNCTIONS =====
    
    // Show notification message
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'error' ? '#f8d7da' : type === 'success' ? '#d4edda' : '#d1ecf1'};
            color: ${type === 'error' ? '#721c24' : type === 'success' ? '#155724' : '#0c5460'};
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            display: flex;
            justify-content: space-between;
            align-items: center;
            min-width: 300px;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
            border-left: 4px solid ${type === 'error' ? '#dc3545' : type === 'success' ? '#28a745' : '#17a2b8'};
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                margin-left: 15px;
                color: inherit;
                opacity: 0.7;
            }
            
            .notification-close:hover {
                opacity: 1;
            }
        `;
        document.head.appendChild(style);
        
        // Add close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-out';
                notification.style.transform = 'translateX(100%)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
        
        // Add to page
        document.body.appendChild(notification);
    }
    
    // Email validation
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    // ===== INITIALIZATION MESSAGE =====
    console.log('NyumbaniHub initialized successfully!');
    console.log('Features loaded:');
    console.log('- Mobile navigation');
    console.log('- Property search with tabs');
    console.log('- Interactive property cards');
    console.log('- Neighborhood guides');
    console.log('- Newsletter subscription');
    console.log('- Smooth scrolling');
    console.log('- Notification system');
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Welcome to NyumbaniHub - Find your perfect home in Kenya!', 'info');
    }, 1000);
    
    // ===== ADDITIONAL ENHANCEMENTS =====
    
    // Update copyright year automatically
    const copyrightYear = document.querySelector('.footer-bottom p');
    if (copyrightYear && copyrightYear.textContent.includes('2023')) {
        const currentYear = new Date().getFullYear();
        copyrightYear.textContent = copyrightYear.textContent.replace('2023', currentYear);
    }
    
    // Add hover effect to all buttons
    const allButtons = document.querySelectorAll('.btn');
    allButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Add loading state to search button
    const searchButton = document.querySelector('.btn-search');
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
            this.disabled = true;
            
            // Reset after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        });
    }
    
    // Track analytics (demo purposes)
    window.addEventListener('beforeunload', function() {
        console.log('User session ended - Thank you for visiting NyumbaniHub!');
    });
});

// 📝 Additional global functions
window.NyumbaniHub = {
    version: '1.0.0',
    founder: 'Mohamed Nur',
    
    // Method to simulate property inquiry
    inquireAboutProperty: function(propertyId, agentName) {
        console.log(`Inquiry sent for property ${propertyId} to agent ${agentName}`);
        showNotification(`Inquiry sent to ${agentName}. They will contact you shortly.`, 'success');
    },
    
    // Method to calculate mortgage (demo)
    calculateMortgage: function(propertyPrice, downPayment = 0.2, years = 20, interest = 0.12) {
        const principal = propertyPrice * (1 - downPayment);
        const monthlyInterest = interest / 12;
        const numberOfPayments = years * 12;
        
        const monthlyPayment = principal * 
            (monthlyInterest * Math.pow(1 + monthlyInterest, numberOfPayments)) / 
            (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);
        
        return Math.round(monthlyPayment);
    }
};

// 📝 Example usage:
// NyumbaniHub.inquireAboutProperty('PROP123', 'Mohamed Nur');
// const monthly = NyumbaniHub.calculateMortgage(18500000); // For 18.5M property
// console.log(`Estimated monthly payment: KSh ${monthly.toLocaleString()}`);

console.log('NyumbaniHub JavaScript loaded successfully! 🏡');