/* =========================================================
   WEDDING WEBSITE JAVASCRIPT
   Goutham ♥ Manisha
========================================================= */


/* =========================================================
   OPENING SCREEN
========================================================= */

const openingScreen =
    document.getElementById("openingScreen");

const enterButton =
    document.getElementById("enterButton");

const mainWebsite =
    document.getElementById("mainWebsite");


enterButton.addEventListener("click", () => {

    openingScreen.classList.add("hide");

    document.body.style.overflow = "auto";

    // Start music after user interaction
    const music =
        document.getElementById("weddingMusic");

    if (music) {

        music.volume = 0.35;

        music.play()
            .then(() => {
                musicButton.classList.add("playing");
            })
            .catch(() => {});
    }

});


/* Prevent scrolling while invitation is closed */

document.body.style.overflow = "hidden";


/* =========================================================
   MUSIC
========================================================= */

const music =
    document.getElementById("weddingMusic");

const musicButton =
    document.getElementById("musicButton");


musicButton.addEventListener("click", () => {

    if (music.paused) {

        music.play()
            .then(() => {
                musicButton.classList.add("playing");
            })
            .catch(() => {});

    } else {

        music.pause();

        musicButton.classList.remove("playing");
    }

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   3D TILT EFFECT
========================================================= */

const tiltCards =
    document.querySelectorAll(".tilt-card");


tiltCards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 850) {
            return;
        }

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateY =
            ((x - centerX) / centerX) * 7;

        const rotateX =
            ((centerY - y) / centerY) * 7;


        card.style.transform =
            `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(8px)
            scale(1.015)
            `;
    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "";

    });

});


/* =========================================================
   FEATURE IMAGE PARALLAX
========================================================= */

const featureImage =
    document.querySelector(".feature-image-wrap");


window.addEventListener("mousemove", (event) => {

    if (!featureImage || window.innerWidth < 900) {
        return;
    }

    const x =
        (event.clientX / window.innerWidth - .5);

    const y =
        (event.clientY / window.innerHeight - .5);


    featureImage.style.transform =
        `
        perspective(1000px)
        rotateY(${x * 8}deg)
        rotateX(${y * -8}deg)
        `;
});


/* =========================================================
   SCRATCH TO REVEAL
========================================================= */

const scratchCards =
    document.querySelectorAll(".scratch-card");


scratchCards.forEach(card => {

    const canvas =
        card.querySelector(".scratch-canvas");

    const image =
        card.querySelector("img");

    const ctx =
        canvas.getContext("2d");

    let isDrawing = false;

    let lastX = 0;
    let lastY = 0;


    function resizeCanvas() {

        const rect =
            canvas.getBoundingClientRect();

        const dpr =
            window.devicePixelRatio || 1;

        canvas.width =
            rect.width * dpr;

        canvas.height =
            rect.height * dpr;

        ctx.scale(dpr, dpr);

        drawCover();

    }


    function drawCover() {

        const width =
            canvas.getBoundingClientRect().width;

        const height =
            canvas.getBoundingClientRect().height;


        /* Magical scratch surface */

        const gradient =
            ctx.createLinearGradient(
                0,
                0,
                width,
                height
            );

        gradient.addColorStop(
            0,
            "#c98ad9"
        );

        gradient.addColorStop(
            .5,
            "#8b4bb1"
        );

        gradient.addColorStop(
            1,
            "#e76b9f"
        );


        ctx.globalCompositeOperation =
            "source-over";

        ctx.fillStyle =
            gradient;

        ctx.fillRect(
            0,
            0,
            width,
            height
        );


        /* Decorative stars */

        ctx.fillStyle =
            "rgba(255,255,255,.55)";

        for (let i = 0; i < 35; i++) {

            const x =
                Math.random() * width;

            const y =
                Math.random() * height;

            const size =
                Math.random() * 3 + 1;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                size,
                0,
                Math.PI * 2
            );

            ctx.fill();
        }


        /* Text-like center decoration */

        ctx.fillStyle =
            "rgba(255,255,255,.18)";

        ctx.font =
            "bold 14px Georgia";

        ctx.textAlign =
            "center";

        ctx.fillText(
            "G ♥ M",
            width / 2,
            height / 2 + 5
        );

    }


    function getPosition(event) {

        const rect =
            canvas.getBoundingClientRect();

        let clientX;
        let clientY;


        if (event.touches) {

            clientX =
                event.touches[0].clientX;

            clientY =
                event.touches[0].clientY;

        } else {

            clientX =
                event.clientX;

            clientY =
                event.clientY;
        }


        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };

    }


    function scratch(event) {

        if (!isDrawing) {
            return;
        }

        event.preventDefault();


        const position =
            getPosition(event);


        ctx.globalCompositeOperation =
            "destination-out";


        ctx.lineWidth = 38;

        ctx.lineCap =
            "round";

        ctx.lineJoin =
            "round";


        ctx.beginPath();

        ctx.moveTo(
            lastX,
            lastY
        );

        ctx.lineTo(
            position.x,
            position.y
        );

        ctx.stroke();


        lastX =
            position.x;

        lastY =
            position.y;


        checkScratchPercentage();

    }


    function startScratch(event) {

        isDrawing = true;

        const position =
            getPosition(event);

        lastX =
            position.x;

        lastY =
            position.y;

    }


    function stopScratch() {

        isDrawing = false;

    }


    canvas.addEventListener(
        "mousedown",
        startScratch
    );

    canvas.addEventListener(
        "mousemove",
        scratch
    );

    canvas.addEventListener(
        "mouseup",
        stopScratch
    );

    canvas.addEventListener(
        "mouseleave",
        stopScratch
    );


    canvas.addEventListener(
        "touchstart",
        startScratch,
        {
            passive: false
        }
    );

    canvas.addEventListener(
        "touchmove",
        scratch,
        {
            passive: false
        }
    );

    canvas.addEventListener(
        "touchend",
        stopScratch
    );


    function checkScratchPercentage() {

        /*
            Check a smaller sample of the canvas.
            This keeps the animation lightweight.
        */

        const rect =
            canvas.getBoundingClientRect();

        const sample =
            ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );


        let transparent = 0;

        const total =
            sample.data.length / 4;


        for (
            let i = 3;
            i < sample.data.length;
            i += 4
        ) {

            if (sample.data[i] < 80) {
                transparent++;
            }

        }


        const percentage =
            transparent / total;


        if (percentage > .48) {

            card.classList.add(
                "revealed"
            );

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

    }


    resizeCanvas();

    window.addEventListener(
        "resize",
        resizeCanvas
    );

});


/* =========================================================
   COUNTDOWN
========================================================= */


/*
    Change this date to your actual wedding date.

    Format:
    YYYY-MM-DDTHH:MM:SS
*/

const weddingDate =
    new Date(
        "2026-12-20T09:30:00"
    ).getTime();


function updateCountdown() {

    const now =
        new Date().getTime();


    const difference =
        weddingDate - now;


    if (difference <= 0) {

        document.getElementById("days")
            .textContent = "00";

        document.getElementById("hours")
            .textContent = "00";

        document.getElementById("minutes")
            .textContent = "00";

        document.getElementById("seconds")
            .textContent = "00";

        return;
    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference %
                (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (difference %
                (1000 * 60 * 60)) /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (difference %
                (1000 * 60)) /
            1000
        );


    document.getElementById("days")
        .textContent =
        String(days).padStart(2, "0");


    document.getElementById("hours")
        .textContent =
        String(hours).padStart(2, "0");


    document.getElementById("minutes")
        .textContent =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds")
        .textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(
    updateCountdown,
    1000
);


/* =========================================================
   MAGICAL CLICK PARTICLES
========================================================= */

document.addEventListener(
    "click",
    (event) => {

        /*
            Don't create particles when clicking
            video controls.
        */

        if (
            event.target.closest("video") ||
            event.target.closest("button")
        ) {
            return;
        }


        createSparkles(
            event.clientX,
            event.clientY
        );

    }
);


function createSparkles(x, y) {

    const symbols =
        [
            "✦",
            "✧",
            "♡",
            "·"
        ];


    for (let i = 0; i < 7; i++) {

        const particle =
            document.createElement("span");

        particle.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        particle.style.position =
            "fixed";

        particle.style.left =
            `${x}px`;

        particle.style.top =
            `${y}px`;

        particle.style.zIndex =
            "9998";

        particle.style.pointerEvents =
            "none";

        particle.style.color =
            i % 2 === 0
                ? "#ed5c9a"
                : "#8c4cc7";

        particle.style.fontSize =
            `${8 + Math.random() * 12}px`;


        document.body.appendChild(
            particle
        );


        const angle =
            Math.random() *
            Math.PI *
            2;

        const distance =
            30 +
            Math.random() *
            60;


        const endX =
            Math.cos(angle) *
            distance;

        const endY =
            Math.sin(angle) *
            distance;


        particle.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0)",
                    opacity: 0
                },
                {
                    transform:
                        "translate(-50%, -50%) scale(1)",
                    opacity: 1,
                    offset: .25
                },
                {
                    transform:
                        `
                        translate(
                            calc(-50% + ${endX}px),
                            calc(-50% + ${endY}px)
                        )
                        scale(.2)
                        `,
                    opacity: 0
                }
            ],
            {
                duration:
                    700 +
                    Math.random() * 500,

                easing:
                    "cubic-bezier(.2,.8,.2,1)"
            }
        ).onfinish = () => {

            particle.remove();

        };

    }

}


/* =========================================================
   NAVBAR ACTIVE EFFECT
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


const navObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(
                        link => {
                            link.style.color =
                                "";
                        }
                    );


                    const activeLink =
                        document.querySelector(
                            `.nav-links a[href="#${entry.target.id}"]`
                        );


                    if (activeLink) {

                        activeLink.style.color =
                            "#ed5c9a";

                    }

                }

            });

        },
        {
            threshold: .4
        }
    );


sections.forEach(section => {

    navObserver.observe(section);

});


/* =========================================================
   VIDEO: STOP OTHER VIDEOS WHEN ONE PLAYS
========================================================= */

const videos =
    document.querySelectorAll("video");


videos.forEach(video => {

    video.addEventListener(
        "play",
        () => {

            videos.forEach(
                otherVideo => {

                    if (
                        otherVideo !== video
                    ) {

                        otherVideo.pause();

                    }

                }
            );

        }
    );

});


/* =========================================================
   RANDOM FLOATING HEARTS
========================================================= */

function createFloatingHeart() {

    const heart =
        document.createElement("div");

    heart.textContent =
        Math.random() > .5
            ? "♡"
            : "✦";


    heart.style.position =
        "fixed";

    heart.style.left =
        `${Math.random() * 100}vw`;

    heart.style.bottom =
        "-30px";

    heart.style.color =
        Math.random() > .5
            ? "rgba(237,92,154,.18)"
            : "rgba(140,76,199,.16)";

    heart.style.fontSize =
        `${10 + Math.random() * 18}px`;

    heart.style.pointerEvents =
        "none";

    heart.style.zIndex =
        "-1";


    document.body.appendChild(
        heart
    );


    const duration =
        7000 +
        Math.random() * 8000;


    heart.animate(
        [
            {
                transform:
                    "translateY(0) rotate(0)",
                opacity: 0
            },
            {
                transform:
                    "translateY(-40vh) rotate(180deg)",
                opacity: 1
            },
            {
                transform:
                    "translateY(-110vh) rotate(360deg)",
                opacity: 0
            }
        ],
        {
            duration,
            easing: "linear"
        }
    ).onfinish = () => {

        heart.remove();

    };

}


setInterval(
    createFloatingHeart,
    1800
);


/* =========================================================
   SMOOTH MAGNETIC BUTTON
========================================================= */

const buttons =
    document.querySelectorAll(
        ".gold-button, .enter-button"
    );


buttons.forEach(button => {

    button.addEventListener(
        "mousemove",
        event => {

            const rect =
                button.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left -
                rect.width / 2;

            const y =
                event.clientY -
                rect.top -
                rect.height / 2;


            button.style.transform =
                `
                translate(
                    ${x * .08}px,
                    ${y * .08}px
                )
                scale(1.03)
                `;

        }
    );


    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "";

        }
    );

});


/* =========================================================
   PREVENT RIGHT CLICK ON IMAGE
   Optional — remove if you don't want this.
========================================================= */

// document.addEventListener("contextmenu", event => {
//     if (event.target.tagName === "IMG") {
//         event.preventDefault();
//     }
// });


/* =========================================================
   PAGE LOADED
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);