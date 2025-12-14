document.addEventListener('DOMContentLoaded', () => {

    // ================================== 1. RESPONSIVE MENU ==================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('main-nav');

    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // ================================== 2. PRODUCT GALLERY FUNCTIONALITY ==================================
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // Function to handle image change
    const updateMainImage = (newSrc) => {
        mainImage.src = newSrc;
    };

    // Thumbnail Click Handler
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Remove 'active' class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add 'active' class to the clicked thumbnail
            this.classList.add('active');
            
            const newSrc = this.getAttribute('data-main-img');
            updateMainImage(newSrc);
        });
    });

    // NOTE: Arrows/Dots functionality would require tracking the current image index in an array, 
    // but the thumbnail logic handles the core requirement.

    // ================================== 3. DYNAMIC ADD TO CART LINK & SUBSCRIPTION BLOCKS ==================================
    const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
    const purchaseTypeRadios = document.querySelectorAll('input[name="purchase-type"]');
    const addToCartLink = document.getElementById('add-to-cart-link');
    const subscriptionDetails = document.querySelectorAll('.subscription-detail');

    function updatePurchaseOptions() {
        // 1. Get Selections
        const selectedFragrance = document.querySelector('input[name="fragrance"]:checked').value;
        const selectedType = document.querySelector('input[name="purchase-type"]:checked').value;

        // 2. Update Add to Cart Link
        // Using a dummy link structure
        const baseUrl = 'https://dummy-cart-link.com/checkout';
        const newUrl = `${baseUrl}?fragrance=${selectedFragrance}&type=${selectedType}`;
        addToCartLink.href = newUrl;
        
        // 3. Update Subscription Block Visibility
        // Hide all detail blocks first
        subscriptionDetails.forEach(block => block.classList.remove('active'));

        // Show the relevant block
        if (selectedType === 'Single') {
            document.getElementById('single-subscription-details').classList.add('active');
        } else if (selectedType === 'Double') {
            document.getElementById('double-subscription-details').classList.add('active');
        } else if (selectedType === 'One-Time') {
            document.getElementById('one-time-details').classList.add('active');
        }
    }

    // Attach listeners to both radio groups
    [...fragranceRadios, ...purchaseTypeRadios].forEach(radio => {
        radio.addEventListener('change', updatePurchaseOptions);
    });

    // Initial run to set the default state on load
    updatePurchaseOptions();


    // ================================== 4. COUNT-UP ANIMATION ==================================
    const countUpElements = document.querySelectorAll('.count-number');
    const duration = 2000; // 2 seconds

    function animateCountUp(targetElement) {
        let startTimestamp;
        const startValue = 0;
        const finalValue = parseInt(targetElement.getAttribute('data-count'), 10);

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Easing function for smoother appearance (optional)
            const easedProgress = 1 - Math.pow(1 - progress, 3); 
            
            const currentValue = Math.floor(easedProgress * (finalValue - startValue) + startValue);
            
            targetElement.textContent = currentValue + '%'; 
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Use Intersection Observer to trigger the animation when the section comes into view
    const countUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCountUp(entry.target);
                observer.unobserve(entry.target); // Stop observing once the animation starts
            }
        });
    }, { 
        threshold: 0.5 // Trigger when 50% of the element is visible
    });

    countUpElements.forEach(element => {
        countUpObserver.observe(element);
    });

});