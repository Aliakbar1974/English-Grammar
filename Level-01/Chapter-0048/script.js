
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 48
// Topic: Degrees of Comparison
// 25 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122132518059435742&set=a.122102731923435742";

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
    id: "VER126",
    question: "How many basic forms are commonly taught for an English verb?",
    options: ["Three", "Four", "Five", "Two"],
    answer: 2,
    explanation: "ইংরেজি Verb-এর পাঁচটি প্রচলিত রূপ শেখানো হয়: Base Form, Third-Person Singular Form, Past Form, Past Participle এবং -ing Form।",
    example: "Go, Goes, Went, Gone, Going — এগুলো Verb 'Go'-এর পাঁচটি প্রচলিত রূপ।"
  },
  {
    id: "VER127",
    question: "Which is the base form of “went”?",
    options: ["Gone", "Go", "Going", "Goes"],
    answer: 1,
    explanation: "'Went' হলো Verb 'Go'-এর Past Form। এর Base Form হলো 'Go'।",
    example: "I go to school every day. Yesterday, I went to school."
  },
  {
    id: "VER128",
    question: "What is the past form of “go”?",
    options: ["Gone", "Going", "Goes", "Went"],
    answer: 3,
    explanation: "'Go' একটি Irregular Verb। এর Past Form হলো 'Went'।",
    example: "I go to school. Yesterday, I went to school."
  },
  {
    id: "VER129",
    question: "What is the past participle of “go”?",
    options: ["Going", "Gone", "Went", "Goes"],
    answer: 1,
    explanation: "'Go' Verb-এর Past Participle হলো 'Gone'। এটি সাধারণত Perfect Tense-এ ব্যবহৃত হয়।",
    example: "He has gone home. এখানে 'gone' Past Participle।"
  },
  {
    id: "VER130",
    question: "What is the -ing form of “go”?",
    options: ["Goes", "Gone", "Going", "Went"],
    answer: 2,
    explanation: "'Go' Verb-এর সঙ্গে -ing যুক্ত করলে 'Going' হয়। এটি Continuous Tense-এ ব্যবহৃত হয়।",
    example: "She is going to school. এখানে 'going' হলো -ing Form।"
  },
  {
    id: "VER131",
    question: "What is the third-person singular form of “go”?",
    options: ["Go", "Went", "Gone", "Goes"],
    answer: 3,
    explanation: "Present Simple Tense-এ Third-Person Singular Subject-এর সঙ্গে 'Go'-এর পরিবর্তে 'Goes' ব্যবহৃত হয়।",
    example: "He goes to school every day."
  },
  {
    id: "VER132",
    question: "What is the past form of “eat”?",
    options: ["Ate", "Eaten", "Eating", "Eated"],
    answer: 0,
    explanation: "'Eat' একটি Irregular Verb। এর Past Form হলো 'Ate'।",
    example: "I eat rice every day. Yesterday, I ate rice."
  },
  {
    id: "VER133",
    question: "What is the past participle of “eat”?",
    options: ["Eating", "Eats", "Eaten", "Ate"],
    answer: 2,
    explanation: "'Eat' Verb-এর Past Participle হলো 'Eaten'। এটি Perfect Tense-এ ব্যবহৃত হয়।",
    example: "She has eaten breakfast. এখানে 'eaten' Past Participle।"
  },
  {
    id: "VER134",
    question: "What is the base form of “written”?",
    options: ["Wrote", "Writing", "Writes", "Write"],
    answer: 3,
    explanation: "'Written' হলো Verb 'Write'-এর Past Participle। এর Base Form হলো 'Write'।",
    example: "I write a letter. I have written a letter."
  },
  {
    id: "VER135",
    question: "What is the past form of “write”?",
    options: ["Writing", "Written", "Wrote", "Writes"],
    answer: 2,
    explanation: "'Write' একটি Irregular Verb। এর Past Form হলো 'Wrote'।",
    example: "I write a letter today. I wrote a letter yesterday."
  },
  {
    id: "VER136",
    question: "What is the past participle of “write”?",
    options: ["Written", "Wrote", "Writing", "Writes"],
    answer: 0,
    explanation: "'Write' Verb-এর Past Participle হলো 'Written'।",
    example: "He has written a story. এখানে 'written' Past Participle।"
  },
  {
    id: "VER137",
    question: "What is the past form of “see”?",
    options: ["Seen", "Saw", "Seeing", "Sees"],
    answer: 1,
    explanation: "'See' একটি Irregular Verb। এর Past Form হলো 'Saw'।",
    example: "I see a bird every day. Yesterday, I saw a bird."
  },
  {
    id: "VER138",
    question: "What is the past participle of “see”?",
    options: ["Seeing", "Saw", "Sees", "Seen"],
    answer: 3,
    explanation: "'See' Verb-এর Past Participle হলো 'Seen'।",
    example: "I have seen that movie. এখানে 'seen' Past Participle।"
  },
  {
    id: "VER139",
    question: "What is the past form of “take”?",
    options: ["Taken", "Taking", "Took", "Takes"],
    answer: 2,
    explanation: "'Take' একটি Irregular Verb। এর Past Form হলো 'Took'।",
    example: "I take a book. Yesterday, I took a book."
  },
  {
    id: "VER140",
    question: "What is the past participle of “take”?",
    options: ["Took", "Taking", "Takes", "Taken"],
    answer: 3,
    explanation: "'Take' Verb-এর Past Participle হলো 'Taken'।",
    example: "She has taken my pen. এখানে 'taken' Past Participle।"
  },
  {
    id: "VER141",
    question: "What is the past form of “come”?",
    options: ["Came", "Come", "Coming", "Comes"],
    answer: 0,
    explanation: "'Come' একটি Irregular Verb। এর Past Form হলো 'Came'।",
    example: "He comes here every day. Yesterday, he came here."
  },
  {
    id: "VER142",
    question: "What is the past participle of “come”?",
    options: ["Coming", "Came", "Come", "Comes"],
    answer: 2,
    explanation: "'Come' Verb-এর Past Participle-ও 'Come'।",
    example: "They have come home. এখানে 'come' Past Participle।"
  },
  {
    id: "VER143",
    question: "What is the past form of “drink”?",
    options: ["Drunk", "Drinking", "Drank", "Drinks"],
    answer: 2,
    explanation: "'Drink' একটি Irregular Verb। এর Past Form হলো 'Drank'।",
    example: "I drink water. Yesterday, I drank water."
  },
  {
    id: "VER144",
    question: "What is the past participle of “drink”?",
    options: ["Drank", "Drunk", "Drinking", "Drinks"],
    answer: 1,
    explanation: "'Drink' Verb-এর Past Participle হলো 'Drunk'।",
    example: "He has drunk the milk. এখানে 'drunk' Past Participle।"
  },
  {
    id: "VER145",
    question: "What is the past form of “break”?",
    options: ["Broken", "Breaking", "Broke", "Breaks"],
    answer: 2,
    explanation: "'Break' একটি Irregular Verb। এর Past Form হলো 'Broke'।",
    example: "I break the glass. Yesterday, I broke the glass."
  },
  {
    id: "VER146",
    question: "What is the past participle of “break”?",
    options: ["Broken", "Broke", "Breaking", "Breaks"],
    answer: 0,
    explanation: "'Break' Verb-এর Past Participle হলো 'Broken'।",
    example: "The glass has broken. এখানে 'broken' Past Participle।"
  },
  {
    id: "VER147",
    question: "What is the past form of “speak”?",
    options: ["Spoken", "Speaking", "Speaks", "Spoke"],
    answer: 3,
    explanation: "'Speak' একটি Irregular Verb। এর Past Form হলো 'Spoke'।",
    example: "I speak English. Yesterday, I spoke English."
  },
  {
    id: "VER148",
    question: "What is the past participle of “speak”?",
    options: ["Spoken", "Spoke", "Speaking", "Speaks"],
    answer: 0,
    explanation: "'Speak' Verb-এর Past Participle হলো 'Spoken'।",
    example: "She has spoken to me. এখানে 'spoken' Past Participle।"
  },
  {
    id: "VER149",
    question: "What is the past form of “give”?",
    options: ["Given", "Gave", "Giving", "Gives"],
    answer: 1,
    explanation: "'Give' একটি Irregular Verb। এর Past Form হলো 'Gave'।",
    example: "I give him a book. Yesterday, I gave him a book."
  },
  {
    id: "VER150",
    question: "What is the past participle of “give”?",
    options: ["Gave", "Giving", "Given", "Gives"],
    answer: 2,
    explanation: "'Give' Verb-এর Past Participle হলো 'Given'।",
    example: "He has given me a gift. এখানে 'given' Past Participle।"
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
