document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('mobile-menu-btn');
    const links = document.getElementById('nav-links');
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    const handleScroll = () => {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    if (toggle) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('open');
            links.classList.toggle('open');
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            if (links.classList.contains('open')) {
                links.classList.remove('open');
                toggle.classList.remove('open');
            }
        });
    });

    if (form) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            
            if (status) {
                status.textContent = 'Enviando mensaje...';
                status.style.color = 'var(--accent)';
            }

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                });

                const result = await response.json();
                
                if (response.status === 200) {
                    if (status) {
                        status.textContent = '¡Mensaje enviado con éxito! Nos contactaremos pronto.';
                        status.style.color = '#2ecc71';
                    }
                    form.reset();
                } else {
                    console.log(response);
                    if (status) {
                        status.textContent = 'Hubo un error al enviar. Por favor, intenta de nuevo.';
                        status.style.color = '#e74c3c';
                    }
                }
            } catch (error) {
                console.log(error);
                if (status) {
                    status.textContent = 'Error de conexión. Revisa tu internet.';
                    status.style.color = '#e74c3c';
                }
            }
        });
    }
});
