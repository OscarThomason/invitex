document.addEventListener('DOMContentLoaded', () => {
    // 1. Text Splitter for Hero Headers
    const splitText = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return;
        const text = el.textContent;
        el.innerHTML = '';
        [...text].forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.transitionDelay = `${i * 0.05}s`;
            span.classList.add('char');
            el.appendChild(span);
        });
    };

    splitText('.reveal-text');

    // 2. Advanced Intersection Observer with Staggering
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // If the element has children to stagger
                if (entry.target.classList.contains('stagger-container')) {
                    const children = entry.target.querySelectorAll('.fade-in');
                    children.forEach((child, i) => {
                        setTimeout(() => {
                            child.classList.add('visible');
                        }, i * 150);
                    });
                } else {
                    entry.target.classList.add('visible');
                }
                // Once visible, stop observing
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .stagger-container, .reveal-text, .timeline-wrapper').forEach(el => {
        observer.observe(el);
    });

    // 3. Subtle Tilt Effect for Glass Cards (RSVP excluded per user request)
    const cards = document.querySelectorAll('.address-box');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // 4. Supabase Integration
    const supabaseUrl = 'https://wjmhfyyzlhobljcvyrbj.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndqbWhmeXl6bGhvYmxqY3Z5cmJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0Mzk1NzgsImV4cCI6MjA4OTAxNTU3OH0.3MgkRnIVH3du29goXhmqEff6eskCJ-GR8QFnDtLMUiQ';
    const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

    const rsvpForm = document.getElementById('rsvp-form');
    const feedback = document.getElementById('form-feedback');

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = rsvpForm.querySelector('.btn-submit');
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            const formData = {
                name: document.getElementById('name').value,
                attendance: document.getElementById('attendance').value,
                guests: parseInt(document.getElementById('guests').value) || 1,
                message: document.getElementById('message').value
            };

            try {
                const { error } = await _supabase
                    .from('rsvps')
                    .insert([formData]);

                if (error) throw error;

                // Success State
                rsvpForm.classList.add('hidden');
                feedback.classList.remove('hidden');
                feedback.innerHTML = `
                    <div class="success-anim">✨</div>
                    <h3>¡Gracias, ${formData.name.split(' ')[0]}!</h3>
                    <p>Tu confirmación ha sido guardada en nuestra lista.</p>
                    <p>Nos vemos el 18 de octubre.</p>
                `;
                feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });

            } catch (err) {
                console.error('Error saving RSVP:', err);
                submitBtn.textContent = 'Error al enviar';
                submitBtn.disabled = false;
                alert('Hubo un error al guardar tu respuesta. Por favor intenta de nuevo.');
            }
        });
    }

    // 5. Advanced Parallax for Hero Ornaments
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Background Parallax
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundPositionY = (scrolled * 0.4) + 'px';
        }

        // Ornament Parallax
        const decors = document.querySelectorAll('.decor');
        decors.forEach((decor, i) => {
            const speed = (i + 1) * 0.1;
            decor.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
        });
    });
});
