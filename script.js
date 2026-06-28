// ======================================
// BIRTHDAY RPG
// PART 1
// ======================================

// ---------- MUSIC ----------

const music = document.getElementById("bgMusic");

// ---------- SCREENS ----------

const titleScreen = document.getElementById("titleScreen");
const menuScreen = document.getElementById("menuScreen");
const giftScreen = document.getElementById("giftScreen");
const cakeScreen = document.getElementById("cakeScreen");
const letterScreen = document.getElementById("letterScreen");

const fade = document.getElementById("fade");

// ---------- BUTTONS ----------

const giftBtn = document.getElementById("giftBtn");
const cakeBtn = document.getElementById("cakeBtn");
const letterBtn = document.getElementById("letterBtn");
const musicBtn = document.getElementById("musicBtn");

// ---------- GAME STATE ----------

let started = false;

// ======================================
// SHOW ONLY ONE SCREEN
// ======================================

function showScreen(screen){

    document.querySelectorAll(".screen").forEach(function(s){

        s.classList.remove("active");

    });

    screen.classList.add("active");

}

// ======================================
// FADE EFFECT
// ======================================

function fadeTo(nextScreen){

    fade.style.opacity = "1";

    setTimeout(function(){

        showScreen(nextScreen);

        fade.style.opacity = "0";

    },600);

}

// ======================================
// START GAME
// ======================================

function startGame(){

    if(started) return;

    started = true;

    music.play().catch(()=>{});

    fadeTo(menuScreen);

}

// ======================================
// PRESS ENTER
// ======================================

document.addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        startGame();

    }

});

// Mouse support

titleScreen.addEventListener("click",startGame);

// ======================================
// MENU BUTTONS
// ======================================

giftBtn.onclick=function(){

    fadeTo(giftScreen);

}

cakeBtn.onclick=function(){

    fadeTo(cakeScreen);

}

letterBtn.onclick=function(){

    fadeTo(letterScreen);

}

// ======================================
// MUSIC BUTTON
// ======================================

musicBtn.onclick=function(){

    if(music.paused){

        music.play();

        musicBtn.innerHTML="🔊 Music ON";

    }

    else{

        music.pause();

        musicBtn.innerHTML="🔈 Music OFF";

    }

}

// ======================================
// BACK BUTTONS WILL BE ADDED
// IN PART 2
// ======================================

// ======================================
// PART 2
// ======================================

// ---------- ELEMENTS ----------

const giftBack = document.getElementById("giftBack");
const cakeBack = document.getElementById("cakeBack");
const letterBack = document.getElementById("letterBack");

const giftBox = document.getElementById("giftBox");
const cake = document.getElementById("cake");

const openGift = document.getElementById("openGift");
const lightCandles = document.getElementById("lightCandles");

const letterText = document.getElementById("letterText");

// ---------- BACK BUTTONS ----------

giftBack.addEventListener("click", function () {
    fadeTo(menuScreen);
});

cakeBack.addEventListener("click", function () {
    fadeTo(menuScreen);
});

letterBack.addEventListener("click", function () {
    fadeTo(menuScreen);
});

// ---------- GIFT ----------

let giftOpened = false;

openGift.addEventListener("click", function () {

    openGift.style.display = "none";

    giftBox.style.animation = "giftFloat .4s infinite";

    giftBox.innerHTML = "🎁";

    setTimeout(function(){

        giftBox.innerHTML="✨";

    },1200);

    setTimeout(function(){

        giftBox.innerHTML="💖";

        giftBox.style.animation="none";

    },2800);

});

// ---------- CAKE ----------

const cakeHint = document.getElementById("cakeHint");

let candlesLit = false;

lightCandles.addEventListener("click", function(){

    if(candlesLit) return;

    candlesLit = true;

    cake.innerHTML = "🕯️🎂🕯️";

    cakeHint.innerHTML = "✨ Make a wish... then press SPACE.";

    lightCandles.style.display = "none";

});

document.addEventListener("keydown", function(e){

    if(e.code === "Space" && candlesLit){

        cake.innerHTML = "🎂";

        cakeHint.innerHTML = "🎉 Happy Birthday!";

        launchConfetti();

    }

});

// ---------- LETTER ----------

const message = `Hapi Bday, Aira!

Thank you for always being yourself.

I hope today is filled with happiness,
laughter,
and unforgettable memories.

You deserve all the good things in life. pero mas desrve nakog uyab.`;

function typeLetter() {

    letterText.innerHTML = "";

    let i = 0;

    let timer = setInterval(function () {

        letterText.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {

            clearInterval(timer);

        }

    }, 180);

}

openLetter.onclick = function(){

    const stamp = document.getElementById("stamp");

stamp.style.transform = "scale(1.3) rotate(15deg)";

setTimeout(function(){

    stamp.style.opacity = "0";

},500);

    openLetter.style.display = "none";

    envelope.innerHTML = "📖";

    setTimeout(function(){

        envelope.style.display = "none";

        letterText.style.display = "block";

        typeLetter();

    },1200);

}


const fill=document.getElementById("fill");

let friendship=0;

function addFriendship(amount){

friendship+=amount;

if(friendship>100){

friendship=100;

}

fill.style.width=friendship+"%";

}

const secretHeart=document.getElementById("secretHeart");
const achievement=document.getElementById("achievement");

secretHeart.onclick=function(){

achievement.innerHTML=`
❤️ sanaol gi tuslok!<br><br>
+100 Friendship
`;

achievement.style.top="30px";

secretHeart.style.display="none";

setTimeout(function(){

achievement.style.top="-120px";

},3500);

}

const balloonContainer = document.getElementById("balloonContainer");

const balloons = ["🎈","🎈","🎈","🎈"];

function spawnBalloon(){

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.innerHTML = balloons[Math.floor(Math.random()*balloons.length)];

    balloon.style.left = Math.random()*90 + "%";

    balloon.onclick = function(){

        balloon.innerHTML = "💥";

        setTimeout(function(){

            balloon.remove();

        },300);

    };

    balloonContainer.appendChild(balloon);

    setTimeout(function(){

        balloon.remove();

    },12000);

}

setInterval(spawnBalloon,4000);

const npc = document.getElementById("npc");
const npcBubble = document.getElementById("npcBubble");

const npcMessages = [

"Hi! 🌼",

"Happy Birthday, Aira!",

"ani jud ang mga gift sa choi... 👀",

"Don't forget to check the flowers!",

"I hope today makes you smile. 🌸",

"You're doing great!",

"Psst... there might be secrets hidden around here..."

];

npc.onclick=function(){

const random=Math.floor(Math.random()*npcMessages.length);

npcBubble.innerHTML=npcMessages[random];

npcBubble.style.display="block";

setTimeout(function(){

npcBubble.style.display="none";

},3000);

}

