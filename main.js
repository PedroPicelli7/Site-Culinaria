gsap.registerPlugin(ScrollTrigger);

const video = document.getElementById("v0");

video.onloadedmetadata = function() {
    gsap.to(video, {
        currentTime: video.duration,
        ease: "none",
        scrollTrigger: {
            trigger: "#container-conteudo",
            start: "top top",
            end: "bottom bottom",
            scrub: 1
        }
    });

    const secoes = document.querySelectorAll(".texto-info");
    secoes.forEach((texto) => {
        gsap.to(texto, {
            opacity: 1,
            y: 0,
            scrollTrigger: {
                trigger: texto.parentElement,
                start: "top center",
                end: "bottom center",
                toggleActions: "play reverse play reverse",
                scrub: true
            }
        });
    });
};