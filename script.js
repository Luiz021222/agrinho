document.addEventListener('DOMContentLoaded', () => {

    // 1. MENU HAMBÚRGUER (MOBILE)
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('open'); // Caso queira estilizar animação no css futuro
    });

    // Fechar o menu ao clicar em um link (mobile)
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });


    // 2. CONTADORES ANIMADOS
    const counters = document.querySelectorAll('.counter');
    const speed = 50; // Quanto menor, mais rápido sobe o número

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = Math.ceil(target / speed);

                if (count < target) {
                    counter.innerText = count + increment;
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Ativa os contadores apenas quando a seção estiver visível na tela
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target); // Roda a animação apenas uma vez
            }
        });
    }, observerOptions);

    const targetSection = document.querySelector('.counters-section');
    if (targetSection) observer.observe(targetSection);


    // 3. FILTRO INTERATIVO (Produção vs Meio Ambiente)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const infoBoxes = document.querySelectorAll('.info-box');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove classe ativa de todos e adiciona no clicado
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-tab');

            infoBoxes.forEach(box => {
                const category = box.getAttribute('data-category');

                if (filterValue === 'todos' || filterValue === category) {
                    box.classList.remove('hidden');
                } else {
                    box.classList.add('hidden');
                }
            });
        });
    });
});