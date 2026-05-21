const music = document.getElementById("music");

/* LOGIN */
function login() {
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  function autoCelebrate() {
  let count = 0;

  let interval = setInterval(() => {
    createFirework(
      Math.random() * window.innerWidth,
      Math.random() * window.innerHeight
    );

    count++;
    if (count > 10) clearInterval(interval);
  }, 300);
}

  if (u === "OnlyTheLeast" && p === "OnlyTheLeast") {

    document.getElementById("login").style.display = "none";
    document.getElementById("intro").classList.remove("hidden");

    setTimeout(() => {
      document.getElementById("intro").style.display = "none";
      document.getElementById("main").classList.remove("hidden");

      typeText();
    }, 2000);

  } else {
    document.getElementById("msg").innerText = "Wrong 😂 hint: your name";
  }
}

/* MUSIC (FIXED — MUST CLICK FIRST) */
function toggleMusic() {
  if (music.paused) {
    music.play().catch(() => {
      alert("Click again to enable music 🎵 (browser restriction)");
    });
  } else {
    music.pause();
  }
}

/* GIFT */
function openGift() {
  confetti();
  alert("🎁 You opened the gift!");
}

/* TEXT */
function typeText() {
  let text = "Happy Birthday OnlyTheLeast 💖 Stay happy and legendary!";
  let i = 0;
  let el = document.getElementById("text");

  let interval = setInterval(() => {
    el.innerHTML += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 50);
}

/* CONFETTI (SAFE SIMPLE VERSION) */
function confetti() {
  for (let i = 0; i < 30; i++) {
    let d = document.createElement("div");
    d.style.position = "fixed";
    d.style.left = Math.random() * window.innerWidth + "px";
    d.style.top = "-10px";
    d.style.width = "6px";
    d.style.height = "6px";
    d.style.background = "hsl(" + Math.random()*360 + ",100%,60%)";

    document.body.appendChild(d);

    let fall = setInterval(() => {
      d.style.top = d.offsetTop + 5 + "px";

      if (d.offsetTop > window.innerHeight) {
        clearInterval(fall);
        d.remove();
      }
    }, 20);
  }
}

/* IMAGE ZOOM */
function zoom(img) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modalImg").src = img.src;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

const fwCanvas = document.getElementById("fireworksCanvas");
const fw = fwCanvas.getContext("2d");

fwCanvas.width = window.innerWidth;
fwCanvas.height = window.innerHeight;

let particles = [];

/* FIREWORK PARTICLE */
function createFirework(x, y) {
  for (let i = 0; i < 40; i++) {
    particles.push({
      x: x,
      y: y,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 6 + 2,
      alpha: 1,
      radius: Math.random() * 3 + 1,
      color: `hsl(${Math.random() * 360},100%,60%)`
    });
  }
}

/* ANIMATION LOOP */
function animateFireworks() {
  fw.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.alpha -= 0.015;

    fw.beginPath();
    fw.globalAlpha = p.alpha;
    fw.fillStyle = p.color;
    fw.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    fw.fill();

    if (p.alpha <= 0) {
      particles.splice(i, 1);
    }
  });

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* CLICK ANYWHERE = FIREWORK */
document.addEventListener("click", (e) => {
  createFirework(e.clientX, e.clientY);
});

const messages = [
  "Happy Birthday bro 🎂 stay legendary forever",
  "You survived another year of chaos 😂",
  "Don’t forget you’re actually kinda awesome bro",
  "Future you is proud of you 💖",
  "If life was a game, you just leveled up 🎮",
  "You are not old… just upgraded version 😎",
  "This is your reminder: eat cake 🍰"
];

/* SPAWN RANDOM MESSAGE */
function spawnMessage() {
  let container = document.getElementById("messageContainer");

  let msg = messages[Math.floor(Math.random() * messages.length)];

  let card = document.createElement("div");
  card.className = "msgCard";
  card.innerHTML = "💌 Tap me";

  card.onclick = () => {
    card.classList.toggle("open");

    if (card.classList.contains("open")) {
      card.innerHTML = msg;
      createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight / 2
      );
    } else {
      card.innerHTML = "💌 Tap me";
    }
  };

  container.appendChild(card);

  // auto remove old cards (keeps UI clean)
  if (container.children.length > 8) {
    container.removeChild(container.firstChild);
  }
}

/* AUTO SPAWN MESSAGES (optional vibe booster) */
setInterval(() => {
  if (document.getElementById("main") && !document.getElementById("main").classList.contains("hidden")) {
    spawnMessage();
  }
}, 6000);