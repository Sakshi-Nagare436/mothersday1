// Hero Button Message

function showLove(){

    document.getElementById("loveText").innerHTML =
    "💖 Mom, You Are My Biggest Blessing 💖";

}

// Final Message Button

function showFinalMessage(){

    document.getElementById("finalText").innerHTML =
    "🌸 Happy Mother's Day To The Best Mom Ever 🌸";

}

// Floating Hearts Animation

const container = document.querySelector('.floating-hearts');

function createHeart(){

    const heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '💖';

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.animationDuration =
    Math.random() * 3 + 4 + 's';

    heart.style.fontSize =
    Math.random() * 20 + 20 + 'px';

    container.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}

setInterval(createHeart, 300);