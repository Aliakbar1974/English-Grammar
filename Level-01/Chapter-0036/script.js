
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 36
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
    id: "ADJ101",
    question: "Which is a possessive adjective?",
    options: ["Mine", "Me", "My", "I"],
    answer: 2,
    explanation: "“My” is a possessive adjective because it shows ownership and is used before a noun.",
    example: "My book is on the table. Here, “my” shows ownership of the book."
  },
  {
    id: "ADJ102",
    question: "“This is my book.” The word “my” shows—",
    options: ["Quality", "Possession", "Number", "Quantity"],
    answer: 1,
    explanation: "“My” indicates possession or ownership of the book.",
    example: "This is her bag. The word “her” shows possession."
  },
  {
    id: "ADJ103",
    question: "Which is a possessive adjective?",
    options: ["Your", "Yours", "You", "Yourself"],
    answer: 0,
    explanation: "“Your” is a possessive adjective because it is used before a noun to show ownership.",
    example: "Your answer is correct. Here, “your” modifies the noun “answer.”"
  },
  {
    id: "ADJ104",
    question: "Which sentence is grammatically correct?",
    options: [
      "This is mine book.",
      "This is me book.",
      "This is I book.",
      "This is my book."
    ],
    answer: 3,
    explanation: "“My” is used before a noun, while “mine” is used independently without a following noun.",
    example: "This is my pencil. The word “my” comes before the noun “pencil.”"
  },
  {
    id: "ADJ105",
    question: "Which possessive adjective is related to “he”?",
    options: ["Him", "He", "His", "Himself"],
    answer: 2,
    explanation: "“His” is the possessive adjective related to the pronoun “he.”",
    example: "His father is a teacher. Here, “his” shows possession."
  },
  {
    id: "ADJ106",
    question: "Which possessive adjective is related to “she”?",
    options: ["Her", "Hers", "She", "Herself"],
    answer: 0,
    explanation: "“Her” is the possessive adjective related to the pronoun “she.” It is used before a noun.",
    example: "Her dress is beautiful. Here, “her” modifies the noun “dress.”"
  },
  {
    id: "ADJ107",
    question: "Which possessive adjective is related to “we”?",
    options: ["Us", "Ours", "Ourselves", "Our"],
    answer: 3,
    explanation: "“Our” is the possessive adjective related to the pronoun “we.”",
    example: "Our classroom is clean. Here, “our” shows possession."
  },
  {
    id: "ADJ108",
    question: "Which possessive adjective is related to “they”?",
    options: ["Them", "Their", "Theirs", "Themselves"],
    answer: 1,
    explanation: "“Their” is the possessive adjective related to the pronoun “they.”",
    example: "Their garden is beautiful. Here, “their” modifies the noun “garden.”"
  },
  {
    id: "ADJ109",
    question: "Which possessive adjective is related to “it”?",
    options: ["Itself", "It", "It's", "Its"],
    answer: 3,
    explanation: "“Its” is the possessive adjective related to “it.” It shows ownership. “It's” is the contraction of “it is” or “it has.”",
    example: "The cat is drinking its milk. Here, “its” shows possession."
  },
  {
    id: "ADJ110",
    question: "Which sentence is grammatically correct?",
    options: [
      "The dog wagged it's tail.",
      "The dog wagged it tail.",
      "The dog wagged its tail.",
      "The dog wagged itself tail."
    ],
    answer: 2,
    explanation: "“Its” is the possessive form used before a noun. “It's” means “it is” or “it has.”",
    example: "The bird spread its wings. Here, “its” shows possession."
  },
  {
    id: "ADJ111",
    question: "“Our school is large.” The word “our” indicates—",
    options: ["Possession", "Number", "Quality", "Quantity"],
    answer: 0,
    explanation: "“Our” indicates possession because it shows that the school belongs to or is associated with us.",
    example: "Our house is near the park. The word “our” shows possession."
  },
  {
    id: "ADJ112",
    question: "Which word should fill the blank? “___ father is a doctor.”",
    options: ["Me", "Mine", "My", "I"],
    answer: 2,
    explanation: "“My” is correct because a possessive adjective is needed before the noun “father.”",
    example: "My mother is a nurse. Here, “my” comes before the noun “mother.”"
  },
  {
    id: "ADJ113",
    question: "“Their house is beautiful.” The possessive adjective is—",
    options: ["house", "beautiful", "is", "their"],
    answer: 3,
    explanation: "“Their” is the possessive adjective because it shows ownership of the house.",
    example: "Their garden is green. Here, “their” modifies the noun “garden.”"
  },
  {
    id: "ADJ114",
    question: "Which sentence is grammatically correct?",
    options: [
      "Her name is Rina.",
      "Hers name is Rina.",
      "She name is Rina.",
      "Herself name is Rina."
    ],
    answer: 0,
    explanation: "“Her” is a possessive adjective and is correctly used before the noun “name.”",
    example: "Her brother is a student. The word “her” modifies “brother.”"
  },
  {
    id: "ADJ115",
    question: "“His car is new.” The word “his” modifies—",
    options: ["new", "car", "is", "His"],
    answer: 1,
    explanation: "“His” modifies the noun “car” by showing ownership.",
    example: "His phone is expensive. Here, “his” modifies the noun “phone.”"
  },
  {
    id: "ADJ116",
    question: "Which is NOT a possessive adjective?",
    options: ["My", "Our", "Their", "Mine"],
    answer: 3,
    explanation: "“Mine” is a possessive pronoun, not a possessive adjective. It can stand alone without a noun.",
    example: "This book is mine. Here, “mine” stands alone as a possessive pronoun."
  },
  {
    id: "ADJ117",
    question: "Which word should fill the blank? “They love ___ country.”",
    options: ["them", "theirs", "their", "themselves"],
    answer: 2,
    explanation: "“Their” is correct because it is a possessive adjective used before the noun “country.”",
    example: "They respect their teachers. Here, “their” modifies “teachers.”"
  },
  {
    id: "ADJ118",
    question: "Which word should fill the blank? “We completed ___ work.”",
    options: ["our", "ours", "us", "ourselves"],
    answer: 0,
    explanation: "“Our” is correct because it is a possessive adjective used before the noun “work.”",
    example: "We finished our homework. Here, “our” shows possession."
  },
  {
    id: "ADJ119",
    question: "Which word should fill the blank? “She washed ___ hands.”",
    options: ["hers", "herself", "she", "her"],
    answer: 3,
    explanation: "“Her” is correct because it is a possessive adjective used before the noun “hands.”",
    example: "She brushed her teeth. Here, “her” modifies the noun “teeth.”"
  },
  {
    id: "ADJ120",
    question: "Which pair contains only possessive adjectives?",
    options: ["Mine, yours", "Me, him", "My, your", "I, we"],
    answer: 2,
    explanation: "“My” and “your” are possessive adjectives because they are used before nouns to show ownership.",
    example: "My bag and your book are on the desk. Both “my” and “your” are possessive adjectives."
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
