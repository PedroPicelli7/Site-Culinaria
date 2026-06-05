// Registra o plugin do GSAP
gsap.registerPlugin(ScrollTrigger);

const video = document.getElementById("v0");

// Removemos o controle direto por milímetro (scrub) e usamos tempos definidos
video.onloadedmetadata = function() {
    
    // Cria uma Timeline do GSAP para gerenciar os blocos de parada
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#container-conteudo",
            start: "top top",
            end: "bottom bottom",
            pin: true, // Trava a tela no lugar enquanto as transições acontecem
            scrub: false, // Desativado para o vídeo não travar!
            snap: 1 / 2 // Cria um efeito de atração magnética entre as seções
        }
    });

    // Função auxiliar para animar o vídeo suavemente até um segundo específico
    function animarVideoAte(tempoAlvo) {
    gsap.to(video, {
        currentTime: tempoAlvo,
        duration: 2.0, // Aumentamos para 2 segundos para a transição ser mais gradual
        ease: "power1.inOut", // Começa devagar, acelera no meio e para suavemente
        overwrite: "auto" // Garante que scrolls rápidos não entrem em conflito
    });
    }

    // Gatilho para a Segunda Seção (Cozinhando os Ingredientes)
    ScrollTrigger.create({
        trigger: document.querySelectorAll(".passo-scroll")[1],
        start: "top center",
        onEnter: () => animarVideoAte(4), // Avança o vídeo até os 4 segundos ao descer
        onLeaveBack: () => animarVideoAte(0) // Volta o vídeo para o início ao subir
    });

    // Gatilho para a Terceira Seção (O Fogo Final e Botão)
    ScrollTrigger.create({
        trigger: document.querySelectorAll(".passo-scroll")[2],
        start: "top center",
        onEnter: () => animarVideoAte(video.duration), // Vai até o fim do vídeo (fogo alto)
        onLeaveBack: () => animarVideoAte(4) // Volta para a cena do meio ao subir
    });

    // Animação clássica de surgimento dos textos em HTML
    const secoes = document.querySelectorAll(".texto-info");
    secoes.forEach((texto) => {
        gsap.to(texto, {
            opacity: 1,
            y: 0,
            scrollTrigger: {
                trigger: texto.parentElement,
                start: "top center",
                end: "bottom center",
                toggleActions: "play reverse play reverse"
            }
        });
    });
};