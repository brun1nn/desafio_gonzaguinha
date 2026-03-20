// Aguarda o carregamento total
window.addEventListener('load', () => {
    // 1. Registro Único
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // --- 2. ANIMAÇÃO DAS LETRAS (LYRICS) ---
    const lines = document.querySelectorAll('.lyric-line');
    lines.forEach((line) => {
        gsap.timeline({
            scrollTrigger: {
                trigger: line,
                start: "top 85%",
                end: "top 15%",
                scrub: 0.5,
            }
        })
        .fromTo(line, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 })
        .to(line, { opacity: 0, y: -50, duration: 1 }, "+=0.3");
    });

    // --- 3. REVEAL DE CONTEÚDO ---
    const contents = document.querySelectorAll('.reveal-content');
    contents.forEach((item) => {
        gsap.set(item, { opacity: 0, y: 30, filter: "blur(10px)" });
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 95%",
                end: "top 70%",
                scrub: 1.5,
            },
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "sine.out"
        });
    });

    // --- 4. ESTEIRA DE VINIS INFINITA ---
    const track = document.getElementById('vinil-track');
    if (track) {
        const clone = track.innerHTML;
        track.innerHTML += clone;
        let tween = gsap.to("#vinil-track", {
            xPercent: -50,
            ease: "none",
            duration: 35,
            repeat: -1
        });
        track.addEventListener("mouseenter", () => tween.pause());
        track.addEventListener("mouseleave", () => tween.play());
    }

    // --- 5. MENU OFFCANVAS (SOLUÇÃO DEFINITIVA) ---
    const myOffcanvas = document.getElementById('sidenav-1');
    if (myOffcanvas) {
        const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(myOffcanvas);

        document.querySelectorAll('.offcanvas-body a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                // Bloqueia interações temporariamente para evitar o "pulo"
                document.body.style.pointerEvents = "none";

                bsOffcanvas.hide(); // Fecha o menu

                // Espera a animação do Bootstrap sumir (aprox 350ms)
                setTimeout(() => {
                    if (targetElement) {
                        gsap.to(window, {
                            duration: 1.5,
                            scrollTo: { y: targetElement, offsetY: 70, autoKill: false },
                            ease: "power4.inOut",
                            onComplete: () => {
                                document.body.style.pointerEvents = "auto";
                                ScrollTrigger.refresh();
                            }
                        });
                    }
                }, 400);
            });
        });
    }

    // --- 6. BOTÃO VOLTAR AO TOPO ---
    const btnTop = document.getElementById("backToTop");
    if (btnTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) gsap.to(btnTop, { autoAlpha: 1, y: 0 });
            else gsap.to(btnTop, { autoAlpha: 0, y: 20 });
        });
        btnTop.addEventListener("click", () => {
            gsap.to(window, { duration: 1.2, scrollTo: 0, ease: "power3.inOut" });
        });
    }
});

// --- 7. CHUVA DE EMOJIS ---
function chuvaDeAplausos() {
    const duracao = 3000;
    const fim = Date.now() + duracao;
    (function frame() {
        confetti({
            particleCount: 3,
            angle: 270,
            spread: 90,
            origin: { x: Math.random(), y: -0.1 },
            scalar: 2,
            shapes: [
                confetti.shapeFromText({ text: '👏' }),
                confetti.shapeFromText({ text: '✨' }),
                confetti.shapeFromText({ text: '❤️' })
            ]
        });
        if (Date.now() < fim) requestAnimationFrame(frame);
    }());
}

// Escuta cliques no botão "Aplaudir" (mesmo dentro de cards)
document.addEventListener('click', (e) => {
    if (e.target.closest('.button') || e.target.closest('.btn-aplaudir')) {
        // Se o botão for apenas para aplausos (sem abrir modal), remova o preventDefault abaixo
        // e.preventDefault(); 
        chuvaDeAplausos();
    }
});