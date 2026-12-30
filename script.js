const button = document.getElementById("openButton");

const slides = [
    {
        title: "The way I see you",
        folder: "slide1",
        prefix: "photo",
        count: 9,
        text: `
            Sometimes I wonder if you actually see yourself the way I see you.

            You're genuinely one of the most beautiful people I've ever seen. And I'm not talking only about your appearance. It's the little things, your expressions, your smile, the way you are.

            I hope you never forget how special you are to me. I appreciate you more than words could ever explain.
        `
    },
    {
        title: "My favourite little chaos",
        folder: "slide2",
        prefix: "funny",
        count: 12,
        text: `
            I don't think you realize how much happiness you bring into my life.

            Even on days when nothing seems to go right, somehow you manage to make me smile. Your silly moments, your jokes, your weirdness and all those little things that make you YOU.

            I wouldn't trade any of them for anything. Never stop being your silly self.
        `
    },
    {
        title: "You're never alone",
        folder: "slide3",
        prefix: "strong",
        count: 4,
        text: `
            I know that sometimes life gets overwhelming. I know you have days when everything feels like too much, even if you don't always show it.

            But I want you to remember something. You don't have to face everything alone.

            Whatever happens, I'll be by your side. I'll listen, I'll support you and I'll do my best to help you through it.

            Your problems aren't just yours anymore. They're ours. We face them together.

            And no matter how difficult things get, I'll always do my best to stand beside you.
        `
    }
];

let currentSlide = 0;

function showApology() {
    document.querySelector(".welcome").innerHTML = `
        <div class="heart">♡</div>

        <h1>I'm sorry.</h1>

        <p>
            I know that my words hurt you.
            And even if I said them out of anger,
            that doesn't make them okay.
        </p>

        <p>
            You deserve kindness, respect
            and someone who makes you feel appreciated.
        </p>

        <p>
            I don't expect everything to be okay
            immediately. I just want you to know
            that I'm truly sorry.
        </p>

        <h2>You're important to me. ♡</h2>

        <button id="continueButton">Continue ♡</button>
    `;

    document.getElementById("continueButton")
        .addEventListener("click", () => showSlide(0));
}

function showSlide(index) {
    currentSlide = index;

    const slide = slides[index];
    const container = document.querySelector(".welcome");

    let photos = "";

    for (let i = 1; i <= slide.count; i++) {
        const base = `images/${slide.folder}/${slide.prefix}${i}`;

        photos += `
            <div class="photo-card">
                <img
                    src="${base}.jpg"
                    alt="A special memory"
                    onerror="
                        if (!this.dataset.fallback) {
                            this.dataset.fallback = '1';
                            this.src = '${base}.jpeg';
                        } else if (this.dataset.fallback === '1') {
                            this.dataset.fallback = '2';
                            this.src = '${base}.png';
                        }
                    "
                >
            </div>
        `;
    }

    container.innerHTML = `
        <div class="heart">♡</div>

        <h1>${slide.title}</h1>

        <div class="gallery">
            ${photos}
        </div>

        <p class="slide-text">${slide.text}</p>

        <button id="nextButton">
            ${index === slides.length - 1
                ? "One last thing... ♡"
                : "Next ♡"}
        </button>
    `;

    document.getElementById("nextButton")
        .addEventListener("click", () => {
            if (currentSlide < slides.length - 1) {
                showSlide(currentSlide + 1);
            } else {
                showEnding();
            }
        });
}

function showEnding() {
    const container = document.querySelector(".welcome");

    container.innerHTML = `
        <div class="heart">♡</div>

        <h1>One last thing...</h1>

        <p>
            There's something I've been wanting
            to tell you.
        </p>

        <div class="envelope-scene">
            <div class="envelope" id="envelope">
                <div class="envelope-letter"></div>
                <div class="envelope-flap"></div>
                <div class="envelope-front"></div>
                <div class="envelope-heart">♡</div>
            </div>
        </div>

        <button id="openLetter">
            Open your letter ♡
        </button>
    `;

    document.getElementById("openLetter")
        .addEventListener("click", function() {
            const envelope = document.getElementById("envelope");

            envelope.classList.add("opened");
            this.style.display = "none";

            setTimeout(() => {
                container.innerHTML = `
                    <div class="letter-paper">
                        <div class="heart">♡</div>

                        <h1>To the person I want to spend my life with.</h1>

                        <p>I honestly don't even know where to begin.</p>
                        
                        <p>
                            There are so many things I want to tell you,
                            so many little details I want you to know that
                            I remember, and so many feelings that I don't
                            think I'll ever be able to put into words completely.
                        </p>

                        <p>But I'll try.</p>

                        <p>
                            You're the person who makes me feel loved for
                            who I am, not for what I can give you. And I
                            don't think you understand how much that means to me.
                        </p>

                        <p>
                            You're the only person I've ever truly allowed
                            myself to open up to. The only person I've let
                            see me cry without trying to hide it. And do you
                            remember what you did? You didn't leave. You
                            stayed, comforted me, and told me everything
                            was going to be okay.
                        </p>

                        <p>I don't think I'll ever forget that moment.</p>

                        <p>
                            You made me feel safe enough to be vulnerable,
                            something I never really knew how to do before.
                            And I am endlessly grateful for that.
                        </p>

                        <p>
                            I'm proud of you. I'm proud of the person you are,
                            of the things you overcome, and of the little
                            steps you take even when things aren't easy.
                            You make me happy in ways I never expected
                            someone could.
                        </p>

                        <p>And you know what? I remember things. A lot of things.</p>

                        <p>
                            I remember that you're afraid of insects.
                            I remember that you don't really like holding
                            hands while walking, but would rather wrap
                            yourself around my arm. I remember you teaching
                            me how to say "I want to kiss you" in Spanish —
                            <em>voy a besarte</em>.
                        </p>

                        <p>
                            I remember how much you hate the clicking of
                            pens and things swinging around, even that
                            little tree hanging from the rear-view mirror
                            in a car because the movement makes you feel sick.
                        </p>

                        <p>
                            I remember when you were so terrified after
                            finding out that you and your cousin had a
                            cockroach in the bathroom. You even called
                            Juan to get rid of it, only for it to disappear
                            before he could do anything. And now you have
                            that little cockroach in a water jar because
                            you're trying to overcome your fear.
                        </p>

                        <p>
                            I remember all of it. Not because I try to
                            memorize everything, but because when it comes
                            to you, even the smallest things become
                            important to me.
                        </p>

                        <p>
                        I love when you call me baby. I love hearing
                            your voice. I love spending time with you,
                            even when we're doing absolutely nothing.
                        </p>

                        <p>
                            I love making stupid jokes, even though I'm
                            honestly terrible at them and you barely find
                            them funny. Somehow, we still end up laughing
                            together. And those moments mean more to me
                            than you probably realize.
                        </p>

                        <p>
                            I also love seeing you slowly become more
                            comfortable opening up to me. I remember
                            telling you that you could tell me anything,
                            that you didn't have to keep everything to
                            yourself. And when you finally started
                            trusting me with your feelings, it meant so much.
                        </p>

                        <p>
                            I remember when you cried with me, too.
                            I felt incredibly trusted in that moment.
                            I felt like I had become someone you could
                            turn to, someone you didn't have to pretend around.
                        </p>

                        <p>
                            And I want to protect that trust. I want you
                            to always know that you can be yourself with me,
                            even on your worst days.
                        </p>

                        <p>
                        I want to experience life with you. I want to
                            collect memories, discover new places, laugh
                            at things nobody else would understand, and
                            get through the difficult days together.
                        </p>

                        <p>
                            I don't date you just to see how long we can last.
                            I date you because I genuinely see a future with you.
                        </p>

                        <p>
                            I want to marry you one day. I want to build
                            a home with you, grow together, and maybe one
                            day watch you become the mother of our children.
                            I want the ordinary days just as much as the
                            extraordinary ones.
                        </p>

                        <p>
                            I don't know exactly what the future holds,
                            but I know what I hope for. And you're in
                            every version of that future I imagine.
                        </p>

                        <p>
                            Sometimes the thought of losing you scares me,
                            simply because of how much you mean to me.
                            But I never want that fear to become a burden
                            for you. I want to love you in a way that
                            makes you feel free, appreciated, respected,
                            and safe.
                        </p>

                        <p>
                            I want to keep choosing you, not just when
                            everything is easy, but also when life gets complicated.
                        </p>

                        <p>
                        You are one of the greatest joys in my life.
                            And if there's one thing I hope you never doubt,
                            it's how much I love you.
                        </p>

                        <p>Thank you for staying.<br>
                        Thank you for trusting me.<br>
                        Thank you for being yourself.<br>
                        Thank you for making me feel loved.</p>

                        <p>And most importantly, thank you for being you.</p>

                        <h2>I love you. More than this letter could ever explain.</h2>

                        <p class="letter-signature">
                            Yours, always hoping for a lifetime together. ♡
                        </p>
                    </div>
                `;
            }, 1100);
        });
}

// Start apology when the welcome button is clicked
button.addEventListener("click", showApology);


// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("floating-heart");
    heart.innerHTML = "♡";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 700);

// Background music player

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.innerHTML = "♫ Pause our song";
        } catch (error) {
            musicButton.innerHTML = "Unable to play music";
        }
    } else {
        music.pause();
        musicButton.innerHTML = "♫ Play our song";
    }
});