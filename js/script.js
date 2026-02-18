document.addEventListener('DOMContentLoaded', () => {
    // Particle Background Effect
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2;
            this.color = Math.random() > 0.5 ? 'rgba(0, 255, 136, ' : 'rgba(0, 212, 255, ';
            this.opacity = Math.random() * 0.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.fill();
        }
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        // Draw connections
        particles.forEach((p, index) => {
            for (let j = index + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 - distance/1000})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resize);
    resize();
    initParticles();
    animate();

    // Typing Effect for AI Messages
    const typingElements = document.querySelectorAll('.typing-effect');
    typingElements.forEach(el => {
        const text = el.getAttribute('data-text');
        if (text) {
            let i = 0;
            el.textContent = '';
            function type() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, 50);
                }
            }
            // Trigger when visible (simple version)
            setTimeout(type, 1000);
        }
    });

    // Mock Data loading (if applicable pages are loaded)
    console.log("System Initialized: Premium AI Medical Finance");

    checkLoginStatus();
});

function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userName = localStorage.getItem('userName') || 'Profile';
    const navLinks = document.querySelectorAll('.nav-links');

    if (isLoggedIn) {
        navLinks.forEach(ul => {
            // Remove existing Login link if any
            const existingLogin = ul.querySelector('a[href="login.html"]');
            if(existingLogin) existingLogin.parentElement.remove();

            // Add Profile Link with Logout
            const li = document.createElement('li');
            li.innerHTML = `
                <a href="#" style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 30px; height: 30px; background: var(--primary-color); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: black; font-weight: bold; font-size: 0.8rem;">
                        ${userName.charAt(0)}
                    </div>
                    ${userName}
                </a>
                <div class="dropdown-content" style="display: none; position: absolute; background: rgba(0,0,0,0.9); border: 1px solid var(--glass-border); padding: 10px; border-radius: 10px; min-width: 150px; top: 100%;">
                    <a href="billing.html" style="display: block; margin-bottom: 5px;"><i class="fa-solid fa-file-invoice-dollar"></i> My Bills</a>
                    <a href="#" onclick="logout()" style="display: block; color: #ff4444;"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
                </div>
            `;
            
            // Simple Dropdown Logic
            li.style.position = 'relative';
            li.addEventListener('mouseenter', () => {
                const drop = li.querySelector('.dropdown-content');
                if(drop) drop.style.display = 'block';
            });
            li.addEventListener('mouseleave', () => {
                const drop = li.querySelector('.dropdown-content');
                if(drop) drop.style.display = 'none';
            });

            ul.appendChild(li);
        });
    } else {
        navLinks.forEach(ul => {
             // Check if login link already exists
             if(!ul.querySelector('a[href="login.html"]')) {
                const li = document.createElement('li');
                li.innerHTML = `<a href="login.html" class="btn-primary" style="padding: 8px 20px; border-radius: 20px;">Login</a>`;
                ul.appendChild(li);
             }
        });
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    window.location.href = 'login.html';
}
