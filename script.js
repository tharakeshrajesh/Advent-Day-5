const glass = document.querySelector(".magnifying-glass");

let x = 0;
let y = 0;
const keys = {};
let momentumx = 0;
let momentumy = 0;
let isDragging = false;
let allowedKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"];
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const music = document.getElementById("bgMusic");


let maxspeed = 5;
let friction = 0.5;
let airresistance = 0.001;
let sensitivty = 0.1;

const settings = [
    {
        id: "maxspeed",
        update: value => maxspeed = value
    },
    {
        id: "friction",
        update: value => friction = value
    },
    {
        id: "airresistance",
        update: value => airresistance = value
    },
    {
        id: "sensitivity",
        update: value => sensitivty = value
    }
];

settings.forEach(setting => {
    const slider = document.getElementById(setting.id);
    const display = document.getElementById(setting.id + "-value");

    slider.addEventListener("input", () => {
        const value = Number(slider.value);

        setting.update(value);
        display.textContent = value;
    });
});


function move() {
    if (!isDragging) {
        if (keys["ArrowUp"] || keys["w"]) momentumy -= sensitivty;
        if (keys["ArrowDown"] || keys["s"]) momentumy += sensitivty;
        if (keys["ArrowLeft"] || keys["a"]) momentumx -= sensitivty;
        if (keys["ArrowRight"] || keys["d"]) momentumx += sensitivty;

        y += momentumy;
        x += momentumx;

        momentumx = Math.max(-maxspeed, Math.min(maxspeed, momentumx));
        momentumy = Math.max(-maxspeed, Math.min(maxspeed, momentumy));

        if (x < 0) {
            momentumx = -momentumx * (1 - friction);
            x = 0;
        }
        if (x > 600) {
            momentumx = -momentumx * (1 - friction)
            x = 600;
        };
        if (y < 0) {
            momentumy = -momentumy * (1 - friction);
            y = 1;
        }
        if (y > 300) {
            momentumy = -momentumy * (1 - friction);
            y = 300;
        }

        momentumx *= (1 - airresistance);
        momentumy *= (1 - airresistance);
    }

    glass.style.left = x + "px";
    glass.style.top = y + "px";

    for (const candy of candies) {
        if (
            Math.abs(x - candy.offsetLeft) <= 30 &&
            Math.abs(y - candy.offsetTop) <= 30
        ) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);
            if (candy.id == "song") {
                music.play()
            }
        } else {
            candy.classList.remove("big");
            stage.classList.remove("open-" + candy.id);
            if (candy.id == "song") {
                music.pause()
            }
        }
    }

    requestAnimationFrame(move);
}

document.onkeydown = function(event) {
    if (!allowedKeys.includes(event.key)) return;

    keys[event.key] = true;
}

document.onkeyup = function(event) {
    if (!allowedKeys.includes(event.key)) return;

    keys[event.key] = false;
}

glass.addEventListener("mousedown", (event) => {
    isDragging = true;

    offsetX = event.clientX - glass.getBoundingClientRect().left;
    offsetY = event.clientY - glass.getBoundingClientRect().top;
});

document.addEventListener("mousemove", (event) => {
    if (!isDragging) return;

    const rect = glass.parentElement.getBoundingClientRect();

    x = event.clientX - rect.left - glass.offsetWidth / 2;
    y = event.clientY - rect.top - glass.offsetHeight / 2;

    x = Math.max(0, Math.min(600, x));
    y = Math.max(0, Math.min(300, y));
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});

requestAnimationFrame(move);