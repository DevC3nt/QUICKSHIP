document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu');
    const nav = document.querySelector('nav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // FAQ accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        });
    }

    // Shipping quote calculator
    const quoteForm = document.getElementById('quote-form');
    const quoteResult = document.getElementById('quote-result');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            const weight = parseFloat(document.getElementById('weight').value);
            const length = parseFloat(document.getElementById('length').value);
            const width = parseFloat(document.getElementById('width').value);
            const height = parseFloat(document.getElementById('height').value);
            const serviceType = document.getElementById('service-type').value;
            
            // Calculate shipping cost (simplified example)
            let baseCost = 0;
            let deliveryDays = '';
            
            switch(serviceType) {
                case 'express':
                    baseCost = 25;
                    deliveryDays = '1-2';
                    break;
                case 'standard':
                    baseCost = 15;
                    deliveryDays = '3-5';
                    break;
                case 'economy':
                    baseCost = 10;
                    deliveryDays = '5-8';
                    break;
                default:
                    baseCost = 15;
                    deliveryDays = '3-5';
            }
            
            // Calculate dimensional weight and actual weight
            const dimensionalWeight = (length * width * height) / 5000; // Industry standard divisor
            const chargeableWeight = Math.max(weight, dimensionalWeight);
            
            // Calculate final cost (simplified)
            const distanceFactor = 1.5; // Would be calculated based on from/to in a real app
            const estimatedCost = (baseCost + (chargeableWeight * 2)) * distanceFactor;
            
            // Display result
            document.getElementById('estimated-cost').textContent = '$' + estimatedCost.toFixed(2);
            document.getElementById('estimated-time').textContent = deliveryDays + ' days';
            quoteResult.classList.remove('hidden');
            
            // Scroll to result
            quoteResult.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Package tracking functionality
    const trackingForm = document.getElementById('tracking-form');
    const trackingResult = document.getElementById('tracking-result');
    const trackingError = document.getElementById('tracking-error');
    
    if (trackingForm) {
        // Check if there's a tracking number in the URL query params
        const urlParams = new URLSearchParams(window.location.search);
        const trackingParam = urlParams.get('tracking');
        
        if (trackingParam) {
            document.getElementById('tracking-number').value = trackingParam;
            // Auto-submit the form if tracking number is in URL
            setTimeout(() => {
                trackingForm.dispatchEvent(new Event('submit'));
            }, 500);
        }
        
        trackingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const trackingNumber = document.getElementById('tracking-number').value.trim();
            
            if (!trackingNumber) {
                alert('Please enter a tracking number');
                return;
            }
            
            // In a real application, this would be an API call to your backend
            // For demo purposes, we'll simulate a response based on the tracking number
            fetchTrackingInfo(trackingNumber);
        });
    }

    // Simulate tracking API call
    function fetchTrackingInfo(trackingNumber) {
        // Show loading state
        if (trackingResult) trackingResult.classList.add('hidden');
        if (trackingError) trackingError.classList.add('hidden');
        
        // Simulate API delay
        setTimeout(() => {
            // For demo purposes, we'll show the tracking result for specific numbers
            // and error for others
            if (trackingNumber === 'TRACK123456' || trackingNumber === '123456789') {
                updateTrackingResult(trackingNumber);
                if (trackingResult) trackingResult.classList.remove('hidden');
            } else {
                if (trackingError) trackingError.classList.remove('hidden');
            }
        }, 1000);
    }

    // Update tracking result with shipment details
    function updateTrackingResult(trackingNumber) {
        if (!trackingResult) return;
        
        // Set tracking number in result
        const resultTrackingNumber = document.getElementById('result-tracking-number');
        if (resultTrackingNumber) resultTrackingNumber.textContent = trackingNumber;
        
        // For demo purposes, we'll set different statuses based on the tracking number
        let status, progress;
        
        if (trackingNumber === 'TRACK123456') {
            status = 'In Transit';
            progress = 50; // 50% progress
            
            // Update progress steps
            document.getElementById('step-shipped').classList.add('completed');
            document.getElementById('step-in-transit').classList.add('completed');
            document.getElementById('step-out-for-delivery').classList.remove('completed');
            document.getElementById('step-delivered').classList.remove('completed');
        } else {
            status = 'Out for Delivery';
            progress = 75; // 75% progress
            
            // Update progress steps
            document.getElementById('step-shipped').classList.add('completed');
            document.getElementById('step-in-transit').classList.add('completed');
            document.getElementById('step-out-for-delivery').classList.add('completed');
            document.getElementById('step-delivered').classList.remove('completed');
        }
        
        // Update status and progress bar
        document.getElementById('current-status').textContent = status;
        document.getElementById('progress-bar').style.width = progress + '%';
        
        // Scroll to result
        trackingResult.scrollIntoView({ behavior: 'smooth' });
    }

    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, this would send the form data to your backend
            alert('Thank you for your message. We will get back to you soon!');
            contactForm.reset();
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just a '#' or if the target doesn't exist
            if (targetId === '#' || !document.querySelector(targetId)) return;
            
            e.preventDefault();
            
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Update URL without page reload
            history.pushState(null, null, targetId);
        });
    });
});