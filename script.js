const container = document.getElementById("rock-container");
const faceEl = document.getElementById("rock-face");
const message = document.getElementById("message");

const soundClick = document.getElementById("sound-click");
const soundBlink = document.getElementById("sound-blink");
const soundLook = document.getElementById("sound-look");
const soundMove = document.getElementById("sound-move");

const neutral = "•‿•";
const closedEyes = "-‿-";

// MESSAGES HERE (Don't mind this part pls)
const messages = [
    "The rock stares into your soul, knowing your deepest regrets.",
    "The rock seems to mock your existence, quietly judging.",
    "The rock whispers secrets only it knows. Secrets you don't want to hear.",
    "The rock’s eyes narrow as if it knows what you did last summer.",
    "The rock is aware of every choice you’ve ever made. It disapproves.",
    "The rock shifts slightly, like it’s preparing for something... sinister.",
    "You feel a cold shiver. The rock is watching you... always watching.",
    "The rock seems to be considering whether or not you’re worthy of its attention.",
    "The rock subtly vibrates, like it's plotting something terrible.",
    "The rock makes an eerie sound, like it’s laughing at you in silence.",
    "The rock’s gaze follows you, and you realize it’s far more aware than you thought.",
    "The rock appears to have anticipated your every movement. It knows you.",
    "The rock seems to be waiting for something. Perhaps for you to slip up.",
    "A quiet, ominous rumble comes from the rock. You feel a sense of impending doom.",
    "The rock blinks once, as if acknowledging some dark fate awaiting you.",
    "The rock seems to be... shifting its weight? Almost like it’s preparing for something... catastrophic.",
    "The rock tilts its head, as if it’s seen your worst fears and finds them amusing.",
    "The rock hums softly, and you wonder if it’s contemplating your future—or your demise.",
    "A chilling breeze sweeps through the air. The rock feels like it’s about to speak... or strike.",
    "The rock’s expression changes. It’s as though it knows your thoughts... and is displeased.",
    "The rock seems to be watching you, waiting for the perfect moment to strike.",
    "You feel the rock's gaze pierce you, dissecting your every flaw.",
    "The rock subtly shifts, as if it's aware of your every decision... and regrets them all.",
    "The rock doesn’t blink, doesn’t move, yet you can feel it judging your very existence.",
    "The rock’s surface seems to ripple for a moment—like it’s alive, aware, and disappointed.",
    "The rock doesn’t need to speak. It knows everything about you, more than you could ever admit.",
    "The rock’s dark stare is enough to make you question everything you know about yourself.",
    "The rock stirs slightly, and you can feel it measuring your worth.",
    "The rock’s silent judgment cuts deeper than any words could.",
    "The rock seems to understand your every thought, every regret, every fear.",
    "The rock vibrates with a low, menacing hum. It knows something you don’t.",
    "The rock moves ever so slightly, as if preparing for the inevitable.",
    "You feel the rock's gaze follow you, like it knows exactly where you’ve been and where you’re going.",
    "A cold shiver crawls down your spine. The rock is... alive in a way you can’t explain.",
    "You feel its presence. The rock is aware of everything around you, and it’s watching.",
    "The rock trembles, as if it’s ready to expose your darkest secrets to the world.",
    "The rock’s quiet hum sends a ripple of unease through your body.",
    "The rock seems to understand your past, your future, and every mistake you've made.",
    "The rock tilts slightly, considering the depths of your fate. It’s not looking good.",
    "There’s an unsettling silence that follows the rock’s stare. It knows what you’re thinking.",
    "The rock’s eyes seem to widen, as if it’s witnessed something terrible. Something you’ve done.",
    "You swear you saw the rock’s expression change. It’s mocking you, isn't it?",
    "The rock’s stillness is unsettling. It feels like it’s gathering information... about you.",
    "You feel the rock’s stare burning into you, judging every inch of your being.",
    "It’s as if the rock is silently questioning your very existence. And it doesn’t approve.",
    "The rock seems to sway ever so slightly, as though it’s preparing to reveal something... sinister.",
    "The rock emits a faint vibration, like it's collecting your deepest thoughts, your most secret fears.",
    "You suddenly realize the rock is waiting for you to make the wrong move. And you will.",
    "The rock is no longer just a rock. It knows too much, and it’s waiting for you to slip.",
    "The air grows heavy with an eerie tension, and the rock seems to grow more... aware.",
    "The rock is perfectly still, yet you can feel its eyes upon you, always watching.",
    "A subtle rumble emanates from the rock, like it’s preparing to unleash something dark.",
    "You feel it before you hear it: the rock is aware, it’s watching, and it’s waiting.",
    "The rock makes a subtle sound, almost like a whisper, but you can’t quite catch it.",
    "The rock seems to grow heavier, as if it’s bearing the weight of your every decision.",
    "You realize the rock has been silently watching, knowing exactly who you are.",
    "The rock shifts, but it’s not an ordinary movement. It’s like it’s reacting to you.",
    "The rock hums faintly, as though it's amused by something only it understands.",
    "The rock moves slightly, its surface rippling. It’s almost like it’s alive, aware.",
    "The rock's stillness makes you question reality. Is it really just a rock, or is it something more?",
    "You feel a sudden chill as the rock’s gaze pierces through you, cutting through your defenses.",
    "The rock’s expression darkens for a moment. It knows something... something you wish it didn’t.",
    "The rock subtly shifts, almost as if it's evaluating your every action... and finding them wanting.",
    "The rock’s gaze lingers, as if it’s trying to find your breaking point.",
    "A faint vibration hums from the rock. It’s as if it’s testing you, waiting for you to break.",
    "The rock’s silence becomes oppressive, like it’s waiting for something... something inevitable.",
    "The rock’s presence grows heavier with each passing second. You can’t escape its watchful eye.",
    "The rock seems to be considering something dark. Something you’re not ready for.",
    "The rock shifts, and for a moment, you swear you saw something flicker in its expression. Malice.",
    "The rock makes no sound, but you can feel its presence, its awareness. It’s watching.",
    "The rock’s silence feels suffocating, like it’s waiting for you to make the wrong choice.",
    "The rock trembles for a moment, and you wonder if it’s sensing your every fear.",
    "A low, ominous hum fills the air as the rock shifts, its presence more unnerving than ever.",
    "The rock seems to know exactly what you’re going to do before you do it. And it’s waiting.",
    "The rock’s gaze locks with yours, and for a brief moment, you feel like it’s reading your soul.",
    "The rock vibrates gently, but its effect on you is anything but gentle. It’s unsettling.",
    "A subtle shift in the rock’s posture makes you realize it’s never truly still. It’s watching.",
    "The rock’s gaze burns into you, and you feel as though it knows every dark corner of your mind.",
    "The rock tilts slightly, as if it’s contemplating a judgment, a punishment.",
    "The rock’s surface seems to ripple, its very stillness deceiving. It’s alive in ways you can't comprehend.",
    "A deep rumble fills the air, and you realize the rock isn’t just a rock. It’s something far more dangerous.",
    "The rock vibrates again, and this time, you feel it deep in your bones. It’s angry. It’s aware.",
    "The rock’s expression shifts, but only for a moment. You wonder what it’s trying to convey.",
    "You feel a cold wind sweep through the air. The rock feels more alive, more dangerous than ever.",
    "The rock’s gaze is piercing, and for a moment, you feel utterly exposed.",
    "The rock seems to sigh, but it’s not an ordinary sigh. It’s a sound full of disdain.",
    "The rock tilts its head, as if amused by your presence. But there’s something dark behind that amusement.",
    "The rock shifts, just a little, and you feel the weight of its awareness bearing down on you.",
    "The rock moves again, almost imperceptibly. But it’s enough to make you feel like it’s waiting for you to fail.",
    "The rock doesn’t blink. It doesn’t move. But it’s watching. Always watching.",
    "The rock’s stillness is unnerving, as though it’s gathering its strength for something... terrible.",
    "The rock seems to sense your unease, and it takes pleasure in it.",
    "The rock’s expression flickers, and for a moment, you think you saw something cruel in its gaze.",
    "The rock shifts ever so slightly. It’s as though it’s calculating your every move.",
]

// ---------- TYPING EFFECT ----------
function typeMessage(text) {
    message.textContent = "";
    let i = 0;
    function type() {
        if (i < text.length) {
            message.textContent += text[i];
            i++;
            setTimeout(type, 25); // typing speed
        }
    }
    type();
}

// ---------- CLICK interaction ----------
container.addEventListener("click", () => {
    // Add the wiggle effect
    container.classList.add("wiggle");
    setTimeout(() => container.classList.remove("wiggle"), 150);

    // Play a sound when clicked
    soundClick.currentTime = 0;
    soundClick.play();

    // Display random message
    const m = messages[Math.floor(Math.random() * messages.length)];
    typeMessage(m);

    // Play stone movement sound on interaction
    soundMove.currentTime = 0;
    soundMove.play();
});

// ---------- BLINKING ----------
function blinkRock() {
    faceEl.textContent = closedEyes;
    soundBlink.currentTime = 0;
    soundBlink.play();
    setTimeout(() => {
        faceEl.textContent = neutral;
    }, 600);
}

// Schedule blinking function
function scheduleBlink() {
    const delay = Math.random() * 4000 + 2000; // 2–6 seconds
    setTimeout(() => {
        blinkRock();
        scheduleBlink();
    }, delay);
}
scheduleBlink();

// ---------- LOOKING LEFT / RIGHT ----------
function lookRock(direction) {
    if (direction === "left") {
        faceEl.style.transform = "translate(-50%, -50%) translateX(-8px)";
    } else if (direction === "right") {
        faceEl.style.transform = "translate(-50%, -50%) translateX(8px)";
    }
    soundLook.currentTime = 0;
    soundLook.play();
    setTimeout(() => {
        faceEl.style.transform = "translate(-50%, -50%)";
        faceEl.textContent = neutral;
    }, 900);
}

function scheduleLook() {
    const delay = Math.random() * 6000 + 4000; // 4–10 sec
    setTimeout(() => {
        const direction = Math.random() < 0.5 ? "left" : "right";
        lookRock(direction);
        scheduleLook();
    }, delay);
}
scheduleLook();
// ---------- LOOKING UP ----------
function lookUpRock() {
    faceEl.style.transform = "translate(-50%, -50%) translateY(-8px)";
    soundLook.currentTime = 0;
    soundLook.play();
    setTimeout(() => {
        faceEl.style.transform = "translate(-50%, -50%)";
        faceEl.textContent = neutral;
    }, 900);
}

function scheduleLookUp() {
    const delay = Math.random() * 8000 + 5000; // 5–13 sec
    setTimeout(() => {
        lookUpRock();
        scheduleLookUp();
    }, delay);
}
scheduleLookUp();

// ---------- MOUTH MOVEMENT ----------
function wiggleMouth() {
    const up = Math.random() < 0.5;
    if (up) {
        faceEl.style.transform = "translate(-50%, -50%) translateY(-5px)";
    } else {
        faceEl.style.transform = "translate(-50%, -50%) translateY(5px)";
    }
    setTimeout(() => {
        faceEl.style.transform = "translate(-50%, -50%)";
        faceEl.textContent = neutral;
    }, 900);
}

function scheduleMouth() {
    const delay = Math.random() * 5000 + 3000; // 3–8 sec
    setTimeout(() => {
        wiggleMouth();
        scheduleMouth();
    }, delay);
}
scheduleMouth();

// ---------- VIBRATION EFFECT ----------
function applyVibration() {
    container.classList.add("vibrate");
    // Remove vibration after 1 second (or adjust the duration to your liking)
    setTimeout(() => {
        container.classList.remove("vibrate");
    }, 1000);
}

// Apply the vibration effect after every 10 seconds (just an example)
setInterval(applyVibration, 10000);

