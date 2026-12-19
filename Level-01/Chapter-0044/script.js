
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 44
// Topic: Degrees of Comparison
// 20 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122131591767435742&set=a.122102731923435742";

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
    id: "VER041",
    question: "A helping verb is also called an—",
    options: [
      "Auxiliary verb",
      "Adjective",
      "Noun",
      "Article"
    ],
    answer: 0,
    explanation: "Helping Verb-কে Auxiliary Verb-ও বলা হয়। এটি Main Verb-কে সাহায্য করে tense, voice, mood বা প্রশ্ন গঠনে ভূমিকা রাখে।",
    example: "She is reading a book. — এখানে 'is' হলো helping verb বা auxiliary verb."
  },
  {
    id: "VER042",
    question: "Which is an auxiliary verb?",
    options: [
      "Beautiful",
      "Quickly",
      "Is",
      "Book"
    ],
    answer: 2,
    explanation: "'Is' একটি Auxiliary Verb। এটি Continuous Tense-এ Main Verb-এর সঙ্গে ব্যবহৃত হয়।",
    example: "He is playing football. — এখানে 'is' হলো auxiliary verb."
  },
  {
    id: "VER043",
    question: "Which is a helping verb?",
    options: [
      "Run",
      "Happy",
      "School",
      "Am"
    ],
    answer: 3,
    explanation: "'Am' একটি Helping Verb। এটি Present Continuous Tense-এ Main Verb-এর সঙ্গে ব্যবহৃত হয়।",
    example: "I am writing a letter. — এখানে 'am' হলো helping verb."
  },
  {
    id: "VER044",
    question: "Which group contains auxiliary verbs?",
    options: [
      "Run, jump, walk",
      "Is, am, are",
      "Good, bad, tall",
      "Book, pen, table"
    ],
    answer: 1,
    explanation: "'Is, am, are' হলো be verb-এর রূপ এবং এগুলো Auxiliary Verb হিসেবে ব্যবহৃত হতে পারে।",
    example: "She is singing. They are playing. I am reading."
  },
  {
    id: "VER045",
    question: "In “He is reading,” the helping verb is—",
    options: [
      "He",
      "reading",
      "None of these",
      "is"
    ],
    answer: 3,
    explanation: "এখানে 'is' হলো Helping Verb। এটি 'reading' Main Verb-কে সাহায্য করে Present Continuous Tense গঠন করেছে।",
    example: "He is reading a book. — 'is' হলো helping verb."
  },
  {
    id: "VER046",
    question: "In “They are playing,” the auxiliary verb is—",
    options: [
      "They",
      "are",
      "playing",
      "None of these"
    ],
    answer: 1,
    explanation: "'Are' হলো Auxiliary Verb। এটি 'playing' Main Verb-এর সঙ্গে ব্যবহৃত হয়ে Present Continuous Tense প্রকাশ করে।",
    example: "They are playing cricket. — 'are' হলো auxiliary verb."
  },
  {
    id: "VER047",
    question: "In “I am writing a letter,” the helping verb is—",
    options: [
      "I",
      "writing",
      "letter",
      "am"
    ],
    answer: 3,
    explanation: "'Am' হলো Helping Verb। এটি 'writing' Main Verb-কে সাহায্য করে Present Continuous Tense গঠন করেছে।",
    example: "I am writing a letter. — 'am' হলো helping verb."
  },
  {
    id: "VER048",
    question: "Which sentence contains a helping verb?",
    options: [
      "She sings.",
      "She sang.",
      "She is singing.",
      "She sings well."
    ],
    answer: 2,
    explanation: "'She is singing' বাক্যে 'is' হলো Helping Verb এবং 'singing' হলো Main Verb। অন্য বাক্যগুলোতে আলাদা Helping Verb ব্যবহৃত হয়নি।",
    example: "She is singing a song. — 'is' হলো helping verb."
  },
  {
    id: "VER049",
    question: "Which is an auxiliary verb?",
    options: [
      "Beautiful",
      "Have",
      "Quickly",
      "Clever"
    ],
    answer: 1,
    explanation: "'Have' একটি Auxiliary Verb হিসেবে ব্যবহৃত হয়। এটি Perfect Tense গঠনে Main Verb-এর past participle-এর সঙ্গে বসে।",
    example: "They have finished the work. — এখানে 'have' হলো auxiliary verb."
  },
  {
    id: "VER050",
    question: "In “We have finished the work,” the auxiliary verb is—",
    options: [
      "We",
      "finished",
      "work",
      "have"
    ],
    answer: 3,
    explanation: "'Have' হলো Auxiliary Verb। এটি 'finished' Main Verb-এর past participle-এর সঙ্গে ব্যবহৃত হয়ে Present Perfect Tense গঠন করেছে।",
    example: "We have finished the work. — 'have' হলো auxiliary verb."
  },
  {
    id: "VER051",
    question: "Which is a helping verb?",
    options: [
      "House",
      "Happy",
      "Has",
      "Slowly"
    ],
    answer: 2,
    explanation: "'Has' একটি Helping Verb হিসেবে ব্যবহৃত হয়। এটি Third Person Singular Subject-এর সঙ্গে Perfect Tense গঠনে ব্যবহৃত হয়।",
    example: "She has completed her homework. — 'has' হলো helping verb."
  },
  {
    id: "VER052",
    question: "In “She has eaten lunch,” “has” is a—",
    options: [
      "Main verb",
      "Helping verb",
      "Noun",
      "Adjective"
    ],
    answer: 1,
    explanation: "এখানে 'has' হলো Helping Verb। এটি 'eaten' Main Verb-এর past participle-এর সঙ্গে ব্যবহৃত হয়ে Present Perfect Tense গঠন করেছে।",
    example: "She has eaten lunch. — 'has' হলো helping verb."
  },
  {
    id: "VER053",
    question: "Which sentence contains “had” as a helping verb?",
    options: [
      "He had a car.",
      "He had lunch.",
      "He had money.",
      "He had finished the work."
    ],
    answer: 3,
    explanation: "'He had finished the work' বাক্যে 'had' হলো Helping Verb। এটি 'finished' Main Verb-এর past participle-এর সঙ্গে Past Perfect Tense গঠন করেছে।",
    example: "He had finished the work before I arrived. — 'had' হলো helping verb."
  },
  {
    id: "VER054",
    question: "Which is an auxiliary verb?",
    options: [
      "Dance",
      "Beautiful",
      "Do",
      "Student"
    ],
    answer: 2,
    explanation: "'Do' একটি Auxiliary Verb হিসেবে প্রশ্ন ও নেতিবাচক বাক্য গঠনে ব্যবহৃত হয়।",
    example: "Do you like tea? — এখানে 'do' হলো auxiliary verb."
  },
  {
    id: "VER055",
    question: "In “Do you know him?” “Do” is a—",
    options: [
      "Helping verb",
      "Main verb",
      "Noun",
      "Adjective"
    ],
    answer: 0,
    explanation: "এখানে 'Do' হলো Helping Verb। এটি 'know' Main Verb-এর সঙ্গে ব্যবহৃত হয়ে প্রশ্নবোধক বাক্য গঠন করেছে।",
    example: "Do you know him? — 'do' হলো helping verb."
  },
  {
    id: "VER056",
    question: "Which sentence uses “does” as an auxiliary verb?",
    options: [
      "He does his work.",
      "She does exercise.",
      "He does everything.",
      "Does he play cricket?"
    ],
    answer: 3,
    explanation: "'Does he play cricket?' বাক্যে 'does' হলো Auxiliary Verb। এটি প্রশ্ন গঠনে ব্যবহৃত হয়েছে এবং Main Verb 'play' মূল রূপে রয়েছে।",
    example: "Does he play cricket? — 'does' হলো auxiliary verb."
  },
  {
    id: "VER057",
    question: "Which sentence uses “did” as an auxiliary verb?",
    options: [
      "He did his homework.",
      "Did you see him?",
      "She did the work.",
      "They did everything."
    ],
    answer: 1,
    explanation: "'Did you see him?' বাক্যে 'did' হলো Auxiliary Verb। এটি অতীতকালের প্রশ্ন গঠনে ব্যবহৃত হয়েছে।",
    example: "Did you see him yesterday? — 'did' হলো auxiliary verb."
  },
  {
    id: "VER058",
    question: "Which group contains only common auxiliary verbs?",
    options: [
      "Run, eat, sleep",
      "Tall, short, big",
      "Be, have, do",
      "Book, pen, paper"
    ],
    answer: 2,
    explanation: "'Be, have, do' হলো English-এর তিনটি প্রধান Auxiliary Verb। এগুলোর বিভিন্ন রূপ Helping Verb হিসেবে ব্যবহৃত হয়।",
    example: "She is reading. They have arrived. Do you agree?"
  },
  {
    id: "VER059",
    question: "In “They were watching TV,” the auxiliary verb is—",
    options: [
      "They",
      "watching",
      "TV",
      "were"
    ],
    answer: 3,
    explanation: "'Were' হলো Auxiliary Verb। এটি 'watching' Main Verb-এর সঙ্গে ব্যবহৃত হয়ে Past Continuous Tense গঠন করেছে।",
    example: "They were watching TV. — 'were' হলো auxiliary verb."
  },
  {
    id: "VER060",
    question: "In “He will come tomorrow,” the helping/modal verb is—",
    options: [
      "He",
      "come",
      "will",
      "tomorrow"
    ],
    answer: 2,
    explanation: "'Will' হলো Modal Auxiliary Verb। এটি Main Verb 'come'-এর আগে বসে ভবিষ্যৎ সময়ের অর্থ প্রকাশ করছে।",
    example: "He will come tomorrow. — 'will' হলো modal auxiliary verb."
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
