
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 35
// Topic: Adjectives
// 20 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122128824267435742&set=a.122102731923435742";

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
    id: "ADJ081",
    question: "Which word can be used as a demonstrative adjective?",
    options: ["Beautiful", "Much", "This", "Five"],
    answer: 2,
    explanation: "“This” can be used as a demonstrative adjective when it comes before a singular noun to point out something nearby.",
    example: "This pen is mine. Here, “this” modifies the noun “pen.”"
  },
  {
    id: "ADJ082",
    question: "“This book is interesting.” Here “this” is a—",
    options: ["Adverb", "Demonstrative adjective", "Verb", "Noun"],
    answer: 1,
    explanation: "“This” is a demonstrative adjective because it points to the specific noun “book.”",
    example: "That house is beautiful. Here, “that” modifies the noun “house.”"
  },
  {
    id: "ADJ083",
    question: "Which word is used before a singular noun to point to something near?",
    options: ["These", "Those", "Many", "This"],
    answer: 3,
    explanation: "“This” is used before a singular noun to indicate something nearby.",
    example: "This chair is comfortable. The word “this” points to a nearby chair."
  },
  {
    id: "ADJ084",
    question: "Which word is used before plural nouns to indicate things near?",
    options: ["These", "This", "That", "Much"],
    answer: 0,
    explanation: "“These” is used before plural nouns to indicate things that are nearby.",
    example: "These flowers are fresh. The word “these” points to nearby flowers."
  },
  {
    id: "ADJ085",
    question: "Which word is used before a singular noun to indicate something far away?",
    options: ["This", "That", "These", "Those"],
    answer: 1,
    explanation: "“That” is used before a singular noun to point to something far away.",
    example: "That building is tall. The word “that” points to a distant building."
  },
  {
    id: "ADJ086",
    question: "Which word is used before plural nouns to indicate things far away?",
    options: ["This", "That", "These", "Those"],
    answer: 3,
    explanation: "“Those” is used before plural nouns to indicate things that are far away.",
    example: "Those birds are flying. The word “those” points to distant birds."
  },
  {
    id: "ADJ087",
    question: "“Those boys are playing.” “Those” modifies—",
    options: ["boys", "are", "playing", "Those"],
    answer: 0,
    explanation: "“Those” modifies the noun “boys” by pointing out which boys are playing.",
    example: "These students are attentive. Here, “these” modifies “students.”"
  },
  {
    id: "ADJ088",
    question: "“These flowers are beautiful.” “These” is a—",
    options: ["Noun", "Verb", "Demonstrative adjective", "Adverb"],
    answer: 2,
    explanation: "“These” is a demonstrative adjective because it points to the noun “flowers.”",
    example: "These books are useful. Here, “these” modifies “books.”"
  },
  {
    id: "ADJ089",
    question: "Which sentence uses “that” as a demonstrative adjective?",
    options: [
      "That is my book.",
      "I know that he came.",
      "He said that yesterday.",
      "That book is mine."
    ],
    answer: 3,
    explanation: "In “That book is mine,” the word “that” comes before and modifies the noun “book.”",
    example: "That car belongs to my uncle. Here, “that” modifies “car.”"
  },
  {
    id: "ADJ090",
    question: "Which sentence uses “these” correctly?",
    options: [
      "These book are new.",
      "These books are new.",
      "This books are new.",
      "Those book is new."
    ],
    answer: 1,
    explanation: "“These” is used with plural nouns. Therefore, “These books are new” is correct.",
    example: "These pens are expensive. The plural noun “pens” agrees with “these.”"
  },
  {
    id: "ADJ091",
    question: "“This pen is mine.” Here “this” modifies—",
    options: ["mine", "is", "pen", "This"],
    answer: 2,
    explanation: "“This” modifies the noun “pen” by pointing out a particular pen.",
    example: "This bag is heavy. Here, “this” modifies the noun “bag.”"
  },
  {
    id: "ADJ092",
    question: "Which demonstrative adjective refers to plural things nearby?",
    options: ["These", "This", "That", "Those"],
    answer: 0,
    explanation: "“These” refers to plural things that are near the speaker.",
    example: "These apples are fresh. The word “these” indicates nearby apples."
  },
  {
    id: "ADJ093",
    question: "Which demonstrative adjective refers to plural things far away?",
    options: ["This", "Those", "That", "These"],
    answer: 1,
    explanation: "“Those” refers to plural things that are far from the speaker.",
    example: "Those houses are very old. The word “those” points to distant houses."
  },
  {
    id: "ADJ094",
    question: "Which phrase is grammatically correct?",
    options: [
      "This books",
      "These book",
      "These books",
      "This books are"
    ],
    answer: 2,
    explanation: "“These” must be used with a plural noun. Therefore, “These books” is correct.",
    example: "These chairs are comfortable. “These” is used with the plural noun “chairs.”"
  },
  {
    id: "ADJ095",
    question: "Which phrase is grammatically correct?",
    options: [
      "That boy",
      "That boys",
      "Those boy",
      "Those boy is"
    ],
    answer: 0,
    explanation: "“That” is used with a singular noun. Therefore, “That boy” is correct.",
    example: "That girl is intelligent. The singular noun “girl” is used with “that.”"
  },
  {
    id: "ADJ096",
    question: "“Those mountains are high.” The demonstrative adjective is—",
    options: ["mountains", "high", "are", "Those"],
    answer: 3,
    explanation: "“Those” is the demonstrative adjective because it points to the noun “mountains.”",
    example: "These trees are tall. Here, “these” is the demonstrative adjective."
  },
  {
    id: "ADJ097",
    question: "Which demonstrative adjective is singular?",
    options: ["These", "Those", "Many", "This"],
    answer: 3,
    explanation: "“This” and “that” are singular demonstratives. Among the given options, “this” is correct.",
    example: "This apple is sweet. The word “this” is used with the singular noun “apple.”"
  },
  {
    id: "ADJ098",
    question: "Which demonstrative adjective is plural?",
    options: ["That", "This", "These", "A"],
    answer: 2,
    explanation: "“These” and “those” are plural demonstratives. Among the given options, “these” is correct.",
    example: "These students are hardworking. The word “these” is used with the plural noun “students.”"
  },
  {
    id: "ADJ099",
    question: "“That house is very old.” “That” indicates—",
    options: ["A plural noun", "A singular noun", "An uncountable noun", "A verb"],
    answer: 1,
    explanation: "“That” is a singular demonstrative adjective and is used here with the singular noun “house.”",
    example: "That tree is very tall. Here, “that” indicates a singular tree."
  },
  {
    id: "ADJ100",
    question: "Which pair contains words that can be used as demonstrative adjectives?",
    options: ["Much, many", "Good, better", "First, second", "This, that"],
    answer: 3,
    explanation: "“This” and “that” can be used as demonstrative adjectives when they come before nouns.",
    example: "This car is fast, but that car is faster. Both “this” and “that” modify nouns."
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
