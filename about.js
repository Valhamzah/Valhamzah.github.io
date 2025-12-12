tsParticles.load("tsparticles", {
    background: { color: "black" },
    particles: {
        number: { value: 80 },
        color: { value: "#FFD700" },
        shape: { type: "circle" },
        opacity: { value: 0.8 },
        size: { value: 3 },
        links: {
            enable: true,
            color: "#FFD700",
            distance: 150,
            opacity: 0.5,
            width: 1
        },
        move: { enable: true, speed: 2 }
    },
    interactivity: {
        events: { onHover: { enable: true, mode: "repulse" } },
        modes: { repulse: { distance: 120 } }
    }
});

// Placeholder — jika ingin animasi tambahan atau interaksi bisa ditambahkan di sini
console.log("ABOUT page loaded");
