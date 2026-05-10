let step = 0;
const music = document.getElementById('bgMusic');

function startQuest() {
    music.play();
    task1();
}

function task1() {
    const box = document.getElementById('game-box');
    const container = document.getElementById('quest-container');
    box.innerHTML = `
        <h2 style="color:#ff69b4;">Task 1</h2>
        <p style="margin-bottom:60px; color:#666;">Catch the "Birthday Gift" to proceed!</p>
        <button id="run-btn" class="moving-btn">Birthday Gift 🎁</button>
    `;
    const runBtn = document.getElementById('run-btn');
    const moveButton = () => {
        const maxX = container.offsetWidth - runBtn.offsetWidth - 40;
        const maxY = container.offsetHeight - runBtn.offsetHeight - 40;
        runBtn.style.left = Math.floor(Math.random() * maxX + 20) + 'px';
        runBtn.style.top = Math.floor(Math.random() * maxY + 20) + 'px';
    };
    runBtn.addEventListener('mouseover', moveButton);
    runBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); });
    runBtn.addEventListener('click', task2);
}

function task2() {
    const box = document.getElementById('game-box');
    box.innerHTML = `
        <h2 style="color:#ff69b4;">Task 2</h2>
        <p style="color:#666;">Enter the Secret Code!<br>(Hint: Who sent this?)</p><br>
        <input type="text" id="passcode" placeholder="Enter name...">
        <br>
        <button class="main-btn" onclick="checkCode()">Unlock ✨</button>
    `;
}

function checkCode() {
    if (document.getElementById('passcode').value.toLowerCase() === 'zayan') {
        showResult();
    } else {
        alert("Wrong code! Try Zayan's name 😉");
    }
}

function showResult() {
    const box = document.getElementById('game-box');
    box.innerHTML = `
        <h1 style="color: #ff69b4; font-size: 1.5rem;">You did it, Genius BARRRUUUU! 🏆</h1>
        <img id="cake-img" src="cake.jpg.jpg">
        <h2 class="nickname">Happy Birthday Barrruuuuu! 🥳🎉💗</h2>
        <button class="main-btn" id="revealBtn" onclick="revealWish()">Open Your Message 💌</button>
        <div id="wishBox"></div>
    `;
    startConfetti();
}

function revealWish() {
    const wishBox = document.getElementById('wishBox');
    const btn = document.getElementById('revealBtn');
    btn.style.display = 'none'; 
    
    wishBox.innerHTML = `
        <div class="wish-text">
            May Allah make every coming year of your life more beautiful than the last one. 
            I pray you always stay happy, keep smiling, and achieve everything you dream about. 
            Honestly, your smile suits you way too much, so don’t ever stop smiling! 🌸✨<br><br>
            <strong>Welcome to your 20s! 😭🤍</strong><br>
            I hope this year gives you countless reasons to laugh and feel loved every single day.<br>
            <br><strong>— With lots of love, Zayan</strong>
        </div>
    `;
}

function startConfetti() {
    var end = Date.now() + (10 * 1000);
    var colors = ['#ff69b4', '#ffffff', '#B5FFFC'];
    (function frame() {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: colors });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: colors });
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
}