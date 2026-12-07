
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 39
// Topic: Degrees of Comparison
// 25 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122129802201435742&set=a.122102731923435742";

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
    id: "ADJ151",
    question: "How many degrees of comparison are there?",
    options: ["Two", "Three", "Four", "Five"],
    answer: 1,
    explanation: "ইংরেজি ব্যাকরণে Adjective-এর Degree of Comparison তিন প্রকার: Positive, Comparative এবং Superlative.",
    example: "যেমন: Tall, Taller, Tallest — এই তিনটি যথাক্রমে তিনটি Degree প্রকাশ করে।"
  },
  {
    id: "ADJ152",
    question: "The three degrees of comparison are—",
    options: ["Present, Past, Future", "Singular, Plural, Dual", "Active, Passive, Neutral", "Positive, Comparative, Superlative"],
    answer: 3,
    explanation: "তুলনার তিনটি স্তর হলো Positive Degree, Comparative Degree এবং Superlative Degree.",
    example: "যেমন: Beautiful, More beautiful, Most beautiful."
  },
  {
    id: "ADJ153",
    question: "What is the comparative form of “tall”?",
    options: ["Taller", "Tallest", "More tall", "Talling"],
    answer: 0,
    explanation: "এক অক্ষরবিশিষ্ট অধিকাংশ Adjective-এর শেষে Comparative Degree গঠনের জন্য “-er” যোগ করা হয়। তাই Tall-এর Comparative হলো Taller.",
    example: "Rahim is taller than Karim. এখানে Taller হলো Comparative Degree."
  },
  {
    id: "ADJ154",
    question: "What is the superlative form of “tall”?",
    options: ["Taller", "More tall", "Tallest", "Most tall"],
    answer: 2,
    explanation: "Tall-এর Superlative Degree গঠনের জন্য শেষে “-est” যোগ করা হয়। তাই সঠিক রূপ হলো Tallest.",
    example: "Rahim is the tallest boy in the class. এখানে Tallest হলো Superlative Degree."
  },
  {
    id: "ADJ155",
    question: "What is the comparative form of “small”?",
    options: ["Smallest", "Smaller", "More small", "Most small"],
    answer: 1,
    explanation: "Small-এর Comparative Degree হলো Smaller. সাধারণত ছোট Adjective-এর শেষে “-er” যোগ করা হয়।",
    example: "This box is smaller than that one. এখানে Smaller তুলনা প্রকাশ করছে।"
  },
  {
    id: "ADJ156",
    question: "What is the superlative form of “small”?",
    options: ["Smaller", "More small", "Small", "Smallest"],
    answer: 3,
    explanation: "Small-এর Superlative Degree হলো Smallest. এটি সাধারণত তিন বা তার বেশি ব্যক্তি বা বস্তুর মধ্যে সর্বনিম্ন আকার বোঝায়।",
    example: "This is the smallest room in the house."
  },
  {
    id: "ADJ157",
    question: "What is the comparative form of “beautiful”?",
    options: ["Beautifuler", "Most beautiful", "More beautiful", "Beautifullest"],
    answer: 2,
    explanation: "Beautiful একটি দীর্ঘ Adjective। এর Comparative Degree গঠনের জন্য আগে More বসে। তাই সঠিক রূপ More beautiful.",
    example: "This flower is more beautiful than that one."
  },
  {
    id: "ADJ158",
    question: "What is the superlative form of “beautiful”?",
    options: ["Most beautiful", "More beautiful", "Beautifulest", "Beautifuler"],
    answer: 0,
    explanation: "Beautiful-এর Superlative Degree গঠনের জন্য Most ব্যবহার করা হয়। তাই সঠিক রূপ Most beautiful.",
    example: "She is the most beautiful girl in the group."
  },
  {
    id: "ADJ159",
    question: "What is the comparative form of “good”?",
    options: ["Gooder", "Best", "More good", "Better"],
    answer: 3,
    explanation: "Good একটি Irregular Adjective। এর Comparative Degree হলো Better, Gooder নয়।",
    example: "My result is better than yours."
  },
  {
    id: "ADJ160",
    question: "What is the superlative form of “good”?",
    options: ["Better", "Best", "Goodest", "More good"],
    answer: 1,
    explanation: "Good-এর Superlative Degree হলো Best. এটি একটি অনিয়মিত রূপ।",
    example: "He is the best player on the team."
  },
  {
    id: "ADJ161",
    question: "What is the comparative form of “bad”?",
    options: ["Worse", "Badder", "Worst", "More bad"],
    answer: 0,
    explanation: "Bad একটি Irregular Adjective। এর Comparative Degree হলো Worse.",
    example: "His health is worse than before."
  },
  {
    id: "ADJ162",
    question: "What is the superlative form of “bad”?",
    options: ["Worse", "Baddest", "Worst", "More bad"],
    answer: 2,
    explanation: "Bad-এর Superlative Degree হলো Worst. এটি Bad এবং Worse-এর পরের স্তর।",
    example: "This is the worst day of my life."
  },
  {
    id: "ADJ163",
    question: "What is the comparative form of “little” when referring to amount?",
    options: ["Lesser", "Least", "Littler", "Less"],
    answer: 3,
    explanation: "পরিমাণ বোঝাতে Little-এর Comparative Degree হলো Less. এটি অনিয়মিতভাবে গঠিত হয়।",
    example: "I have less money than you. এখানে Less পরিমাণের তুলনা করছে।"
  },
  {
    id: "ADJ164",
    question: "What is the superlative form of “little” when referring to amount?",
    options: ["Lesser", "Least", "Less", "Littlest"],
    answer: 1,
    explanation: "পরিমাণ বোঝাতে Little-এর Superlative Degree হলো Least.",
    example: "He has the least amount of money among them."
  },
  {
    id: "ADJ165",
    question: "What is the comparative form of “many”?",
    options: ["Most", "Manyer", "More", "Mucher"],
    answer: 2,
    explanation: "Many-এর Comparative Degree হলো More. এটি অনিয়মিতভাবে গঠিত হয়।",
    example: "I have more books than my brother."
  },
  {
    id: "ADJ166",
    question: "What is the superlative form of “many”?",
    options: ["Most", "Manyest", "More", "Much"],
    answer: 0,
    explanation: "Many-এর Superlative Degree হলো Most.",
    example: "She has the most books in the class."
  },
  {
    id: "ADJ167",
    question: "What is the comparative form of “far”?",
    options: ["Farest", "Farther/Further", "More far", "Farer only"],
    answer: 1,
    explanation: "Far-এর Comparative Degree হিসেবে Farther এবং Further—দুটিই ব্যবহৃত হয়। Farther সাধারণত শারীরিক দূরত্ব এবং Further অতিরিক্ত বা রূপক অর্থে বেশি ব্যবহৃত হয়।",
    example: "My school is farther from home than yours. We need further information."
  },
  {
    id: "ADJ168",
    question: "What is the superlative form of “far”?",
    options: ["Farther", "Further", "More far", "Farthest/Furthest"],
    answer: 3,
    explanation: "Far-এর Superlative Degree হলো Farthest অথবা Furthest. দুটিই গ্রহণযোগ্য, তবে ব্যবহারের ক্ষেত্রে অর্থভেদ থাকতে পারে।",
    example: "This is the farthest village from the city. We need to investigate the matter furthest."
  },
  {
    id: "ADJ169",
    question: "Which of the following is in the positive degree?",
    options: ["Good", "Better", "Best", "More good"],
    answer: 0,
    explanation: "Good হলো Positive Degree. এটি কোনো তুলনা ছাড়াই গুণ বা অবস্থা প্রকাশ করে।",
    example: "He is a good student. এখানে Good হলো Positive Degree."
  },
  {
    id: "ADJ170",
    question: "Which of the following is in the comparative degree?",
    options: ["Bad", "Worst", "Worse", "Baddest"],
    answer: 2,
    explanation: "Worse হলো Bad-এর Comparative Degree. এটি সাধারণত দুজন বা দুটি বস্তুর মধ্যে তুলনা প্রকাশ করে।",
    example: "This road is worse than that road."
  },
  {
    id: "ADJ171",
    question: "Which of the following is in the superlative degree?",
    options: ["High", "Highest", "Higher", "More high"],
    answer: 1,
    explanation: "Highest হলো High-এর Superlative Degree. এটি তিন বা তার বেশি ব্যক্তি বা বস্তুর মধ্যে সর্বোচ্চ অবস্থান বোঝায়।",
    example: "Mount Everest is the highest mountain in the world."
  },
  {
    id: "ADJ172",
    question: "“Rahim is taller than Karim.” The adjective “taller” is in—",
    options: ["Positive degree", "Superlative degree", "Absolute degree", "Comparative degree"],
    answer: 3,
    explanation: "Taller শব্দটি দুজন ব্যক্তির উচ্চতার তুলনা করছে। তাই এটি Comparative Degree.",
    example: "Rina is smarter than Mina. এখানে Smarter হলো Comparative Degree."
  },
  {
    id: "ADJ173",
    question: "“Mount Everest is the highest mountain.” “Highest” is in—",
    options: ["Positive degree", "Comparative degree", "Superlative degree", "Negative degree"],
    answer: 2,
    explanation: "Highest শব্দটি পর্বতগুলোর মধ্যে সর্বোচ্চ অবস্থান বোঝাচ্ছে। তাই এটি Superlative Degree.",
    example: "He is the strongest boy in the team."
  },
  {
    id: "ADJ174",
    question: "“Rina is a beautiful girl.” “Beautiful” is in—",
    options: ["Positive degree", "Comparative degree", "Superlative degree", "Comparative-superlative degree"],
    answer: 0,
    explanation: "Beautiful শব্দটি এখানে কোনো তুলনা প্রকাশ করছে না। তাই এটি Positive Degree.",
    example: "The flower is beautiful. এখানে Beautiful হলো Positive Degree."
  },
  {
    id: "ADJ175",
    question: "Which sentence uses the superlative degree correctly?",
    options: [
      "He is taller boy.",
      "He is more tall than me.",
      "He is tall than Karim.",
      "He is the tallest boy in the class."
    ],
    answer: 3,
    explanation: "Superlative Degree-এর আগে সাধারণত The বসে। তাই “He is the tallest boy in the class.” বাক্যটি সঠিক।",
    example: "She is the smartest student in the school. এখানে The smartest সঠিক Superlative গঠন।"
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
