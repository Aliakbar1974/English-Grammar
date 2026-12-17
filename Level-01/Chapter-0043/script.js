
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 43
// Topic: Degrees of Comparison
// 20 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122131304535435742&set=a.122102731923435742";

// ============================================================
// SOUND ENGINE
// ============================================================

const sounds = {
    start: new Audio("Sounds/Start.wav"),
    correct: new Audio("Sounds/Correct.wav"),
    wrong: new Audio("Sounds/Wrong.wav"),
    tryAgain: new Audio("Sounds/TryAgain.wav"),
    success: new Audio("Sounds/Success.wav"),
    victory: new Audio("Sounds/Victory.wav"),
    complete: new Audio("Sounds/Complete.wav")
};

function playSound(soundName) {
    const sound = sounds[soundName];
    if (!sound) return;

    sound.currentTime = 0;

    sound.play().catch(error => {
        console.log("Sound could not play:", error);
    });
}

// ============================================================
// QUIZ DATA
// answer: 0 = A, 1 = B, 2 = C, 3 = D
// ============================================================


const quizData = [
  {
    id: "VER021",
    question: "What is a main verb?",
    options: [
      "A word that describes a noun",
      "A word that joins two sentences",
      "A verb that expresses the main action or state",
      "A word that comes before a noun"
    ],
    answer: 2,
    explanation: "Main Verb হলো বাক্যের প্রধান ক্রিয়া, যা বাক্যের মূল কাজ, ঘটনা বা অবস্থা প্রকাশ করে।",
    example: "In 'Birds fly', 'fly' is the main verb because it expresses the action."
  },
  {
    id: "VER022",
    question: "In “She sings beautifully,” the main verb is—",
    options: [
      "sings",
      "beautifully",
      "She",
      "None of these"
    ],
    answer: 0,
    explanation: "'sings' হলো বাক্যের Main Verb। এটি She কী করে তা প্রকাশ করে। 'beautifully' শব্দটি গান গাওয়ার ধরন বোঝায়।",
    example: "She sings beautifully. — এখানে 'sings' হলো main verb."
  },
  {
    id: "VER023",
    question: "In “They play cricket,” the main verb is—",
    options: [
      "cricket",
      "They",
      "play",
      "None of these"
    ],
    answer: 2,
    explanation: "এখানে 'play' প্রধান ক্রিয়া, কারণ এটি তারা কী কাজ করে তা প্রকাশ করে।",
    example: "They play cricket. — এখানে 'play' হলো main verb."
  },
  {
    id: "VER024",
    question: "Which sentence contains a main verb?",
    options: [
      "The red car",
      "He runs fast.",
      "A beautiful garden",
      "The tall boy"
    ],
    answer: 1,
    explanation: "'He runs fast' একটি সম্পূর্ণ বাক্য। এখানে 'runs' হলো Main Verb, যা He-এর কাজ প্রকাশ করে। অন্য বিকল্পগুলো সম্পূর্ণ বাক্য নয় এবং সেগুলোতে কোনো Main Verb নেই।",
    example: "He runs fast. — 'runs' বাক্যের প্রধান ক্রিয়া."
  },
  {
    id: "VER025",
    question: "In “Rahim reads books,” “reads” is the—",
    options: [
      "Subject",
      "Object",
      "Main verb",
      "Adjective"
    ],
    answer: 2,
    explanation: "'reads' হলো Main Verb, কারণ এটি রহিমের কাজ বা কার্যক্রম প্রকাশ করে।",
    example: "Rahim reads books. — 'reads' হলো main verb."
  },
  {
    id: "VER026",
    question: "Identify the main verb: “The children opened the door.”",
    options: [
      "children",
      "door",
      "the",
      "opened"
    ],
    answer: 3,
    explanation: "'opened' হলো প্রধান ক্রিয়া। এটি শিশুদের দরজা খোলার কাজটি প্রকাশ করে।",
    example: "The children opened the door. — 'opened' হলো main verb."
  },
  {
    id: "VER027",
    question: "Which is the main verb in “She writes every day”?",
    options: [
      "writes",
      "every",
      "She",
      "day"
    ],
    answer: 0,
    explanation: "'writes' হলো বাক্যের প্রধান ক্রিয়া। এটি She-এর প্রতিদিন লেখার কাজ প্রকাশ করে।",
    example: "She writes every day. — 'writes' হলো main verb."
  },
  {
    id: "VER028",
    question: "In “Birds build nests,” the main verb is—",
    options: [
      "nests",
      "build",
      "Birds",
      "None of these"
    ],
    answer: 1,
    explanation: "'build' হলো প্রধান ক্রিয়া। এটি পাখিরা কী কাজ করে তা প্রকাশ করে।",
    example: "Birds build nests. — 'build' হলো main verb."
  },
  {
    id: "VER029",
    question: "Which sentence uses “eat” as its main verb?",
    options: [
      "Eating rice",
      "An eating habit",
      "Eatable food",
      "They eat rice."
    ],
    answer: 3,
    explanation: "'They eat rice' বাক্যে 'eat' একটি finite verb হিসেবে ব্যবহৃত হয়েছে এবং এটিই বাক্যের Main Verb।",
    example: "They eat rice every day. — 'eat' হলো main verb."
  },
  {
    id: "VER030",
    question: "In “The teacher explains the lesson,” the main verb is—",
    options: [
      "teacher",
      "lesson",
      "explains",
      "the"
    ],
    answer: 2,
    explanation: "'explains' হলো বাক্যের প্রধান ক্রিয়া। এটি শিক্ষক কী করছেন তা প্রকাশ করে।",
    example: "The teacher explains the lesson. — 'explains' হলো main verb."
  },
  {
    id: "VER031",
    question: "Which word is the main verb in “He opened the window”?",
    options: [
      "opened",
      "He",
      "window",
      "the"
    ],
    answer: 0,
    explanation: "'opened' হলো প্রধান ক্রিয়া। এটি জানালা খোলার কাজটি প্রকাশ করে।",
    example: "He opened the window. — 'opened' হলো main verb."
  },
  {
    id: "VER032",
    question: "In “We visited Dhaka,” the main verb is—",
    options: [
      "Dhaka",
      "visited",
      "We",
      "None of these"
    ],
    answer: 1,
    explanation: "'visited' হলো বাক্যের প্রধান ক্রিয়া। এটি ঢাকায় ভ্রমণ করার কাজটি প্রকাশ করে।",
    example: "We visited Dhaka last year. — 'visited' হলো main verb."
  },
  {
    id: "VER033",
    question: "Which is the main verb in “She cooked dinner”?",
    options: [
      "dinner",
      "She",
      "cooked",
      "the"
    ],
    answer: 2,
    explanation: "'cooked' হলো প্রধান ক্রিয়া। এটি She-এর রান্না করার কাজটি প্রকাশ করে।",
    example: "She cooked dinner yesterday. — 'cooked' হলো main verb."
  },
  {
    id: "VER034",
    question: "In “The boy kicked the ball,” the main verb is—",
    options: [
      "boy",
      "ball",
      "the",
      "kicked"
    ],
    answer: 3,
    explanation: "'kicked' হলো বাক্যের প্রধান ক্রিয়া। এটি বলকে লাথি মারার কাজটি প্রকাশ করে।",
    example: "The boy kicked the ball. — 'kicked' হলো main verb."
  },
  {
    id: "VER035",
    question: "Which sentence uses “helped” as its main verb?",
    options: [
      "He helped me.",
      "A helpful boy",
      "A helping hand",
      "His helpfulness"
    ],
    answer: 0,
    explanation: "'He helped me' বাক্যে 'helped' প্রধান ক্রিয়া হিসেবে ব্যবহৃত হয়েছে। অন্য বিকল্পগুলোতে 'helpful' বিশেষণ, 'helping' participle হিসেবে এবং 'helpfulness' বিশেষ্য হিসেবে ব্যবহৃত হয়েছে।",
    example: "He helped me with my homework. — 'helped' হলো main verb."
  },
  {
    id: "VER036",
    question: "In “They watched a movie,” the main verb is—",
    options: [
      "movie",
      "watched",
      "They",
      "a"
    ],
    answer: 1,
    explanation: "'watched' হলো প্রধান ক্রিয়া। এটি তাদের সিনেমা দেখার কাজটি প্রকাশ করে।",
    example: "They watched a movie last night. — 'watched' হলো main verb."
  },
  {
    id: "VER037",
    question: "Which is the main verb in “I finished my homework”?",
    options: [
      "homework",
      "I",
      "finished",
      "my"
    ],
    answer: 2,
    explanation: "'finished' হলো বাক্যের প্রধান ক্রিয়া। এটি কাজ শেষ করার বিষয়টি প্রকাশ করে।",
    example: "I finished my homework yesterday. — 'finished' হলো main verb."
  },
  {
    id: "VER038",
    question: "In “The cat caught a mouse,” the main verb is—",
    options: [
      "cat",
      "mouse",
      "a",
      "caught"
    ],
    answer: 3,
    explanation: "'caught' হলো প্রধান ক্রিয়া। এটি ইঁদুর ধরার কাজটি প্রকাশ করে। 'Caught' হলো 'catch' verb-এর past form।",
    example: "The cat caught a mouse. — 'caught' হলো main verb."
  },
  {
    id: "VER039",
    question: "Which word is the main verb in “We enjoyed the trip”?",
    options: [
      "enjoyed",
      "We",
      "trip",
      "the"
    ],
    answer: 0,
    explanation: "'enjoyed' হলো বাক্যের প্রধান ক্রিয়া। এটি ভ্রমণ উপভোগ করার বিষয়টি প্রকাশ করে।",
    example: "We enjoyed the trip very much. — 'enjoyed' হলো main verb."
  },
  {
    id: "VER040",
    question: "In “She bought a new dress,” the main verb is—",
    options: [
      "new",
      "bought",
      "dress",
      "She"
    ],
    answer: 1,
    explanation: "'bought' হলো বাক্যের প্রধান ক্রিয়া। এটি পোশাক কেনার কাজটি প্রকাশ করে। 'Bought' হলো 'buy' verb-এর past form।",
    example: "She bought a new dress yesterday. — 'bought' হলো main verb."
  }
];



// ============================================================
// GLOBAL VARIABLES
// ============================================================

let currentQuestion = 0;
let score = 0;
let selectedMode = "";
let timer = null;
let timeLeft = 15;
let answered = false;

// ============================================================
// DOM ELEMENTS
// ============================================================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const totalQuestions = document.getElementById("total-questions");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const correctMessage = document.getElementById("correct-message");
const wrongMessage = document.getElementById("wrong-message");
const exampleText = document.getElementById("example-text");
const scoreElement = document.getElementById("score");
const percentageElement = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");
const statusElement = document.getElementById("status");

// ============================================================
// INITIAL SETUP
// ============================================================

if (totalQuestions) {
    totalQuestions.textContent = quizData.length;
}

if (quizScreen) quizScreen.style.display = "none";
if (resultScreen) resultScreen.style.display = "none";
if (feedbackElement) feedbackElement.style.display = "none";

// ============================================================
// START QUIZ
// ============================================================

function startQuiz(mode) {
    if (mode !== "learning" && mode !== "exam") {
        console.error("Invalid quiz mode:", mode);
        return;
    }

    selectedMode = mode;
    currentQuestion = 0;
    score = 0;
    answered = false;

    clearInterval(timer);

    if (startScreen) startScreen.style.display = "none";
    if (resultScreen) resultScreen.style.display = "none";
    if (quizScreen) quizScreen.style.display = "block";
    if (statusElement) statusElement.textContent = "";

    playSound("start");
    showQuestion();
}

// ============================================================
// SHOW QUESTION
// ============================================================

function showQuestion() {
    clearInterval(timer);
    answered = false;

    const q = quizData[currentQuestion];

    if (!q) {
        showResult();
        return;
    }

    if (questionNumber) {
        questionNumber.textContent = currentQuestion + 1;
    }

    if (totalQuestions) {
        totalQuestions.textContent = quizData.length;
    }

    if (progressBar) {
        progressBar.style.width =
            ((currentQuestion + 1) / quizData.length) * 100 + "%";
    }

    if (questionElement) {
        questionElement.textContent = q.question;
    }

    if (optionsElement) {
        optionsElement.replaceChildren();
    }

    if (feedbackElement) {
        feedbackElement.style.display = "none";
    }

    if (correctMessage) correctMessage.textContent = "";
    if (wrongMessage) wrongMessage.textContent = "";

    if (exampleText) {
        exampleText.replaceChildren();
    }

    const oldNextButton = document.getElementById("next-question-btn");
    if (oldNextButton) oldNextButton.remove();

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option-btn";
        button.type = "button";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const optionText = document.createElement("span");
        optionText.className = "option-text";
        optionText.textContent = option;

        button.appendChild(letter);
        button.appendChild(optionText);

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        if (optionsElement) {
            optionsElement.appendChild(button);
        }
    });

    if (selectedMode === "exam") {
        timeLeft = 15;
        updateTimer();

        timer = setInterval(() => {
            timeLeft--;
            updateTimer();

            if (timeLeft <= 0) {
                clearInterval(timer);
                timeUp();
            }
        }, 1000);
    } else if (timerElement) {
        timerElement.textContent = "∞";
        timerElement.classList.remove("timer-danger");
    }
}

// ============================================================
// SHOW EXPLANATION AND EXAMPLE
// ============================================================

function showFeedbackContent(q) {
    if (!exampleText) return;

    exampleText.replaceChildren();

    const explanationHeading = document.createElement("strong");
    explanationHeading.textContent = "Explanation: ";

    const explanationParagraph = document.createElement("p");
    explanationParagraph.appendChild(explanationHeading);
    explanationParagraph.appendChild(
        document.createTextNode(q.explanation || "Explanation not available.")
    );

    const exampleHeading = document.createElement("strong");
    exampleHeading.textContent = "Example: ";

    const exampleParagraph = document.createElement("p");
    exampleParagraph.appendChild(exampleHeading);
    exampleParagraph.appendChild(
        document.createTextNode(q.example || "Example not available.")
    );

    exampleText.appendChild(explanationParagraph);
    exampleText.appendChild(exampleParagraph);
}

// ============================================================
// UPDATE TIMER
// ============================================================

function updateTimer() {
    if (!timerElement) return;

    timerElement.textContent = timeLeft;

    if (timeLeft <= 5) {
        timerElement.classList.add("timer-danger");
    } else {
        timerElement.classList.remove("timer-danger");
    }
}

// ============================================================
// SELECT ANSWER
// ============================================================

function selectAnswer(selectedIndex, clickedButton) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const q = quizData[currentQuestion];

    const buttons = optionsElement
        ? optionsElement.querySelectorAll(".option-btn")
        : [];

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === q.answer) {
        score++;

        if (clickedButton) {
            clickedButton.classList.add("correct");
        }

        playSound("correct");

        if (correctMessage) {
            correctMessage.textContent = "✓ Correct Answer!";
        }

        if (wrongMessage) {
            wrongMessage.textContent = "";
        }

        if (selectedMode === "learning") {
            if (feedbackElement) {
                feedbackElement.style.display = "block";
            }

            showFeedbackContent(q);
        }
    } else {
        if (clickedButton) {
            clickedButton.classList.add("wrong");
        }

        if (buttons[q.answer]) {
            buttons[q.answer].classList.add("correct");
        }

        playSound("wrong");

        if (wrongMessage) {
            wrongMessage.textContent = "✗ Wrong Answer!";
        }

        if (correctMessage) {
            correctMessage.textContent =
                "Correct Answer: " + q.options[q.answer];
        }

        if (feedbackElement) {
            feedbackElement.style.display = "block";
        }

        showFeedbackContent(q);
    }

    showNextButton();
}

// ============================================================
// TIME UP
// ============================================================

function timeUp() {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const q = quizData[currentQuestion];

    const buttons = optionsElement
        ? optionsElement.querySelectorAll(".option-btn")
        : [];

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (buttons[q.answer]) {
        buttons[q.answer].classList.add("correct");
    }

    playSound("tryAgain");

    if (wrongMessage) {
        wrongMessage.textContent = "⏰ Time's Up!";
    }

    if (correctMessage) {
        correctMessage.textContent =
            "Correct Answer: " + q.options[q.answer];
    }

    if (feedbackElement) {
        feedbackElement.style.display = "block";
    }

    showFeedbackContent(q);
    showNextButton();
}

// ============================================================
// NEXT BUTTON
// ============================================================

function showNextButton() {
    const oldButton = document.getElementById("next-question-btn");
    if (oldButton) oldButton.remove();

    const nextButton = document.createElement("button");
    nextButton.id = "next-question-btn";
    nextButton.className = "next-btn";
    nextButton.type = "button";

    if (currentQuestion < quizData.length - 1) {
        nextButton.textContent = "Next Question →";
        nextButton.addEventListener("click", nextQuestion);
    } else {
        nextButton.textContent = "Show Result 🎉";
        nextButton.addEventListener("click", showResult);
    }

    const quizContainer = quizScreen
        ? quizScreen.querySelector(".quiz-container")
        : null;

    if (quizContainer) {
        quizContainer.appendChild(nextButton);
    } else if (quizScreen) {
        quizScreen.appendChild(nextButton);
    }
}

// ============================================================
// NEXT QUESTION
// ============================================================

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// ============================================================
// SHOW RESULT
// ============================================================

function showResult() {
    clearInterval(timer);

    if (quizScreen) quizScreen.style.display = "none";
    if (resultScreen) resultScreen.style.display = "block";

    const nextButton = document.getElementById("next-question-btn");
    if (nextButton) nextButton.remove();

    const percentage = Math.round((score / quizData.length) * 100);

    if (scoreElement) {
        scoreElement.textContent = `${score} / ${quizData.length}`;
    }

    if (percentageElement) {
        percentageElement.textContent = `${percentage}%`;
    }

    if (resultMessage) {
        if (percentage >= 90) {
            resultMessage.textContent =
                "🏆 Excellent! Outstanding performance!";
            playSound("victory");
        } else if (percentage >= 75) {
            resultMessage.textContent =
                "🌟 Very Good! Keep improving your Grammar.";
            playSound("success");
        } else if (percentage >= 50) {
            resultMessage.textContent =
                "👍 Good Try! Keep practicing regularly.";
            playSound("complete");
        } else {
            resultMessage.textContent =
                "📚 Keep Learning! Try Again and improve your score.";
            playSound("tryAgain");
        }
    }

    let socialBox = document.getElementById("social-message");

    if (!socialBox && resultScreen) {
        const resultCard = resultScreen.querySelector(".result-card");

        if (resultCard) {
            socialBox = document.createElement("div");
            socialBox.id = "social-message";
            socialBox.className = "social-message";
            resultCard.appendChild(socialBox);
        }
    }

    if (socialBox) {
        socialBox.textContent =
            "❤️ Did you enjoy the quiz? Like our Facebook post, " +
            "comment your score, share the quiz with your friends, " +
            "and follow our page for more English Grammar quizzes.";

        socialBox.style.display = "block";
    }

    setupFacebookButton();
}

// ============================================================
// RETURN TO FACEBOOK
// ============================================================

function returnToFacebook() {
    if (!FACEBOOK_POST_URL) {
        alert("Facebook post link is not available.");
        return;
    }

    window.location.assign(FACEBOOK_POST_URL);
}

function setupFacebookButton() {
    const facebookButton = document.getElementById("facebook-btn");
    if (!facebookButton) return;

    facebookButton.onclick = function () {
        returnToFacebook();
    };
}

// ============================================================
// RELOAD QUIZ
// ============================================================

function reloadQuiz() {
    clearInterval(timer);

    currentQuestion = 0;
    score = 0;
    answered = false;
    selectedMode = "";

    if (resultScreen) resultScreen.style.display = "none";
    if (quizScreen) quizScreen.style.display = "none";
    if (startScreen) startScreen.style.display = "block";

    if (statusElement) statusElement.textContent = "";

    if (timerElement) {
        timerElement.textContent = "15";
        timerElement.classList.remove("timer-danger");
    }

    if (progressBar) {
        progressBar.style.width = "0%";
    }

    if (questionNumber) {
        questionNumber.textContent = "1";
    }

    if (totalQuestions) {
        totalQuestions.textContent = quizData.length;
    }

    if (optionsElement) {
        optionsElement.replaceChildren();
    }

    if (feedbackElement) {
        feedbackElement.style.display = "none";
    }

    if (correctMessage) correctMessage.textContent = "";
    if (wrongMessage) wrongMessage.textContent = "";

    if (exampleText) {
        exampleText.replaceChildren();
    }

    const nextButton = document.getElementById("next-question-btn");
    if (nextButton) nextButton.remove();

    const socialBox = document.getElementById("social-message");
    if (socialBox) socialBox.style.display = "none";

    playSound("start");
}

// ============================================================
// INITIALIZE FACEBOOK BUTTON
// ============================================================

setupFacebookButton();

// ============================================================
// QUIZ DATA VALIDATION + ANSWER DISTRIBUTION
// ============================================================

(function checkQuizData() {
    const distribution = [0, 0, 0, 0];
    const seenIds = new Set();
    const errors = [];

    quizData.forEach((q, index) => {
        const label = `Question ${index + 1} (ID: ${q.id})`;

        if (seenIds.has(q.id)) {
            errors.push(`${label}: Duplicate question ID.`);
        }
        seenIds.add(q.id);

        if (typeof q.question !== "string" || !q.question.trim()) {
            errors.push(`${label}: Missing question text.`);
        }

        if (!Array.isArray(q.options) || q.options.length !== 4) {
            errors.push(`${label}: Exactly four options are required.`);
        } else if (q.options.some(option =>
            typeof option !== "string" || !option.trim()
        )) {
            errors.push(`${label}: One or more options are empty.`);
        }

        if (
            !Number.isInteger(q.answer) ||
            q.answer < 0 ||
            q.answer > 3 ||
            !Array.isArray(q.options) ||
            !q.options[q.answer]
        ) {
            errors.push(`${label}: Invalid answer index.`);
        } else {
            distribution[q.answer]++;
        }

        if (typeof q.explanation !== "string" || !q.explanation.trim()) {
            errors.push(`${label}: Missing explanation.`);
        }

        if (typeof q.example !== "string" || !q.example.trim()) {
            errors.push(`${label}: Missing example.`);
        }
    });

    console.log(
        "Answer Distribution:",
        `A=${distribution[0]},`,
        `B=${distribution[1]},`,
        `C=${distribution[2]},`,
        `D=${distribution[3]}`
    );

    if (quizData.length !== 20) {
        errors.push(`Expected 20 questions, found ${quizData.length}.`);
    }

    if (errors.length > 0) {
        console.error("Quiz data validation errors:", errors);
    } else {
        console.log("Quiz data validation passed.");
    }
})();
