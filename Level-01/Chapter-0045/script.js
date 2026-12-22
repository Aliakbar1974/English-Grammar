
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 45
// Topic: Degrees of Comparison
// 20 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122132079825435742&set=a.122102731923435742";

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
    id: "VER061",
    question: "Which is a modal auxiliary verb?",
    options: [
      "Run",
      "Happy",
      "Can",
      "Book"
    ],
    answer: 2,
    explanation: "'Can' একটি Modal Auxiliary Verb। এটি সাধারণত কোনো কাজ করার সক্ষমতা বা সামর্থ্য প্রকাশ করে।",
    example: "She can speak English. — এখানে 'can' সক্ষমতা প্রকাশ করেছে।"
  },
  {
    id: "VER062",
    question: "“Can” generally expresses—",
    options: [
      "Ability",
      "Colour",
      "Number",
      "Possession"
    ],
    answer: 0,
    explanation: "'Can' সাধারণত Ability বা সক্ষমতা প্রকাশ করে। এর মাধ্যমে কেউ কোনো কাজ করতে পারে বোঝানো হয়।",
    example: "I can swim. — এখানে 'can' সাঁতার কাটার সক্ষমতা বোঝাচ্ছে।"
  },
  {
    id: "VER063",
    question: "“She can swim.” Here “can” expresses—",
    options: [
      "Past time",
      "Ownership",
      "Quantity",
      "Ability"
    ],
    answer: 3,
    explanation: "বাক্যটিতে 'can' সক্ষমতা প্রকাশ করেছে। অর্থাৎ মেয়েটি সাঁতার কাটতে পারে।",
    example: "She can swim very well. — এখানে 'can' সক্ষমতা প্রকাশ করেছে।"
  },
  {
    id: "VER064",
    question: "Which modal expresses possibility?",
    options: [
      "Must",
      "May",
      "Should",
      "Shall"
    ],
    answer: 1,
    explanation: "'May' সম্ভাবনা প্রকাশ করতে ব্যবহৃত হয়। কোনো ঘটনা ঘটতে পারে—এমন ধারণা বোঝাতে এটি ব্যবহার করা হয়।",
    example: "It may rain today. — আজ বৃষ্টি হতে পারে।"
  },
  {
    id: "VER065",
    question: "“May I come in?” Here “may” expresses—",
    options: [
      "Past action",
      "Ability",
      "Permission",
      "Possession"
    ],
    answer: 2,
    explanation: "বাক্যটিতে 'may' অনুমতি চাওয়ার জন্য ব্যবহৃত হয়েছে। ভদ্রভাবে কোনো কাজের অনুমতি চাইতে 'May' ব্যবহার করা যায়।",
    example: "May I use your pen? — আমি কি আপনার কলম ব্যবহার করতে পারি?"
  },
  {
    id: "VER066",
    question: "Which modal commonly expresses necessity or strong obligation?",
    options: [
      "Must",
      "Might",
      "Could",
      "Would"
    ],
    answer: 0,
    explanation: "'Must' সাধারণত প্রয়োজনীয়তা বা কঠোর বাধ্যবাধকতা প্রকাশ করে। কোনো কাজ অবশ্যই করতে হবে বোঝাতে এটি ব্যবহৃত হয়।",
    example: "You must wear a seat belt. — তোমাকে অবশ্যই সিটবেল্ট পরতে হবে।"
  },
  {
    id: "VER067",
    question: "“You must obey the rules.” “Must” expresses—",
    options: [
      "Ability",
      "Possibility only",
      "Habit",
      "Obligation"
    ],
    answer: 3,
    explanation: "এখানে 'must' বাধ্যবাধকতা প্রকাশ করেছে। অর্থাৎ নিয়মগুলো অবশ্যই মেনে চলতে হবে।",
    example: "Students must follow the school rules. — শিক্ষার্থীদের অবশ্যই বিদ্যালয়ের নিয়ম মানতে হবে।"
  },
  {
    id: "VER068",
    question: "Which modal can express advice?",
    options: [
      "Can",
      "Should",
      "Might",
      "Would"
    ],
    answer: 1,
    explanation: "'Should' সাধারণত উপদেশ বা পরামর্শ দিতে ব্যবহৃত হয়। কাউকে কোনো কাজ করা উচিত বোঝাতে এটি ব্যবহার করা হয়।",
    example: "You should exercise regularly. — তোমার নিয়মিত ব্যায়াম করা উচিত।"
  },
  {
    id: "VER069",
    question: "“You should study regularly.” “Should” expresses—",
    options: [
      "Advice",
      "Ability",
      "Permission only",
      "Past habit"
    ],
    answer: 0,
    explanation: "বাক্যটিতে 'should' উপদেশ প্রকাশ করেছে। এখানে নিয়মিত পড়াশোনা করার পরামর্শ দেওয়া হয়েছে।",
    example: "You should read books every day. — তোমার প্রতিদিন বই পড়া উচিত।"
  },
  {
    id: "VER070",
    question: "Which modal can express past ability?",
    options: [
      "Must",
      "Shall",
      "Could",
      "May"
    ],
    answer: 2,
    explanation: "'Could' অতীতের সক্ষমতা বা সামর্থ্য প্রকাশ করতে ব্যবহৃত হয়। অতীতে কেউ কোনো কাজ করতে পারত বোঝাতে এটি ব্যবহার করা হয়।",
    example: "I could swim when I was young. — ছোটবেলায় আমি সাঁতার কাটতে পারতাম।"
  },
  {
    id: "VER071",
    question: "“When I was young, I could run fast.” “Could” expresses—",
    options: [
      "Future plan",
      "Past ability",
      "Obligation",
      "Permission"
    ],
    answer: 1,
    explanation: "এখানে 'could' অতীতের সক্ষমতা প্রকাশ করেছে। অর্থাৎ বক্তা ছোটবেলায় দ্রুত দৌড়াতে পারতেন।",
    example: "He could climb trees when he was a child. — ছোটবেলায় সে গাছে উঠতে পারত।"
  },
  {
    id: "VER072",
    question: "Which modal expresses possibility in a less certain way?",
    options: [
      "Must",
      "Should",
      "Shall",
      "Might"
    ],
    answer: 3,
    explanation: "'Might' তুলনামূলকভাবে কম নিশ্চিত সম্ভাবনা প্রকাশ করে। কোনো ঘটনা ঘটতেও পারে, আবার নাও ঘটতে পারে—এমন ধারণা বোঝায়।",
    example: "She might come tomorrow. — সে আগামীকাল আসতেও পারে।"
  },
  {
    id: "VER073",
    question: "“It might rain today.” “Might” expresses—",
    options: [
      "Ability",
      "Obligation",
      "Possibility",
      "Command"
    ],
    answer: 2,
    explanation: "বাক্যটিতে 'might' সম্ভাবনা প্রকাশ করেছে। অর্থাৎ আজ বৃষ্টি হওয়ার সম্ভাবনা রয়েছে, তবে তা নিশ্চিত নয়।",
    example: "It might snow tonight. — আজ রাতে তুষারপাত হতে পারে।"
  },
  {
    id: "VER074",
    question: "Which modal is often used for polite requests?",
    options: [
      "Would",
      "Must",
      "Shall",
      "Need"
    ],
    answer: 0,
    explanation: "'Would' ভদ্রভাবে অনুরোধ করার জন্য ব্যবহৃত হয়। এটি সাধারণত কাউকে কোনো কাজ করতে অনুরোধ করার ক্ষেত্রে ব্যবহার করা হয়।",
    example: "Would you open the window, please? — আপনি কি দয়া করে জানালাটি খুলবেন?"
  },
  {
    id: "VER075",
    question: "“Would you help me?” “Would” is used to make a—",
    options: [
      "Command",
      "Statement of fact",
      "Possessive expression",
      "Polite request"
    ],
    answer: 3,
    explanation: "এখানে 'would' ভদ্রভাবে অনুরোধ করার জন্য ব্যবহৃত হয়েছে। কাউকে সাহায্য করার অনুরোধটি বিনয়ের সঙ্গে প্রকাশ করা হয়েছে।",
    example: "Would you please help me? — আপনি কি দয়া করে আমাকে সাহায্য করবেন?"
  },
  {
    id: "VER076",
    question: "Which modal is commonly used with “I/we” to express a suggestion?",
    options: [
      "Must",
      "Shall",
      "Might",
      "Could"
    ],
    answer: 1,
    explanation: "'Shall' সাধারণত 'I' ও 'We'-এর সঙ্গে প্রশ্নবোধক বাক্যে প্রস্তাব বা পরামর্শ প্রকাশ করতে ব্যবহৃত হয়।",
    example: "Shall we start the lesson? — আমরা কি পাঠ শুরু করব?"
  },
  {
    id: "VER077",
    question: "“Shall we go now?” expresses—",
    options: [
      "Suggestion",
      "Ability",
      "Past action",
      "Possession"
    ],
    answer: 0,
    explanation: "বাক্যটিতে 'shall' একটি প্রস্তাব প্রকাশ করেছে। বক্তা অন্যদের এখন যাওয়ার প্রস্তাব দিচ্ছেন।",
    example: "Shall we play football? — আমরা কি ফুটবল খেলব?"
  },
  {
    id: "VER078",
    question: "Which modal expresses strong probability or logical conclusion?",
    options: [
      "Can",
      "May",
      "Must",
      "Would"
    ],
    answer: 2,
    explanation: "'Must' শুধু বাধ্যবাধকতা নয়, প্রমাণ বা যুক্তির ভিত্তিতে দৃঢ় অনুমানও প্রকাশ করতে পারে।",
    example: "He must be at home. — যুক্তি অনুযায়ী সে নিশ্চয়ই বাড়িতে আছে।"
  },
  {
    id: "VER079",
    question: "“He must be tired.” Here “must” expresses—",
    options: [
      "Ability",
      "Strong inference",
      "Permission",
      "Past habit"
    ],
    answer: 1,
    explanation: "এখানে 'must' দৃঢ় অনুমান বা Strong Inference প্রকাশ করেছে। অর্থাৎ পরিস্থিতি বিবেচনায় তাকে ক্লান্ত মনে হচ্ছে।",
    example: "She must be busy now. — সে নিশ্চয়ই এখন ব্যস্ত।"
  },
  {
    id: "VER080",
    question: "Which sentence contains a modal auxiliary?",
    options: [
      "She dances.",
      "She danced.",
      "She is a dancer.",
      "She can dance."
    ],
    answer: 3,
    explanation: "'She can dance' বাক্যে 'can' হলো Modal Auxiliary Verb। এটি Main Verb 'dance'-এর আগে বসে সক্ষমতা প্রকাশ করেছে।",
    example: "He can play the guitar. — এখানে 'can' একটি Modal Auxiliary Verb।"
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
