
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 42
// Topic: Degrees of Comparison
// 20 Questions | Learning Mode + Exam Mode
// 15 Seconds per Question
// ============================================================

// Facebook post URL
const FACEBOOK_POST_URL =
    "https://www.facebook.com/photo/?fbid=122130680079435742&set=a.122102731923435742";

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
    id: "VER001",
    question: "Which word is a verb in the sentence “Rahim plays football”?",
    options: [
      "football",
      "the",
      "plays",
      "Rahim"
    ],
    answer: 2,
    explanation: "Plays হলো verb বা ক্রিয়া। এটি Rahim-এর কাজ বা কার্যকলাপ প্রকাশ করছে।",
    example: "Karim plays cricket every afternoon."
  },
  {
    id: "VER002",
    question: "A verb generally expresses—",
    options: [
      "An action, state, or occurrence",
      "Only a person",
      "Only a place",
      "Only a quality"
    ],
    answer: 0,
    explanation: "Verb সাধারণত কোনো কাজ, অবস্থা বা ঘটনা প্রকাশ করে। যেমন: run (কাজ), know (অবস্থা), happen (ঘটনা)।",
    example: "She writes a letter every day."
  },
  {
    id: "VER003",
    question: "Which word is commonly used as a verb expressing an action?",
    options: [
      "Beautiful",
      "Quickly",
      "Happiness",
      "Run"
    ],
    answer: 3,
    explanation: "Run একটি verb, যা দৌড়ানোর কাজ প্রকাশ করে। Beautiful adjective, quickly adverb এবং happiness noun।",
    example: "The children run in the park."
  },
  {
    id: "VER004",
    question: "Identify the verb in “The baby sleeps.”",
    options: [
      "The",
      "None",
      "sleeps",
      "baby"
    ],
    answer: 2,
    explanation: "Sleeps হলো verb, কারণ এটি শিশুটির ঘুমানোর কাজ বা অবস্থা প্রকাশ করছে।",
    example: "The baby sleeps peacefully."
  },
  {
    id: "VER005",
    question: "Which sentence contains a verb?",
    options: [
      "A beautiful flower",
      "She sings well.",
      "The tall boy",
      "A red car"
    ],
    answer: 1,
    explanation: "She sings well বাক্যে sings হলো verb। এটি গান গাওয়ার কাজ প্রকাশ করে। অন্যগুলো noun phrase, যেখানে কোনো finite verb নেই।",
    example: "He reads books regularly."
  },
  {
    id: "VER006",
    question: "In “They study English,” the verb is—",
    options: [
      "They",
      "English",
      "study",
      "the"
    ],
    answer: 2,
    explanation: "Study হলো verb, যা পড়াশোনা করার কাজ প্রকাশ করে। They হলো pronoun এবং English হলো noun।",
    example: "We study English every morning."
  },
  {
    id: "VER007",
    question: "Which word is NOT a verb?",
    options: [
      "Clever",
      "Write",
      "Read",
      "Speak"
    ],
    answer: 0,
    explanation: "Clever একটি adjective, যা কারও বুদ্ধিমত্তার গুণ প্রকাশ করে। Write, read এবং speak হলো verb।",
    example: "The clever boy solves the problem."
  },
  {
    id: "VER008",
    question: "In “The birds fly in the sky,” the verb is—",
    options: [
      "birds",
      "sky",
      "the",
      "fly"
    ],
    answer: 3,
    explanation: "Fly হলো verb, যা পাখিদের ওড়ার কাজ প্রকাশ করছে।",
    example: "The birds fly over the river."
  },
  {
    id: "VER009",
    question: "In “The boy can jump high,” which word expresses an action?",
    options: [
      "can",
      "high",
      "boy",
      "jump"
    ],
    answer: 3,
    explanation: "Jump হলো মূল action verb, যা লাফ দেওয়ার কাজ প্রকাশ করে। Can হলো modal auxiliary verb।",
    example: "The boy can jump over the small wall."
  },
  {
    id: "VER010",
    question: "“He runs every morning.” The word “runs” is a—",
    options: [
      "Noun",
      "Verb",
      "Adjective",
      "Adverb"
    ],
    answer: 1,
    explanation: "Runs হলো verb, কারণ এটি He-এর দৌড়ানোর কাজ প্রকাশ করছে।",
    example: "She runs in the park every day."
  },
  {
    id: "VER011",
    question: "Which is a verb?",
    options: [
      "Singer",
      "Song",
      "Sing",
      "Beautiful"
    ],
    answer: 2,
    explanation: "Sing একটি verb, যা গান গাওয়ার কাজ প্রকাশ করে। Singer হলো noun এবং song-ও noun।",
    example: "They sing together at school."
  },
  {
    id: "VER012",
    question: "In “She writes a letter,” “writes” expresses—",
    options: [
      "A person",
      "A place",
      "A quality",
      "An action"
    ],
    answer: 3,
    explanation: "Writes একটি action verb। এটি চিঠি লেখার কাজ প্রকাশ করে।",
    example: "My mother writes a diary."
  },
  {
    id: "VER013",
    question: "Which word is a verb?",
    options: [
      "Food",
      "Eat",
      "Hungry",
      "Quickly"
    ],
    answer: 1,
    explanation: "Eat একটি verb, যা খাওয়ার কাজ প্রকাশ করে। Food noun, hungry adjective এবং quickly adverb।",
    example: "We eat rice every day."
  },
  {
    id: "VER014",
    question: "“The students listen carefully.” The verb is—",
    options: [
      "students",
      "carefully",
      "listen",
      "the"
    ],
    answer: 2,
    explanation: "Listen হলো verb, যা শোনার কাজ প্রকাশ করে। Carefully হলো adverb, যা listen ক্রিয়াকে বর্ণনা করছে।",
    example: "The children listen to their teacher."
  },
  {
    id: "VER015",
    question: "Which sentence contains a verb of action?",
    options: [
      "He is happy.",
      "The sky is blue.",
      "He is tall.",
      "She dances well."
    ],
    answer: 3,
    explanation: "She dances well বাক্যে dances একটি action verb, যা নাচার কাজ প্রকাশ করে।",
    example: "The girl dances beautifully."
  },
  {
    id: "VER016",
    question: "Which word is a verb in “We watch television”?",
    options: [
      "watch",
      "We",
      "television",
      "the"
    ],
    answer: 0,
    explanation: "Watch হলো verb, যা টেলিভিশন দেখার কাজ প্রকাশ করছে। We হলো pronoun এবং television হলো noun।",
    example: "They watch movies on weekends."
  },
  {
    id: "VER017",
    question: "Which word is a verb?",
    options: [
      "Knowledge",
      "Knowledgeable",
      "Know",
      "Knowingly"
    ],
    answer: 2,
    explanation: "Know একটি verb, যা জানা বা বোঝার অবস্থা প্রকাশ করে। Knowledge হলো noun, knowledgeable adjective এবং knowingly adverb।",
    example: "I know the answer."
  },
  {
    id: "VER018",
    question: "In “The dog barks loudly,” the verb is—",
    options: [
      "dog",
      "loudly",
      "the",
      "barks"
    ],
    answer: 3,
    explanation: "Barks হলো verb, যা কুকুরের ঘেউ ঘেউ করার কাজ প্রকাশ করছে। Loudly হলো adverb।",
    example: "The dog barks at strangers."
  },
  {
    id: "VER019",
    question: "Which word can function as a verb?",
    options: [
      "Laughter",
      "Laughable",
      "Laughingly",
      "Laugh"
    ],
    answer: 3,
    explanation: "Laugh একটি verb, যা হাসার কাজ প্রকাশ করে। Laughter হলো noun, laughable adjective এবং laughingly adverb।",
    example: "The children laugh at the funny story."
  },
  {
    id: "VER020",
    question: "The main purpose of a verb in a sentence is to express—",
    options: [
      "Colour",
      "Number",
      "Action or state",
      "Ownership"
    ],
    answer: 2,
    explanation: "একটি বাক্যে verb প্রধানত কোনো কাজ বা অবস্থা প্রকাশ করে। এটি বাক্যের অর্থ সম্পূর্ণ করতে গুরুত্বপূর্ণ ভূমিকা রাখে।",
    example: "She feels happy today."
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
