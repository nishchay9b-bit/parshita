// ==========================================
// FOR IPSHI ♥
// COMPLETE WEBSITE JAVASCRIPT
// DAY 1–8 + 90 DAY VAULT
// ==========================================


// ==========================================
// 1. INTRO AND VIDEO TRANSITIONS
// ==========================================

const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const videoSection = document.getElementById("videoSection");
const videoContinueBtn = document.getElementById("videoContinueBtn");

enterBtn.addEventListener("click", () => {
    intro.classList.add("hidden");
    videoSection.classList.remove("hidden");
});

videoContinueBtn.addEventListener("click", () => {
    videoSection.classList.add("hidden");
    mainContent.classList.remove("hidden");
    document.body.classList.add("content-open");
});


// ==========================================
// 2. BIRTHDAY COUNTDOWN
// ==========================================

const birthday = new Date("2027-02-28T00:00:00");

function updateCountdown() {

    const now = new Date();
    const diff = birthday - now;

    if (diff <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==========================================
// 3. LITTLE NOTE
// ==========================================

const noteBtn = document.getElementById("noteBtn");
const note = document.getElementById("note");

noteBtn.addEventListener("click", () => {

    note.classList.toggle("hidden");

    noteBtn.textContent = note.classList.contains("hidden")
        ? "A little note ✦"
        : "Hide note ✦";
});


// ==========================================
// 4. FLOATING HEARTS
// ==========================================

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    if (heartsContainer.childElementCount >= 12) return;

    const heart = document.createElement("span");

    heart.classList.add("heart");
    heart.textContent = Math.random() > 0.4 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (18 + Math.random() * 24) + "px";
    heart.style.animationDuration = (6 + Math.random() * 3) + "s";

    heartsContainer.appendChild(heart);

    heart.addEventListener("animationend", () => {
        heart.remove();
    });
}

function randomHeart() {
    createHeart();
    setTimeout(randomHeart, 650 + Math.random() * 700);
}

randomHeart();


// ==========================================
// 5. 90-DAY PROGRESS
// ==========================================

const journeyStart = new Date("2026-11-30T00:00:00");
const journeyEnd = new Date("2027-02-28T00:00:00");

function updateProgress() {

    const now = new Date();

    const total = journeyEnd - journeyStart;
    const elapsed = now - journeyStart;

    let progress = (elapsed / total) * 100;

    progress = Math.max(0, Math.min(100, progress));

    document.getElementById("progressFill").style.width =
        progress + "%";

    document.getElementById("progressText").textContent =
        Math.floor(progress) + "% closer to your day. ♥";
}

updateProgress();
setInterval(updateProgress, 1000);


// ==========================================
// 6. PASSWORD UNLOCK
// ==========================================

const lockScreen = document.getElementById("lockScreen");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const lockMessage = document.getElementById("lockMessage");

function unlockWebsite() {

    if (passwordInput.value.trim().toLowerCase() === "ipshi") {

        lockScreen.style.display = "none";
        intro.classList.remove("hidden");
        lockMessage.textContent = "";

    } else {

        lockMessage.textContent = "Not quite... try again ♥";
        passwordInput.value = "";
        passwordInput.focus();
    }
}

unlockBtn.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        unlockWebsite();
    }
});


// ==========================================
// 7. THE UNIVERSE IS HERS — 90 CHAPTERS
// ==========================================

const surpriseGrid = document.getElementById("surpriseGrid");
const vaultProgressFill = document.getElementById("vaultProgressFill");
const vaultProgressText = document.getElementById("vaultProgressText");

const surpriseModal = document.getElementById("surpriseModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalBox = document.querySelector(".surprise-modal-box");
const closeSurprise = document.getElementById("closeSurprise");

const universeMap = document.querySelector(".universe-map");


// ==========================================
// 8. VAULT DATES
// ==========================================

const vaultStart = new Date(2026, 10, 30);

function getUnlockedDays() {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const start = new Date(vaultStart);
    start.setHours(0, 0, 0, 0);

    if (today < start) return 0;

    const difference = Math.floor(
        (today - start) / (1000 * 60 * 60 * 24)
    );

    return Math.min(difference + 1, 90);
}


// ==========================================
// 9. DAY 2 CAMERA MANAGEMENT
// ==========================================

let dayTwoStream = null;

function stopDayTwoCamera() {

    if (dayTwoStream) {

        dayTwoStream.getTracks().forEach(track => {
            track.stop();
        });

        dayTwoStream = null;
    }

    const video = document.getElementById("dayTwoVideo");

    if (video) {
        video.pause();
        video.srcObject = null;
    }
}


// ==========================================
// 10. POPUP FUNCTION — DAYS 1 TO 8
// ==========================================

function openSurprise(day, unlocked, card) {

    stopDayTwoCamera();

    modalBox.style.maxHeight = "";
    modalBox.style.overflowY = "";


    // ======================================
    // DAY 1 — THE FIRST LETTER
    // ======================================

    if (day === 1 && unlocked) {

        modalTitle.textContent = "A Letter For You";

        modalMessage.innerHTML = `

            <div class="day-one-experience">

                <div class="sealed-envelope" id="dayOneEnvelope">
                    <div class="envelope-back"></div>
                    <div class="envelope-letter-icon"></div>
                    <div class="envelope-flap"></div>
                    <div class="envelope-front"></div>
                    <div class="envelope-seal">♥</div>
                </div>

                <p class="envelope-label">
                    FOR MY PRINCESS, IPSHITA ♥
                </p>

                <p class="envelope-hint" id="envelopeHint">
                    A little letter, just for you. Tap to open.
                </p>

                <div class="day-one-letter" id="dayOneLetter">

                    <h3>To My Princess, Ipshita ❤️</h3>

                    <p>Hey Ipshi!</p>

                    <p>
                        So, here we are! Day 1 of something I've been
                        planning for you.
                    </p>

                    <p>
                        I don't know how to make these 90 days extraordinary,
                        but I do know that I want to fill them with little
                        moments that bring a smile to your face.
                    </p>

                    <p>
                        You know, your Doraemon is here again! 😂❤️
                        This time, without a magical pocket full of gadgets,
                        but with 90 little surprises, a lot of thoughts
                        and some efforts to make your days a little more special.
                    </p>

                    <p>
                        I don't promise that every surprise will be grand,
                        but I promise that each one will have a little
                        thought behind it.
                    </p>

                    <p>And before we begin, here's one little reminder:</p>

                    <p class="letter-highlight">
                        You deserve beautiful moments, unexpected happiness
                        and countless reasons to smile.
                    </p>

                    <p>So, Princess, let's begin our little journey!</p>

                    <p>
                        With lots of love and a little bit of Doraemon magic,
                    </p>

                    <p class="letter-signature">
                        Your Doraemon,<br>
                        Nishchay ❤️
                    </p>

                    <button id="dayTwoTeaser">
                        Ready for Day 2, Princess? ✨
                    </button>

                    <p id="dayTwoMessage" class="day-two-message">
                        Your next little surprise is waiting for you...
                    </p>

                </div>
            </div>
        `;
    }


    // ======================================
    // DAY 2 — THROUGH MY EYES
    // ======================================

    else if (day === 2 && unlocked) {

        modalTitle.textContent = "Through My Eyes";

        modalMessage.innerHTML = `

            <div class="day-two-experience">

                <p class="mirror-intro">
                    A LITTLE MOMENT FOR MY PRINCESS
                </p>

                <div class="royal-mirror">

                    <div class="mirror-glass" id="mirrorGlass">

                        <video
                            id="dayTwoVideo"
                            autoplay
                            muted
                            playsinline>
                        </video>

                        <div class="mirror-placeholder">
                            Your reflection awaits, Princess...
                        </div>

                    </div>

                </div>

                <p class="mirror-caption" id="mirrorCaption">
                    A little surprise is waiting inside...
                </p>

                <div class="mirror-message visible" id="mirrorMessage">
                    Now, please give me that beautiful smile of yours!
                </div>

                <div class="mirror-controls">

                    <button class="mirror-btn" id="startMirror">
                        Look into the mirror ✨
                    </button>

                    <button class="mirror-btn" id="nextMirrorMessage">
                        Continue ❤️
                    </button>

                    <button class="mirror-btn" id="captureMirror" disabled>
                        Save this moment 📸
                    </button>

                </div>

                <p class="mirror-signature" id="mirrorSignature">
                    Your Doraemon, Nishchay ❤️
                </p>

                <p id="mirrorStatus"
                    style="font-size:11px;color:#d5c2d8;margin-top:12px;">
                </p>

            </div>
        `;
    }


    // ======================================
    // DAY 3 — THINGS ABOUT YOU
    // ======================================

    else if (day === 3 && unlocked) {

        modalTitle.textContent = "Things About You 🌷";

        modalMessage.innerHTML = `

            <div class="day-three-scrapbook">

                <p class="scrapbook-subtitle">
                    A FEW THINGS I ADORE ABOUT YOU
                </p>

                <div class="polaroid-gallery">

                    <div class="polaroid polaroid-one">
                        <img
                            src="https://drive.google.com/thumbnail?id=1sASRIDKxsEvJ7DmBS8lgavyzCaAQ9rWL&sz=w1000"
                            alt="Ipshi photo 1">
                        <p>Just look at this cutie! 🥹</p>
                    </div>

                    <div class="polaroid polaroid-two">
                        <img
                            src="https://drive.google.com/thumbnail?id=1NJSbiyPQBeVLomCpH_RrhhxTrG3ErJiB&sz=w1000"
                            alt="Ipshi photo 2"
                            style="display:block; width:100%;">
                        <p>How can someone look this adorable without even trying? ❤️</p>
                    </div>

                    <div class="scrapbook-notes">

                        <div class="scrap-note">
                            I don't think you realise how cute you look
                            when you're genuinely happy.
                        </div>

                        <div class="scrap-note">
                            Your little expressions deserve their own
                            photo album, honestly! 😂
                        </div>

                        <div class="scrap-note">
                            And yes, I could look at your pictures
                            a hundred times and still smile.
                        </div>

                    </div>

                    <button id="revealDayThree">
                        One last thing... ✨
                    </button>

                    <div id="dayThreeFinal" class="day-three-final">

                        <p>
                            Okay, enough admiring you for today...
                            although I don't think that's possible. 😂❤️
                        </p>

                        <h3>Smile please, Ipshi!</h3>

                        <p>— Your Doraemon 💗</p>

                        <button id="dayThreeDone">
                            See you on Day 4 ♥
                        </button>

                    </div>

                </div>
            </div>
        `;
    }


    // ======================================
    // DAY 4 — IF YOU WERE A...
    // ======================================

    else if (day === 4 && unlocked) {

        modalTitle.innerHTML = "If You Were a... 🥰💕";

        modalMessage.innerHTML = `
            <div class="day-four-container">

                <p class="day-four-intro">
                    A little game, Princess... 💗
                    <br>Tap each card and see what you'd be in my world.
                </p>

                <div class="day-four-cards">

                    <div class="day-four-card" data-card="1">
                        <div class="day-four-question">
                            🌻 If you were a flower...
                        </div>

                        <div class="day-four-answer">
                            You'd be a sunflower, Ipshi. Because just like
                            a sunflower turns towards the sunlight, you have
                            this beautiful way of bringing warmth and brightness
                            wherever you go. ❤️
                        </div>
                    </div>

                    <div class="day-four-card" data-card="2">
                        <div class="day-four-question">
                            🎨 If you were a colour...
                        </div>

                        <div class="day-four-answer">
                            You'd be pastel pink. Soft, pretty and
                            impossible not to love. 💗
                        </div>
                    </div>

                    <div class="day-four-card" data-card="3">
                        <div class="day-four-question">
                            🌷 If you were a season...
                        </div>

                        <div class="day-four-answer">
                            You'd be spring. Everything feels a little
                            more beautiful when you're around. 🌸
                        </div>
                    </div>

                    <div class="day-four-card" data-card="4">
                        <div class="day-four-question">
                            🎶 If you were a song...
                        </div>

                        <div class="day-four-answer">
                            You'd be the kind of song I never skip,
                            no matter how many times I've heard it. 🎶
                        </div>
                    </div>

                    <div class="day-four-card" data-card="5">
                        <div class="day-four-question">
                            🌍 If you were a place...
                        </div>

                        <div class="day-four-answer">
                            You'd be my favourite place to return to,
                            even after the longest day. ❤️
                        </div>
                    </div>

                </div>

                <div class="day-four-progress">
                    <span id="dayFourCount">0 of 5 discovered 💗</span>
                </div>

                <div class="day-four-final" id="dayFourFinal">

                    <div class="day-four-hearts">
                        💕 💗 💕
                    </div>

                    <h3>Okay, Princess... ❤️</h3>

                    <p>
                        I could keep finding comparisons for you…
                        but honestly, nothing quite describes you.
                    </p>

                    <p>
                        Some people are just special in their own way.
                        And you're one of them. 🥰
                    </p>

                    <p class="day-four-signature">
                        — Your Doraemon, Nishchay 💗
                    </p>

                </div>
            </div>
        `;
    }


    // ======================================
    // DAY 5 — HOW WELL DO YOU KNOW YOURSELF?
    // ======================================

    else if (day === 5 && unlocked) {

        modalTitle.innerHTML = "How Well Do You Know Yourself, Princess? 💗";

        modalMessage.innerHTML = `

            <div class="day-five-quiz" id="dayFiveQuiz">

                <div class="day-five-welcome" id="dayFiveWelcome">

                    <div class="day-five-heart">💗</div>

                    <h3>A tiny test for the most oblivious princess ever 😂</h3>

                    <p>
                        5 little questions.
                        <br>
                        Absolutely no wrong answers.
                        <br>
                        And a little reminder of how special you are. ❤️
                    </p>

                    <button id="startDayFive">
                        Let's begin, Princess ✨
                    </button>

                </div>


                <div class="day-five-game hidden" id="dayFiveGame">

                    <div class="day-five-progress">
                        <span id="dayFiveQuestionCount">
                            Question 1 of 5
                        </span>

                        <div class="day-five-progress-track">
                            <div
                                class="day-five-progress-fill"
                                id="dayFiveProgressFill">
                            </div>
                        </div>
                    </div>

                    <div class="day-five-hearts" id="dayFiveHearts">
                        💗 🤍 🤍 🤍 🤍
                    </div>

                    <h3 id="dayFiveQuestion"></h3>

                    <div
                        class="day-five-options"
                        id="dayFiveOptions">
                    </div>

                    <div
                        class="day-five-feedback hidden"
                        id="dayFiveFeedback">
                    </div>

                    <button
                        id="dayFiveNext"
                        class="hidden">
                        Next question 💗
                    </button>

                </div>


                <div class="day-five-final hidden" id="dayFiveFinal">

                    <div class="day-five-final-hearts">
                        💗 🥰 💗
                    </div>

                    <h3>Did you enjoy your little quiz, Princess? 😂</h3>

                    <p>
                        I hope you chose all the answers that remind you
                        how special you are.
                    </p>

                    <p>
                        And if you didn't… well, your Doraemon is always
                        here to remind you! ❤️
                    </p>

                    <div class="day-five-doraemon">
                        🐾 💙
                    </div>

                    <p class="day-five-signature">
                        Your Doraemon, Nishchay ❤️
                    </p>

                </div>

            </div>
        `;
    }


    // ======================================
    // DAY 6 — A PICTURE, A THOUSAND MEMORIES
    // ======================================

    else if (day === 6 && unlocked) {

        modalTitle.innerHTML = "A Picture, A Thousand Memories 🥹❤️";

        modalMessage.innerHTML = `

            <div class="day-six-memory">

                <div class="day-six-intro" id="daySixIntro">

                    <div class="day-six-intro-heart">
                        ❤️
                    </div>

                    <h3>Hey Ipshi! ❤️</h3>

                    <p>
                        Today, I found something from our school days.
                        Come, let's go back in time for a moment…
                    </p>

                    <button id="daySixStart">
                        Take me back! ✨
                    </button>

                </div>


                <div class="day-six-content hidden" id="daySixContent">

                    <div class="day-six-floating-stars">
                        ✦ &nbsp; ✧ &nbsp; ✦ &nbsp; ✧ &nbsp; ✦
                    </div>


                    <div class="day-six-polaroid">

                        <img
                            src="https://drive.google.com/thumbnail?id=1zmrNOxXwyvaBNRtCblqB6O_rDC5sPEVm&sz=w1000"
                            alt="A school memory of us"
                            class="day-six-photo">

                        <p class="day-six-photo-caption">
                            One of our school memories ❤️
                        </p>

                    </div>


                    <div class="day-six-photo-note">

                        <h3>
                            Look at us! 😂❤️
                        </h3>

                        <p>
                            So many years ago, standing together at a school
                            event, probably unaware of how many memories
                            we'd end up making over the years.
                        </p>

                    </div>


                    <div class="day-six-letter">

                        <p>
                            Honestly, looking at this picture makes me smile.
                        </p>

                        <p>
                            I sometimes wish we could go back to those school
                            days, meet our younger selves and tell them how
                            many years of memories are waiting ahead.
                        </p>

                        <p>
                            We were so young here, Ipshi! And look at us now. 🥹
                        </p>

                        <p>
                            I'm really glad that somewhere along the way,
                            our paths crossed and you became such a special
                            part of my life.
                        </p>

                    </div>


                    <button id="daySixReveal" class="day-six-reveal-btn">
                        One last little note... ❤️
                    </button>


                    <div class="day-six-final hidden" id="daySixFinal">

                        <p class="day-six-handwritten">

                            Here's to the school days we lived,
                            the memories we made, and all the smiles
                            that are still waiting ahead. ❤️

                            <br><br>

                            Some pictures never get old, do they?

                        </p>

                        <p class="day-six-signature">
                            Your Doraemon, Nishchay 💗
                        </p>

                    </div>

                </div>

            </div>
        `;
    }


    // ======================================
    // DAY 7 — A JAR FULL OF WISHES
    // ======================================

    else if (day === 7 && unlocked) {

        modalTitle.innerHTML = "A Jar Full of Wishes for You ✨";

        modalMessage.innerHTML = `

            <div class="day-seven-container">

                <div class="day-seven-intro" id="daySevenIntro">

                    <div style="font-size:45px;margin-bottom:15px;">
                        ✨ 💗 ✨
                    </div>

                    <h3>Hey Princess! 💗</h3>

                    <p>
                        Today, I haven't brought you a letter
                        or a photograph.
                    </p>

                    <p>
                        I've brought you a jar full of wishes.
                        Pick a star and see what's waiting for you!
                    </p>

                    <button id="daySevenStart">
                        Pick a star ✨
                    </button>

                </div>


                <div class="day-seven-content hidden"
                     id="daySevenContent">

                    <h3 class="day-seven-heading">
                        A Jar Full of Wishes ✨
                    </h3>

                    <p class="day-seven-subtitle">
                        Every little star holds a wish for you. ❤️
                    </p>


                    <div class="day-seven-jar-scene">

                        <div class="day-seven-jar-lid"></div>

                        <div class="day-seven-jar"
                             id="daySevenJar">

                            <button class="day-seven-star"
                                data-star="0"
                                style="left:20px;top:30px;">
                                ⭐
                            </button>

                            <button class="day-seven-star"
                                data-star="1"
                                style="left:80px;top:25px;">
                                🌟
                            </button>

                            <button class="day-seven-star"
                                data-star="2"
                                style="left:115px;top:70px;">
                                ⭐
                            </button>

                            <button class="day-seven-star"
                                data-star="3"
                                style="left:45px;top:105px;">
                                ✨
                            </button>

                            <button class="day-seven-star"
                                data-star="4"
                                style="left:90px;top:145px;">
                                🌟
                            </button>

                        </div>

                    </div>


                    <p class="day-seven-counter"
                       id="daySevenCounter">
                        0 of 5 wishes discovered 💗
                    </p>

                    <div class="day-seven-progress-track">

                        <div class="day-seven-progress-fill"
                             id="daySevenProgressFill">
                        </div>

                    </div>


                    <div class="day-seven-wish hidden"
                         id="daySevenWish">

                        <div class="day-seven-wish-icon"
                             id="daySevenWishIcon">
                            🌸
                        </div>

                        <h3 id="daySevenWishTitle"></h3>

                        <p id="daySevenWishText"></p>

                    </div>


                    <div class="day-seven-final hidden"
                         id="daySevenFinal">

                        <div class="day-seven-final-hearts">
                            💗 ✨ 💗
                        </div>

                        <h3>One last wish, Princess... ❤️</h3>

                        <p>
                            There's one wish I couldn't fit
                            inside any star...
                        </p>

                        <p>
                            I just hope you never run out of reasons
                            to feel happy, loved and proud of yourself.
                        </p>

                        <p>
                            You deserve so much happiness, Ipshi! ❤️
                        </p>

                        <p class="day-seven-signature">
                            — Your Doraemon, Nishchay 💗
                        </p>

                    </div>


                    <p class="day-seven-done hidden"
                       id="daySevenDone">
                        All five wishes are yours. ❤️
                    </p>

                </div>

            </div>
        `;
    }


    // ======================================
    // DAY 8 — SOME CLASS 8 MEMORIES
    // ======================================

    else if (day === 8 && unlocked) {

        modalTitle.innerHTML = "Some Class 8 Memories 😂❤️";

        modalMessage.innerHTML = `

            <div class="day-eight-container">


                <!-- INTRO -->

                <div class="day-eight-intro"
                     id="dayEightIntro">

                    <div class="day-eight-heart">
                        😂 ❤️ 😂
                    </div>

                    <h3>Hey Ipshi! 😂</h3>

                    <p>
                        Today, we're going back to some of our
                        funniest moments.
                    </p>

                    <p>
                        I hope you remember these!
                    </p>

                    <button id="dayEightStart">
                        Unlock our memories ✨
                    </button>

                </div>


                <!-- MAIN CONTENT -->

                <div class="day-eight-content hidden"
                     id="dayEightContent">

                    <h3 class="day-eight-heading">
                        Our Random School Memories 😂
                    </h3>

                    <p class="day-eight-subtitle">
                        A little chat history worth remembering ❤️
                    </p>


                    <!-- MEMORY ONE -->

                    <div class="day-eight-memory-card"
                         id="dayEightMemoryOne">

                        <h3 class="day-eight-memory-title">
                            Memory 1 — Bye Forever 😭
                        </h3>

                        <div class="day-eight-chat"
                             id="dayEightChatOne">
                        </div>

                        <button class="day-eight-next"
                                id="dayEightRevealOne">
                            What happened next? 😂
                        </button>

                        <div class="day-eight-memory-reveal"
                             id="dayEightStoryOne">

                            <h4>FOREVER?! 😭</h4>

                            <p>
                                I genuinely thought you were saying
                                goodbye forever, while for you it was
                                just a normal bye! 😂
                            </p>

                            <p>
                                You really made the word 'bye'
                                unnecessarily dramatic.
                            </p>

                        </div>

                    </div>


                    <!-- MEMORY TWO -->

                    <div class="day-eight-memory-card"
                         id="dayEightMemoryTwo">

                        <h3 class="day-eight-memory-title">
                            Memory 2 — The Admin Drama 🤣
                        </h3>

                        <div class="day-eight-chat"
                             id="dayEightChatTwo">
                        </div>

                        <button class="day-eight-next"
                                id="dayEightRevealTwo">
                            Wait... what happened in the group? 😂
                        </button>

                        <div class="day-eight-memory-reveal"
                             id="dayEightStoryTwo">

                            <h4>AND THEN THERE WAS THIS! 😂</h4>

                            <p>
                                You removed me as admin, and Sumit came
                                to the rescue by making me admin again.
                            </p>

                            <p>
                                I don't know what was going on in that
                                group, but the admin position definitely
                                had its own drama! 😭🤣
                            </p>

                        </div>

                    </div>


                    <!-- FINAL BUTTON -->

                    <button class="day-eight-final-btn hidden"
                            id="dayEightFinalBtn">
                        One last thing ❤️
                    </button>


                    <!-- FINAL REVEAL -->

                    <div class="day-eight-final"
                         id="dayEightFinal">

                        <div class="day-eight-heart">
                            😂 💗 😂
                        </div>

                        <div class="day-eight-final-memories">

                            <strong>Remember these? 😭</strong>

                            <p>
                                "Bye forever." 😂
                            </p>

                            <p>
                                The admin removal and rescue mission. 🤣
                            </p>

                        </div>

                        <h3>From dramatic goodbyes to admin politics...</h3>

                        <p>
                            We really do have some random memories,
                            don't we? 😂
                        </p>

                        <p>
                            And honestly, these are the kind of moments
                            that make looking back so much fun.
                        </p>

                        <p>
                            Here's to all the funny memories we've already
                            made and the ones still waiting ahead. 🥰
                        </p>

                        <p class="day-eight-final-signature">
                            — Your Doraemon, Nishchay 💗
                        </p>

                    </div>

                </div>

            </div>
        `;
    }


    // ======================================
    // OTHER UNLOCKED DAYS
    // ======================================

    else if (unlocked) {

        modalTitle.textContent = `Chapter ${day} ♥`;

        modalMessage.textContent =
            "Your surprise will be placed here. A little something made just for you.";
    }


    // ======================================
    // LOCKED DAYS
    // ======================================

    else {

        modalTitle.textContent = "Not just yet ♥";

        modalMessage.textContent =
            "Some things are worth waiting for. Come back when the day arrives. :)";
    }


    // ======================================
    // SHOW POPUP
    // ======================================

    if (surpriseModal.parentElement !== document.body) {
        document.body.appendChild(surpriseModal);
    }

    surpriseModal.classList.remove("hidden");
    surpriseModal.style.display = "block";


    // ======================================
    // POSITION POPUP
    // ======================================

    const rect = card.getBoundingClientRect();

    requestAnimationFrame(() => {

        const popupWidth = modalBox.offsetWidth;
        const popupHeight = modalBox.offsetHeight;

        let left = rect.left + rect.width / 2;

        left = Math.max(
            popupWidth / 2 + 12,
            Math.min(
                left,
                window.innerWidth - popupWidth / 2 - 12
            )
        );

        let top = rect.bottom + 14;

        if (top + popupHeight > window.innerHeight - 12) {
            top = rect.top - popupHeight - 14;
        }

        top = Math.max(
            12,
            Math.min(
                top,
                window.innerHeight - popupHeight - 12
            )
        );

        modalBox.style.left = left + "px";
        modalBox.style.top = top + "px";

        if (popupHeight > window.innerHeight - 24) {

            modalBox.style.top = "12px";
            modalBox.style.maxHeight = "calc(100vh - 24px)";
            modalBox.style.overflowY = "auto";

        } else {

            modalBox.style.maxHeight = "";
            modalBox.style.overflowY = "";
        }

    });


    // ======================================
    // DAY 1 — ENVELOPE INTERACTION
    // ======================================

    if (day === 1 && unlocked) {

        const envelope = document.getElementById("dayOneEnvelope");
        const letter = document.getElementById("dayOneLetter");
        const hint = document.getElementById("envelopeHint");

        envelope.addEventListener("click", () => {

            envelope.classList.add("opened");

            hint.textContent =
                "A little something from your Doraemon...";

            setTimeout(() => {
                letter.classList.add("letter-visible");
            }, 650);

        });

        document.getElementById("dayTwoTeaser").addEventListener("click", () => {

            document.getElementById("dayTwoMessage")
                .classList.add("message-visible");

            document.getElementById("dayTwoTeaser").textContent =
                "See you tomorrow, Princess ♥";

        });

    }


    // ======================================
    // DAY 2 — CAMERA AND MESSAGE INTERACTION
    // ======================================

    if (day === 2 && unlocked) {

        const video = document.getElementById("dayTwoVideo");
        const glass = document.getElementById("mirrorGlass");

        const startBtn = document.getElementById("startMirror");
        const nextBtn = document.getElementById("nextMirrorMessage");
        const captureBtn = document.getElementById("captureMirror");

        const message = document.getElementById("mirrorMessage");
        const caption = document.getElementById("mirrorCaption");
        const signature = document.getElementById("mirrorSignature");
        const status = document.getElementById("mirrorStatus");

        let step = 0;


        // START CAMERA

        startBtn.addEventListener("click", async () => {

            if (
                !navigator.mediaDevices ||
                !navigator.mediaDevices.getUserMedia
            ) {

                status.textContent =
                    "Camera needs HTTPS or localhost.";

                return;
            }

            startBtn.disabled = true;

            status.textContent =
                "Waiting for camera permission...";

            try {

                stopDayTwoCamera();

                dayTwoStream = await navigator.mediaDevices.getUserMedia({

                    video: {
                        facingMode: "user"
                    },

                    audio: false

                });

                video.srcObject = dayTwoStream;

                await video.play();

                glass.classList.add("camera-active");

                captureBtn.disabled = false;

                startBtn.textContent = "Mirror is ready ✨";

                status.textContent =
                    "Your reflection is right here, Princess. ❤️";

            } catch (error) {

                startBtn.disabled = false;

                status.textContent =
                    "Camera permission wasn't granted. You can still enjoy the messages. ❤️";
            }

        });


        // MESSAGE SEQUENCE

        const moments = [

            "There she is... that's the smile I was talking about. 🥹",

            "I wish you could borrow my eyes for a moment..."

        ];

        nextBtn.addEventListener("click", () => {

            if (step < moments.length) {

                message.classList.remove("visible");

                setTimeout(() => {

                    message.textContent = moments[step];

                    if (step === 1) {

                        message.classList.add("final");

                        caption.textContent =
                            "If only you could see what I see...";

                    } else {

                        caption.textContent =
                            "And that's my favourite view. ❤️";
                    }

                    message.classList.add("visible");

                    step++;

                }, 450);

            } else {

                signature.classList.add("visible");

                caption.textContent =
                    "Never forget how beautiful you are.";

                nextBtn.textContent =
                    "See you on Day 3 ♥";

                nextBtn.disabled = true;
            }

        });


        // OPTIONAL SELFIE CAPTURE AND SHARING

        captureBtn.addEventListener("click", async () => {

            if (!video.videoWidth || !video.videoHeight) {

                status.textContent =
                    "Please wait for the camera image.";

                return;
            }

            const canvas = document.createElement("canvas");

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const context = canvas.getContext("2d");

            context.translate(canvas.width, 0);
            context.scale(-1, 1);

            context.drawImage(
                video,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const blob = await new Promise(resolve => {

                canvas.toBlob(
                    resolve,
                    "image/jpeg",
                    0.92
                );

            });

            if (!blob) {

                status.textContent =
                    "Couldn't create the photo. Please try again.";

                return;
            }

            const file = new File(
                [blob],
                "Ipshi-mirror-moment.jpg",
                {
                    type: "image/jpeg"
                }
            );


            // SHARE THROUGH DEVICE SHARE SHEET

            if (
                navigator.canShare &&
                navigator.canShare({ files: [file] })
            ) {

                try {

                    await navigator.share({

                        files: [file],

                        title: "A little mirror moment ❤️",

                        text: "A little moment from your Doraemon."

                    });

                } catch (error) {

                    if (error.name !== "AbortError") {

                        status.textContent =
                            "Sharing wasn't available. Try again.";
                    }
                }

            } else {

                // OTHERWISE DOWNLOAD THE PHOTO

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;
                link.download = "Ipshi-mirror-moment.jpg";

                link.click();

                URL.revokeObjectURL(url);

                status.textContent =
                    "Photo saved. You can share it with your Doraemon. ❤️";
            }

        });

    }


    // ======================================
    // DAY 3 — SCRAPBOOK INTERACTION
    // ======================================

    if (day === 3 && unlocked) {

        const revealBtn = document.getElementById("revealDayThree");
        const finalMessage = document.getElementById("dayThreeFinal");
        const doneBtn = document.getElementById("dayThreeDone");

        revealBtn.addEventListener("click", () => {

            finalMessage.classList.add("show-final");

            revealBtn.style.display = "none";

        });

        doneBtn.addEventListener("click", () => {

            doneBtn.textContent = "Until tomorrow, Princess! ❤️";

            doneBtn.disabled = true;

        });

    }


    // ======================================
    // DAY 4 — CARD INTERACTION
    // ======================================

    if (day === 4 && unlocked) {

        const cards = document.querySelectorAll(".day-four-card");
        const countDisplay = document.getElementById("dayFourCount");
        const finalMessage = document.getElementById("dayFourFinal");

        let revealedCount = 0;

        cards.forEach(card => {

            card.addEventListener("click", () => {

                if (card.classList.contains("revealed")) return;

                card.classList.add("revealed");
                revealedCount++;

                countDisplay.textContent =
                    `${revealedCount} of 5 discovered 💗`;

                if (revealedCount === 5) {
                    finalMessage.classList.add("show-day-four-final");
                }

            });

        });

    }


    // ======================================
    // DAY 5 — QUIZ INTERACTION
    // ======================================

    if (day === 5 && unlocked) {

        const welcome = document.getElementById("dayFiveWelcome");
        const game = document.getElementById("dayFiveGame");
        const finalScreen = document.getElementById("dayFiveFinal");

        const startBtn = document.getElementById("startDayFive");

        const questionElement = document.getElementById("dayFiveQuestion");
        const optionsContainer = document.getElementById("dayFiveOptions");

        const feedbackElement = document.getElementById("dayFiveFeedback");
        const nextBtn = document.getElementById("dayFiveNext");

        const questionCount = document.getElementById("dayFiveQuestionCount");
        const progressFill = document.getElementById("dayFiveProgressFill");
        const heartsElement = document.getElementById("dayFiveHearts");

        let currentQuestion = 0;


        // QUESTIONS AND FEEDBACK

        const questions = [

            {
                question: "What do you think makes you the prettiest? 🥹",

                options: [
                    "Your smile 🌷",
                    "Your eyes ✨",
                    "Your expressions 😂",
                    "Everything about you 🥰"
                ],

                feedback:
                    "You know what? Every single one of these is true. But I don't think you even realise how pretty you are. ❤️"
            },

            {
                question: "What do you deserve more of? 💗",

                options: [
                    "Happiness 🌸",
                    "Compliments 🥰",
                    "Surprises 🎁",
                    "All of these ❤️"
                ],

                feedback:
                    "All of these, and so much more. I hope life gives you happiness in quantities you never have to ask for. ❤️"
            },

            {
                question: "What's your most special quality? 🌷",

                options: [
                    "Your kindness 💕",
                    "Your smile 😊",
                    "Your way of talking 💬",
                    "The way you make people feel special 🥹"
                ],

                feedback:
                    "And that's what makes you so special. It's not just who you are, it's how people feel around you. ❤️"
            },

            {
                question: "What should you do more often? ✨",

                options: [
                    "Take pictures 📸",
                    "Treat yourself 🎀",
                    "Smile without a reason 🌸",
                    "Realise how amazing you are 🥰"
                ],

                feedback:
                    "Consider this your official permission to do all four. No excuses, Princess. 🫵🏻💕"
            },

            {
                question: "One thing you should never forget? ❤️",

                options: [
                    "You're beautiful 🌷",
                    "You're precious 💗",
                    "You're capable of amazing things ✨",
                    "You're all of these and so much more 🥰"
                ],

                feedback:
                    "Memorise this one. On the days you forget, your Doraemon will happily remind you again. 🥹❤️"
            }

        ];


        // START QUIZ

        startBtn.addEventListener("click", () => {

            welcome.classList.add("hidden");
            game.classList.remove("hidden");

            showDayFiveQuestion();

        });


        // DISPLAY CURRENT QUESTION

        function showDayFiveQuestion() {

            const q = questions[currentQuestion];

            questionElement.textContent = q.question;

            questionCount.textContent =
                `Question ${currentQuestion + 1} of 5`;

            progressFill.style.width =
                ((currentQuestion + 1) / 5 * 100) + "%";

            heartsElement.textContent =
                "💗 ".repeat(currentQuestion + 1) +
                "🤍 ".repeat(4 - currentQuestion);


            // RESET FEEDBACK AND NEXT BUTTON

            feedbackElement.classList.add("hidden");

            nextBtn.classList.add("hidden");

            // RESET PREVIOUS ANSWER STATE
            optionsContainer.classList.remove("answered");

            optionsContainer.innerHTML = "";


            // CREATE OPTIONS

            q.options.forEach((option, index) => {

                const button = document.createElement("button");

                button.classList.add("day-five-option");

                button.textContent = option;

                button.addEventListener("click", () => {

                    // PREVENT MULTIPLE ANSWERS

                    if (optionsContainer.classList.contains("answered")) {
                        return;
                    }

                    optionsContainer.classList.add("answered");

                    // HIGHLIGHT SELECTED ANSWER

                    button.classList.add("selected");

                    // DISABLE ALL OPTIONS

                    const allOptions =
                        optionsContainer.querySelectorAll("button");

                    allOptions.forEach(btn => {
                        btn.disabled = true;
                    });


                    // SHOW SWEET FEEDBACK

                    feedbackElement.textContent =
                        q.feedback;

                    feedbackElement.classList.remove("hidden");


                    // SHOW NEXT BUTTON

                    nextBtn.classList.remove("hidden");

                    if (currentQuestion === 4) {

                        nextBtn.textContent =
                            "Reveal the final message ❤️";

                    } else {

                        nextBtn.textContent =
                            "Next question 💗";
                    }

                });

                optionsContainer.appendChild(button);

            });

        }


        // NEXT QUESTION OR FINAL REVEAL

        nextBtn.addEventListener("click", () => {

            if (currentQuestion < 4) {

                currentQuestion++;

                showDayFiveQuestion();

            } else {

                game.classList.add("hidden");

                finalScreen.classList.remove("hidden");

            }

        });

    }


    // ======================================
    // DAY 6 — SCRAPBOOK INTERACTION
    // ======================================

    if (day === 6 && unlocked) {

        const startBtn = document.getElementById("daySixStart");
        const introScreen = document.getElementById("daySixIntro");
        const content = document.getElementById("daySixContent");

        const revealBtn = document.getElementById("daySixReveal");
        const finalMessage = document.getElementById("daySixFinal");


        // START THE MEMORY

        startBtn.addEventListener("click", () => {

            introScreen.classList.add("hidden");

            content.classList.remove("hidden");

            content.classList.add("day-six-show");

        });


        // REVEAL THE FINAL NOTE

        revealBtn.addEventListener("click", () => {

            finalMessage.classList.remove("hidden");

            finalMessage.classList.add("day-six-final-show");

            revealBtn.style.display = "none";

        });

    }


    // ======================================
    // DAY 7 — WISH JAR INTERACTION
    // ======================================

    if (day === 7 && unlocked) {

        const introScreen = document.getElementById("daySevenIntro");
        const content = document.getElementById("daySevenContent");
        const startBtn = document.getElementById("daySevenStart");

        const jar = document.getElementById("daySevenJar");
        const stars = document.querySelectorAll(".day-seven-star");

        const wishBox = document.getElementById("daySevenWish");
        const wishIcon = document.getElementById("daySevenWishIcon");
        const wishTitle = document.getElementById("daySevenWishTitle");
        const wishText = document.getElementById("daySevenWishText");

        const counter = document.getElementById("daySevenCounter");
        const progressFill = document.getElementById("daySevenProgressFill");

        const finalMessage = document.getElementById("daySevenFinal");
        const doneMessage = document.getElementById("daySevenDone");

        let wishesDiscovered = 0;
        let currentStarIndex = 0;

        const wishes = [

            {
                icon: "🌸",
                title: "For Your Smile",
                text: "I hope you always have countless reasons to smile, even on days when nothing seems to go right."
            },

            {
                icon: "⭐",
                title: "For Your Dreams",
                text: "I hope every dream you've quietly held close finds its way into reality."
            },

            {
                icon: "🥰",
                title: "For Your Happiness",
                text: "I hope happiness finds you in the smallest moments and stays a little longer."
            },

            {
                icon: "🦋",
                title: "For Your Confidence",
                text: "I hope you always see yourself with the same kindness and admiration that you deserve."
            },

            {
                icon: "💫",
                title: "For Your Future",
                text: "I hope life surprises you with beautiful opportunities, wonderful experiences and everything your heart wishes for."
            }

        ];


        // START THE EXPERIENCE

        startBtn.addEventListener("click", () => {

            introScreen.classList.add("hidden");

            content.classList.remove("hidden");

        });


        // PICK A STAR

        stars.forEach(star => {

            star.addEventListener("click", () => {

                // PREVENT PICKING THE SAME STAR AGAIN

                if (star.classList.contains("picked")) {
                    return;
                }

                if (currentStarIndex >= wishes.length) {
                    return;
                }

                star.classList.add("picked");

                const wish = wishes[currentStarIndex];

                wishesDiscovered++;
                currentStarIndex++;

                counter.textContent =
                    `${wishesDiscovered} of 5 wishes discovered 💗`;

                progressFill.style.width =
                    (wishesDiscovered / 5 * 100) + "%";


                // REVEAL THE WISH

                wishIcon.textContent = wish.icon;

                wishTitle.textContent = wish.title;

                wishText.textContent = wish.text;

                wishBox.classList.remove("hidden");

                // RESTART REVEAL ANIMATION

                wishBox.style.animation = "none";

                void wishBox.offsetWidth;

                wishBox.style.animation =
                    "daySevenWishReveal 0.7s ease";


                // JAR GLOW AFTER ALL FIVE WISHES

                if (wishesDiscovered === 5) {

                    jar.classList.add("day-seven-jar-glow");

                    doneMessage.classList.remove("hidden");

                    setTimeout(() => {

                        finalMessage.classList.remove("hidden");

                        finalMessage.style.animation =
                            "daySevenWishReveal 1s ease";

                    }, 1000);

                }

            });

        });

    }


    // ======================================
    // DAY 8 — CHAT MEMORY INTERACTION
    // ======================================

    if (day === 8 && unlocked) {

        const introScreen = document.getElementById("dayEightIntro");
        const content = document.getElementById("dayEightContent");

        const startBtn = document.getElementById("dayEightStart");

        const chatOne = document.getElementById("dayEightChatOne");
        const revealOneBtn = document.getElementById("dayEightRevealOne");
        const storyOne = document.getElementById("dayEightStoryOne");

        const chatTwo = document.getElementById("dayEightChatTwo");
        const revealTwoBtn = document.getElementById("dayEightRevealTwo");
        const storyTwo = document.getElementById("dayEightStoryTwo");

        const finalBtn = document.getElementById("dayEightFinalBtn");
        const finalScreen = document.getElementById("dayEightFinal");

        let memoryOneDone = false;
        let memoryTwoDone = false;


        // START

        startBtn.addEventListener("click", () => {

            introScreen.classList.add("hidden");
            content.classList.remove("hidden");

            // FIRST CHAT MESSAGE

            chatOne.innerHTML = `

                <div class="day-eight-chat-bubble day-eight-bubble-ips"
                     style="animation-delay:0.3s">

                    <span class="day-eight-chat-name">
                        Ipshita
                    </span>

                    Bye forever.

                    <span class="day-eight-time">
                        4:42 PM
                    </span>

                </div>

            `;

        });


        // MEMORY ONE REVEAL

        revealOneBtn.addEventListener("click", () => {

            if (memoryOneDone) return;

            memoryOneDone = true;

            storyOne.classList.add("show");

            revealOneBtn.textContent =
                "Moving on to the next memory 🤣";

            revealOneBtn.disabled = true;

        });


        // MEMORY TWO — ADMIN DRAMA

        revealTwoBtn.addEventListener("click", () => {

            if (memoryTwoDone) return;

            memoryTwoDone = true;

            revealTwoBtn.disabled = true;

            chatTwo.innerHTML = "";

            // IPSHITA REMOVES NISHCHAY

            const removeAction = document.createElement("div");

            removeAction.className =
                "day-eight-admin-action day-eight-admin-removed";

            removeAction.textContent =
                "😭 Ipshita removed Nishchay as admin";

            chatTwo.appendChild(removeAction);


            setTimeout(() => {

                removeAction.classList.add("show");

            }, 100);


            // SUMIT RESCUES NISHCHAY

            setTimeout(() => {

                const rescueAction = document.createElement("div");

                rescueAction.className =
                    "day-eight-admin-action day-eight-admin-restored";

                rescueAction.textContent =
                    "🦸 Sumit added Nishchay as admin";

                chatTwo.appendChild(rescueAction);

                setTimeout(() => {

                    rescueAction.classList.add("show");

                }, 100);

            }, 1200);


            // CHAT REACTION

            setTimeout(() => {

                const reaction = document.createElement("div");

                reaction.className =
                    "day-eight-chat-bubble day-eight-bubble-me";

                reaction.innerHTML = `

                    <span class="day-eight-chat-name">
                        Nishchay
                    </span>

                    WAIT WHAT JUST HAPPENED?! 😭🤣

                    <span class="day-eight-time">
                        4:48 PM
                    </span>

                `;

                chatTwo.appendChild(reaction);

            }, 2400);


            // REVEAL THE STORY

            setTimeout(() => {

                storyTwo.classList.add("show");

                finalBtn.classList.remove("hidden");

            }, 3300);

        });


        // FINAL REVEAL

        finalBtn.addEventListener("click", () => {

            finalScreen.classList.add("show");

            finalBtn.style.display = "none";

        });

    }

} // END openSurprise()


// ==========================================
// 11. CLOSE POPUP
// ==========================================

closeSurprise.addEventListener("click", () => {

    stopDayTwoCamera();

    surpriseModal.classList.add("hidden");

});


// CLOSE BY CLICKING OUTSIDE POPUP

surpriseModal.addEventListener("click", (event) => {

    if (event.target === surpriseModal) {

        stopDayTwoCamera();

        surpriseModal.classList.add("hidden");
    }

});


// ==========================================
// 12. CREATE TWINKLING STARS
// ==========================================

function createTwinklingStars() {

    universeMap.querySelectorAll(".twinkle-star").forEach(star => {
        star.remove();
    });

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("div");

        star.classList.add("twinkle-star");

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        star.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        universeMap.appendChild(star);
    }
}


// ==========================================
// 13. CREATE THE 90 CHAPTER CONSTELLATION
// ==========================================

function createVault() {

    // CLEAR PREVIOUS NODES AND PATHS

    surpriseGrid.innerHTML = "";

    const unlockedDays = getUnlockedDays();

    const mapWidth = universeMap.clientWidth;
    const mapHeight = universeMap.clientHeight;

    if (mapWidth === 0 || mapHeight === 0) return;

    const centerX = mapWidth / 2;
    const centerY = mapHeight / 2;

    createTwinklingStars();


    // THREE CONSTELLATION RINGS

    const rings = [

        { rx: mapWidth * 0.22, ry: mapHeight * 0.20 },

        { rx: mapWidth * 0.32, ry: mapHeight * 0.32 },

        { rx: mapWidth * 0.42, ry: mapHeight * 0.43 }

    ];

    const constellationPoints = [];

    let day = 1;


    // GENERATE 30 CHAPTERS PER RING

    rings.forEach((ring, ringIndex) => {

        for (let i = 0; i < 30; i++) {

            const angle =
                (i / 30) * Math.PI * 2 +
                ringIndex * 0.16;

            const x = centerX + ring.rx * Math.cos(angle);
            const y = centerY + ring.ry * Math.sin(angle);

            constellationPoints.push(`${x},${y}`);


            // CREATE CHAPTER NODE

            const card = document.createElement("div");

            card.classList.add("vault-card");


            // SPECIAL MILESTONE CHAPTERS

            const isMilestone = day % 10 === 0;

            if (isMilestone) {
                card.classList.add("milestone");
            }


            // CHECK UNLOCK STATUS

            const unlocked = day <= unlockedDays;

            const chapterDay = day;


            // POSITION NODE

            const cardSize = isMilestone ? 42 : 36;

            card.style.left = (x - cardSize / 2) + "px";
            card.style.top = (y - cardSize / 2) + "px";

            card.style.width = cardSize + "px";
            card.style.height = cardSize + "px";


            // NODE APPEARANCE

            card.innerHTML = `
                <span class="day-number">${chapterDay}</span>
            `;

            if (unlocked) {

                card.classList.add("unlocked");

            } else {

                card.classList.add("locked");
            }


            // CLICK EVENT

            card.addEventListener("click", () => {

                openSurprise(chapterDay, unlocked, card);

            });

            surpriseGrid.appendChild(card);

            day++;

        }

    });


    // ======================================
    // DRAW CONSTELLATION CONNECTING PATH
    // ======================================

    const svgNS = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(svgNS, "svg");

    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");

    svg.style.position = "absolute";
    svg.style.inset = "0";
    svg.style.zIndex = "1";
    svg.style.pointerEvents = "none";


    const path = document.createElementNS(svgNS, "polyline");

    path.setAttribute(
        "points",
        constellationPoints.join(" ")
    );

    path.setAttribute("fill", "none");

    path.setAttribute(
        "stroke",
        "rgba(190, 140, 255, 0.35)"
    );

    path.setAttribute("stroke-width", "1.5");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    path.style.filter =
        "drop-shadow(0 0 5px rgba(180, 120, 255, 0.7))";

    svg.appendChild(path);

    surpriseGrid.appendChild(svg);


    // ======================================
    // UPDATE VAULT PROGRESS
    // ======================================

    vaultProgressFill.style.width =
        (unlockedDays / 90 * 100) + "%";

    vaultProgressText.textContent =
        `${unlockedDays} of 90 chapters discovered`;

}


// ==========================================
// 14. INITIALIZE VAULT WHEN VISIBLE
// ==========================================

let vaultInitialized = false;

const vaultObserver = new ResizeObserver(() => {

    if (
        !vaultInitialized &&
        universeMap.clientWidth > 0 &&
        universeMap.clientHeight > 0
    ) {

        createVault();

        vaultInitialized = true;

        vaultObserver.disconnect();
    }

});

vaultObserver.observe(universeMap);


// ==========================================
// 15. REPOSITION NODES ON WINDOW RESIZE
// ==========================================

window.addEventListener("resize", () => {

    if (universeMap.clientWidth > 0) {

        createVault();

    }

});