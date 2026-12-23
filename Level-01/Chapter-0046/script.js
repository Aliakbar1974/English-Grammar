
"use strict";

// ============================================================
// ENGLISH GRAMMAR QUIZ 46
// Topic: Degrees of Comparison
// 25 Questions | Learning Mode + Exam Mode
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
    id: "VER081",
    question: "A transitive verb generally takes a—",
    options: [
      "Subject only",
      "Preposition only",
      "Direct object",
      "Adjective only"
    ],
    answer: 2,
    explanation: "Transitive Verb সাধারণত একটি Direct Object গ্রহণ করে। অর্থাৎ ক্রিয়ার কাজটি কোনো ব্যক্তি বা বস্তুর ওপর গিয়ে পড়ে।",
    example: "She reads a book. — এখানে 'reads' একটি Transitive Verb এবং 'a book' হলো Direct Object।"
  },
  {
    id: "VER082",
    question: "Which sentence contains a transitive verb?",
    options: [
      "He opened the door.",
      "He sleeps.",
      "She laughed.",
      "The baby cried."
    ],
    answer: 0,
    explanation: "'He opened the door' বাক্যে 'opened' ক্রিয়াটি 'the door' Direct Object গ্রহণ করেছে। তাই এটি Transitive Verb।",
    example: "He opened the door. — এখানে 'opened' হলো Transitive Verb।"
  },
  {
    id: "VER083",
    question: "In “She reads a book,” the object of the verb is—",
    options: [
      "She",
      "reads",
      "None",
      "a book"
    ],
    answer: 3,
    explanation: "বাক্যটিতে 'reads' ক্রিয়ার কাজটি 'a book'-এর ওপর সম্পন্ন হয়েছে। তাই 'a book' হলো Direct Object।",
    example: "He writes a letter. — এখানে 'a letter' হলো Direct Object।"
  },
  {
    id: "VER084",
    question: "Which is a transitive verb when used with an object?",
    options: [
      "Sleep",
      "Eat",
      "Arrive",
      "Cry"
    ],
    answer: 1,
    explanation: "'Eat' একটি Transitive Verb হিসেবে ব্যবহৃত হতে পারে, যখন এর পরে কোনো Object থাকে। যেমন, 'eat rice'।",
    example: "I eat rice. — এখানে 'eat' হলো Transitive Verb এবং 'rice' হলো Object।"
  },
  {
    id: "VER085",
    question: "“He kicked the ball.” The verb “kicked” is—",
    options: [
      "Intransitive",
      "Auxiliary",
      "Transitive",
      "Modal"
    ],
    answer: 2,
    explanation: "বাক্যটিতে 'kicked' ক্রিয়াটি 'the ball' Object গ্রহণ করেছে। তাই 'kicked' হলো Transitive Verb।",
    example: "She kicked the ball. — এখানে 'kicked' একটি Transitive Verb।"
  },
  {
    id: "VER086",
    question: "Which sentence contains an intransitive verb?",
    options: [
      "The baby cried.",
      "He opened the door.",
      "She bought a pen.",
      "They built a house."
    ],
    answer: 0,
    explanation: "'The baby cried' বাক্যে 'cried' কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The child laughed. — এখানে 'laughed' একটি Intransitive Verb।"
  },
  {
    id: "VER087",
    question: "“The baby slept.” The verb “slept” is—",
    options: [
      "Transitive",
      "Intransitive",
      "Auxiliary",
      "Modal"
    ],
    answer: 1,
    explanation: "বাক্যটিতে 'slept' কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The boy slept peacefully. — এখানে 'slept' হলো Intransitive Verb।"
  },
  {
    id: "VER088",
    question: "Which verb does NOT require a direct object in “The boy laughed”?",
    options: [
      "boy",
      "The",
      "None",
      "laughed"
    ],
    answer: 3,
    explanation: "বাক্যটিতে 'laughed' হলো Verb এবং এটি কোনো Direct Object ছাড়াই সম্পূর্ণ অর্থ প্রকাশ করছে। তাই এটি Intransitive Verb।",
    example: "The girl smiled. — এখানে 'smiled' কোনো Direct Object গ্রহণ করেনি।"
  },
  {
    id: "VER089",
    question: "“They built a house.” The verb “built” is—",
    options: [
      "Transitive",
      "Intransitive",
      "Modal",
      "Auxiliary"
    ],
    answer: 0,
    explanation: "বাক্যটিতে 'built' ক্রিয়াটি 'a house' Direct Object গ্রহণ করেছে। তাই এটি Transitive Verb।",
    example: "They built a bridge. — এখানে 'built' হলো Transitive Verb।"
  },
  {
    id: "VER090",
    question: "What is the object in “She opened the window”?",
    options: [
      "She",
      "opened",
      "the window",
      "the door"
    ],
    answer: 2,
    explanation: "বাক্যটিতে 'opened' ক্রিয়ার কাজটি 'the window'-এর ওপর সম্পন্ন হয়েছে। তাই 'the window' হলো Direct Object।",
    example: "He closed the door. — এখানে 'the door' হলো Direct Object।"
  },
  {
    id: "VER091",
    question: "Which sentence contains an intransitive verb?",
    options: [
      "He ate rice.",
      "The bird flew.",
      "She wrote a letter.",
      "They bought a car."
    ],
    answer: 1,
    explanation: "'The bird flew' বাক্যে 'flew' কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The airplane flew high. — এখানে 'flew' হলো Intransitive Verb।"
  },
  {
    id: "VER092",
    question: "“The sun shines.” The verb “shines” is—",
    options: [
      "Transitive",
      "Auxiliary",
      "Modal",
      "Intransitive"
    ],
    answer: 3,
    explanation: "বাক্যটিতে 'shines' কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The stars shine brightly. — এখানে 'shine' হলো Intransitive Verb।"
  },
  {
    id: "VER093",
    question: "Which sentence contains a transitive verb?",
    options: [
      "Birds fly.",
      "The child smiled.",
      "He repaired the bicycle.",
      "The baby cried."
    ],
    answer: 2,
    explanation: "'He repaired the bicycle' বাক্যে 'repaired' ক্রিয়াটি 'the bicycle' Direct Object গ্রহণ করেছে। তাই এটি Transitive Verb।",
    example: "She repaired the computer. — এখানে 'repaired' একটি Transitive Verb।"
  },
  {
    id: "VER094",
    question: "“She closed the door.” The direct object is—",
    options: [
      "the door",
      "She",
      "closed",
      "None"
    ],
    answer: 0,
    explanation: "বাক্যটিতে 'closed' ক্রিয়ার কাজটি 'the door'-এর ওপর সম্পন্ন হয়েছে। তাই 'the door' হলো Direct Object।",
    example: "He opened the gate. — এখানে 'the gate' হলো Direct Object।"
  },
  {
    id: "VER095",
    question: "Which verb is transitive in “He kicked the ball”?",
    options: [
      "ball",
      "kicked",
      "He",
      "the"
    ],
    answer: 1,
    explanation: "বাক্যটিতে 'kicked' হলো Transitive Verb, কারণ এটি 'the ball' Direct Object গ্রহণ করেছে।",
    example: "The boy kicked the football. — এখানে 'kicked' হলো Transitive Verb।"
  },
  {
    id: "VER096",
    question: "“The horse runs fast.” The verb “runs” is—",
    options: [
      "Transitive",
      "Auxiliary",
      "Intransitive",
      "Modal"
    ],
    answer: 2,
    explanation: "বাক্যটিতে 'runs' কোনো Direct Object গ্রহণ করেনি। 'Fast' এখানে Adverb হিসেবে কাজ করছে, Object নয়। তাই 'runs' হলো Intransitive Verb।",
    example: "The horse runs quickly. — এখানে 'runs' হলো Intransitive Verb।"
  },
  {
    id: "VER097",
    question: "Which sentence has no direct object?",
    options: [
      "She ate rice.",
      "He bought a book.",
      "They built a bridge.",
      "The child slept."
    ],
    answer: 3,
    explanation: "'The child slept' বাক্যে 'slept' কোনো Direct Object গ্রহণ করেনি। তাই বাক্যটিতে কোনো Direct Object নেই।",
    example: "The baby smiled. — এখানে কোনো Direct Object নেই।"
  },
  {
    id: "VER098",
    question: "“We watched a movie.” The verb “watched” is—",
    options: [
      "Transitive",
      "Intransitive",
      "Modal",
      "Auxiliary"
    ],
    answer: 0,
    explanation: "বাক্যটিতে 'watched' ক্রিয়াটি 'a movie' Direct Object গ্রহণ করেছে। তাই এটি Transitive Verb।",
    example: "We watched a football match. — এখানে 'watched' হলো Transitive Verb।"
  },
  {
    id: "VER099",
    question: "Which is the intransitive verb in “The man arrived late”?",
    options: [
      "man",
      "arrived",
      "late",
      "The"
    ],
    answer: 1,
    explanation: "বাক্যটিতে 'arrived' হলো Verb এবং এটি কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The train arrived early. — এখানে 'arrived' হলো Intransitive Verb।"
  },
  {
    id: "VER100",
    question: "“They laughed loudly.” The verb “laughed” is—",
    options: [
      "Transitive",
      "Auxiliary",
      "Modal",
      "Intransitive"
    ],
    answer: 3,
    explanation: "বাক্যটিতে 'laughed' কোনো Direct Object গ্রহণ করেনি। 'Loudly' এখানে Adverb, Object নয়। তাই 'laughed' হলো Intransitive Verb।",
    example: "The children laughed happily. — এখানে 'laughed' হলো Intransitive Verb।"
  },
  {
    id: "VER101",
    question: "Which sentence contains a direct object?",
    options: [
      "She wrote a letter.",
      "Birds fly.",
      "He slept.",
      "The baby cried."
    ],
    answer: 0,
    explanation: "'She wrote a letter' বাক্যে 'wrote' ক্রিয়াটি 'a letter' Direct Object গ্রহণ করেছে। তাই বাক্যটিতে Direct Object রয়েছে।",
    example: "He wrote a story. — এখানে 'a story' হলো Direct Object।"
  },
  {
    id: "VER102",
    question: "Which sentence contains an intransitive verb?",
    options: [
      "He opened the box.",
      "She cleaned the room.",
      "The boy fell.",
      "They painted the wall."
    ],
    answer: 2,
    explanation: "'The boy fell' বাক্যে 'fell' কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The glass fell down. — এখানে 'fell' হলো Intransitive Verb।"
  },
  {
    id: "VER103",
    question: "In “The teacher praised the student,” the object is—",
    options: [
      "teacher",
      "the student",
      "praised",
      "the teacher"
    ],
    answer: 1,
    explanation: "বাক্যটিতে 'praised' ক্রিয়ার কাজটি 'the student'-এর ওপর সম্পন্ন হয়েছে। তাই 'the student' হলো Direct Object।",
    example: "The teacher praised the boy. — এখানে 'the boy' হলো Direct Object।"
  },
  {
    id: "VER104",
    question: "“The girl smiled.” The verb “smiled” is—",
    options: [
      "Transitive",
      "Intransitive",
      "Modal",
      "Auxiliary"
    ],
    answer: 1,
    explanation: "বাক্যটিতে 'smiled' কোনো Direct Object গ্রহণ করেনি। তাই এটি Intransitive Verb।",
    example: "The girl smiled happily. — এখানে 'smiled' হলো Intransitive Verb।"
  },
  {
    id: "VER105",
    question: "Which sentence contains a transitive verb?",
    options: [
      "The teacher asked a question.",
      "The boy fell.",
      "The girl smiled.",
      "The baby slept."
    ],
    answer: 0,
    explanation: "'The teacher asked a question' বাক্যে 'asked' ক্রিয়াটি 'a question' Direct Object গ্রহণ করেছে। তাই এটি Transitive Verb।",
    example: "The student asked a question. — এখানে 'asked' হলো Transitive Verb।"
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
