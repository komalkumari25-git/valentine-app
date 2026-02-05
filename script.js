const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

yesBtn.addEventListener("click", () => {
    message.innerText = "I know you’d say yes. So now send me a Valentine’s gift 💝";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    startHeartRain();
});

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

function startHeartRain() {
    const container = document.getElementById("heart-container");

    let count = 0;
    const interval = setInterval(() => {
        if (count > 30) {
            clearInterval(interval);
            return;
        }

        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (2 + Math.random() * 3) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);

        count++;
    }, 200);
}
