// Spider-Man themed animations script

document.addEventListener('DOMContentLoaded', () => {
    // Apply animations to specific elements
    applyAnimations();
    
    // Create floating webs every few seconds
    setInterval(createFloatingWeb, 3000);
    
    // Create mini spiders occasionally
    setInterval(createMiniSpider, 5000);
});

// Function to apply animations to page elements
function applyAnimations() {
    // Add web-swing animation to the mask
    const maskWrap = document.querySelector('.mask-wrap');
    if (maskWrap) {
        maskWrap.classList.add('spidey-web-swing');
    }
    
    // Add pulse to badge
    const badge = document.querySelector('.badge');
    if (badge) {
        badge.classList.add('spidey-pulse');
        badge.classList.add('web-bg-animation');
    }
    
    // Add spider symbol flash to message
    const message = document.querySelector('.message');
    if (message) {
        message.classList.add('spider-symbol');
        message.classList.add('magic-web-bg');
    }
    
    // Add animations to the card
    const card = document.querySelector('.card');
    if (card) {
        card.classList.add('web-corner', 'top-left', 'bottom-right');
        card.classList.add('web-border');
        card.classList.add('spidey-card-hover');
        card.classList.add('web-corner-flash');
        card.classList.add('card-spider-sense');
        card.classList.add('card-web-pattern');
        card.style.position = 'relative'; // Ensure position for absolute children
        
        // Add periodic web pulse effect
        setInterval(() => {
            card.classList.add('spidey-pulse');
            setTimeout(() => {
                card.classList.remove('spidey-pulse');
            }, 3000);
        }, 10000);
        
        // Create mini Spider-Man logo that appears occasionally on the card
        createMiniLogoOnElement(card);
        
        // Add random web shooting effects
        setInterval(() => createWebShot(card), 5000);
        
        // Add click event for web shooting
        card.addEventListener('click', function(e) {
            // Calculate angle between click point and card center
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;
            
            // Create web shot from center to click point
            const angle = Math.atan2(e.clientY - cardCenterY, e.clientX - cardCenterX) * 180 / Math.PI;
            createWebShot(card, {
                fromX: rect.width / 2,
                fromY: rect.height / 2,
                angle: angle,
                length: 80
            });
        });
    }
    
    // Add spidey-sense to the highlight text
    const highlight = document.querySelector('.highlight');
    if (highlight) {
        highlight.classList.add('spidey-sense');
    }
    
    // Add web-crawl effect to the h1
    const heading = document.querySelector('h1');
    if (heading) {
        heading.classList.add('spidey-crawl');
        heading.classList.add('spidey-text');
    }
    
    // Apply web background animation to container
    const container = document.querySelector('.container');
    if (container) {
        container.style.position = 'relative'; // Ensure position for absolute children
    }
    
    // Add web-corner to subtitle
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) {
        subtitle.classList.add('web-corner', 'top-right');
        subtitle.style.position = 'relative'; // Ensure position for absolute children
    }
}

// Function to create floating web elements
function createFloatingWeb() {
    const container = document.querySelector('.container');
    if (!container) return;
    
    const web = document.createElement('div');
    web.className = 'floating-web';
    
    // Random position within container
    const x = Math.floor(Math.random() * (container.offsetWidth - 30));
    const y = Math.floor(Math.random() * (container.offsetHeight - 30));
    
    web.style.left = x + 'px';
    web.style.top = y + 'px';
    web.style.animationDuration = 5 + Math.random() * 5 + 's'; // Random duration
    
    container.appendChild(web);
    
    // Remove the web after animation completes
    setTimeout(() => {
        if (web && web.parentNode) {
            web.parentNode.removeChild(web);
        }
    }, 10000);
}

// Function to create mini spiders that descend from the top
function createMiniSpider() {
    const container = document.querySelector('.container');
    if (!container) return;
    
    const spider = document.createElement('div');
    spider.className = 'mini-spider';
    
    // Position spider somewhere along the top of the container
    const x = Math.floor(Math.random() * (container.offsetWidth - 20));
    
    spider.style.left = x + 'px';
    spider.style.top = '0px';
    
    container.appendChild(spider);
    
    // Remove spider after animation completes
    setTimeout(() => {
        if (spider && spider.parentNode) {
            spider.parentNode.removeChild(spider);
        }
    }, 4000);
}

// Enhanced confetti effect with spider-themed colors
function enhanceConfetti() {
    const originalStartConfetti = window.startConfetti;
    if (typeof originalStartConfetti === 'function') {
        window.startConfetti = function() {
            const container = document.getElementById('confetti');
            if (!container) return;
            
            // Clear previous confetti
            container.innerHTML = '';
            
            // Spider-Man themed colors
            const spideyColors = ['#b31217', '#0b3fa1', '#ffffff', '#000000', '#ffd54f'];
            
            for (let i = 0; i < 80; i++) {
                const p = document.createElement('div');
                p.className = 'piece';
                
                // Use Spider-Man colors
                p.style.background = spideyColors[i % spideyColors.length];
                
                // Some pieces are shaped like tiny webs
                if (i % 5 === 0) {
                    p.style.borderRadius = '50%';
                    p.style.backgroundImage = "radial-gradient(circle at center, transparent 30%, currentColor 30%, currentColor 40%, transparent 40%, transparent 60%, currentColor 60%, currentColor 70%, transparent 70%)";
                }
                
                p.style.left = Math.random() * 100 + 'vw';
                p.style.setProperty('--x', (Math.random() * 40 - 20) + 'px');
                p.style.animationDuration = (4 + Math.random() * 2) + 's';
                p.style.animationDelay = (Math.random() * 0.8) + 's';
                
                container.appendChild(p);
                setTimeout(() => p.remove(), 7000);
            }
        };
        
        // Run the original confetti if it hasn't been run yet
        if (new Date() >= new Date('2025-11-17T00:00:00')) {
            window.startConfetti();
        }
    }
}

// Initialize enhanced confetti
setTimeout(enhanceConfetti, 1000);

// Function to create web shooting effects
function createWebShot(element, options = {}) {
    if (!element) return;
    
    const defaults = {
        fromX: Math.random() * element.offsetWidth,
        fromY: Math.random() * element.offsetHeight,
        angle: Math.random() * 360,
        length: 30 + Math.random() * 70
    };
    
    const config = { ...defaults, ...options };
    
    // Create web element
    const web = document.createElement('div');
    web.className = 'web-shooter';
    
    // Position and angle
    web.style.left = config.fromX + 'px';
    web.style.top = config.fromY + 'px';
    web.style.transform = `rotate(${config.angle}deg)`;
    
    // Add to element
    element.appendChild(web);
    
    // Remove after animation
    setTimeout(() => web.remove(), 800);
}

// Function to create mini Spider-Man logos that appear on elements
function createMiniLogoOnElement(element) {
    if (!element) return;
    
    // Create spider logos at random intervals
    setInterval(() => {
        // Create a spider logo element
        const logo = document.createElement('div');
        logo.style.position = 'absolute';
        logo.style.width = '20px';
        logo.style.height = '20px';
        logo.style.backgroundImage = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50 15 C40 35 30 40 15 50 C30 60 40 65 50 85 C60 65 70 60 85 50 C70 40 60 35 50 15' fill='rgba(179, 18, 23, 0.9)'/%3E%3C/svg%3E\")";
        logo.style.backgroundSize = 'contain';
        logo.style.backgroundRepeat = 'no-repeat';
        logo.style.zIndex = '5';
        logo.style.opacity = '0';
        logo.style.pointerEvents = 'none';
        
        // Position at random location within the element
        const x = Math.floor(Math.random() * (element.offsetWidth - 40)) + 10;
        const y = Math.floor(Math.random() * (element.offsetHeight - 40)) + 10;
        logo.style.left = x + 'px';
        logo.style.top = y + 'px';
        
        // Animate appearance and disappearance
        logo.animate([
            { opacity: 0, transform: 'scale(0.5) rotate(0deg)' },
            { opacity: 1, transform: 'scale(1) rotate(360deg)' },
            { opacity: 1, transform: 'scale(1) rotate(360deg)' },
            { opacity: 0, transform: 'scale(1.5) rotate(720deg)' }
        ], {
            duration: 3000,
            easing: 'ease-in-out'
        });
        
        // Add to element
        element.appendChild(logo);
        
        // Remove after animation
        setTimeout(() => logo.remove(), 3000);
    }, 7000); // Every 7 seconds
}
