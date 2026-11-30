// Sorting game items
var sortingItems = [
    { name: "Clean newspaper", answer: "paper", explain: "Clean paper is commonly accepted in paper recycling programs." },
    { name: "Empty glass bottle", answer: "glass", explain: "Glass bottles can be recycled where glass collection is offered." },
    { name: "Clean plastic water bottle", answer: "plastic", explain: "Plastic bottles can go to a suitable plastics collection point." },
    { name: "Used household battery", answer: "special", explain: "Batteries need an appropriate special collection point, not a general recycling bin." },
    { name: "Clean aluminium drink can", answer: "metal", explain: "Metal cans are commonly collected with recyclable metals." }
];
// Quiz questions
var quizItems = [
    { question: "What should you do before recycling a food container?", answers: ["Leave food inside", "Empty and clean it", "Fill it with water"], correct: 1, why: "Food residue can contaminate recyclables." },
    { question: "Where should a used battery be taken?", answers: ["A special collection point", "A paper recycling bin", "A glass recycling bin"], correct: 0, why: "Batteries need separate handling." },
    { question: "Which is a simple way to reduce waste?", answers: ["Use more single-use bags", "Throw away reusable bottles", "Carry a reusable water bottle"], correct: 2, why: "Reusing a bottle reduces single-use packaging." },
    { question: "What should you check before using a recycling bin?", answers: ["The local accepted-materials signs", "Its paint color only", "The nearest shop name"], correct: 0, why: "Rules and bin colors vary among collection operators." },
    { question: "Which material belongs in a glass collection point if accepted?", answers: ["Used battery", "Clean glass bottle", "Food scraps"], correct: 1, why: "Glass bottles are accepted in many glass recycling systems." }
];
var sortIndex = 0, sortScore = 0, quizIndex = 0, quizScore = 0;
// Display sorting item
function showSort() {
    document.getElementById("sort-progress").innerHTML = "Item " + (sortIndex + 1) + " of " + sortingItems.length;
    document.getElementById("sort-item").innerHTML = sortingItems[sortIndex].name;
    document.getElementById("sort-result").innerHTML = "Choose the best category below.";
    document.getElementById("sort-next").style.display = "none";
}
// Check sorting answer
function chooseSort(choice) {
    var item = sortingItems[sortIndex];
    if (choice === item.answer) {
        sortScore++;
        document.getElementById("sort-result").innerHTML = "Correct! " + item.explain;
    }
    else {
        document.getElementById("sort-result").innerHTML = "Not quite. " + item.explain;
    }
    document.getElementById("sort-next").style.display = "inline-block";
    var buttons = document.getElementsByClassName("sort-option");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }
}
// Move to next item
function nextSort() {
    sortIndex++;
    if (sortIndex < sortingItems.length) {
        var buttons = document.getElementsByClassName("sort-option");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].disabled = false;
        }
        showSort();
    }
    else {
        document.getElementById("sort-game").innerHTML = "<h2>Challenge complete!</h2><p>Your result: <strong>" + sortScore + " / " + sortingItems.length + "</strong></p><p>Great effort! Remember to check the rules of the actual collection service you use.</p><button class='btn' id='restart-sort'>Play again</button>";
        document.getElementById("restart-sort").addEventListener("click", function () { window.location.reload(); });
    }
}
// Display quiz question
function showQuiz() {
    document.getElementById("quiz-progress").innerHTML = "Question " + (quizIndex + 1) + " of " + quizItems.length;
    document.getElementById("quiz-question").innerHTML = quizItems[quizIndex].question;
    var html = "";
    for (var i = 0; i < quizItems[quizIndex].answers.length; i++) {
        html += "<button class='option quiz-option' data-answer='" + i + "'>" + quizItems[quizIndex].answers[i] + "</button>";
    }
    document.getElementById("quiz-options").innerHTML = html;
    document.getElementById("quiz-result").innerHTML = "Select one answer.";
    document.getElementById("quiz-next").style.display = "none";
    var buttons = document.getElementsByClassName("quiz-option");
    for (var j = 0; j < buttons.length; j++) {
        buttons[j].addEventListener("click", function () { answerQuiz(parseInt(this.getAttribute("data-answer"))); });
    }
}
// Check quiz answer
function answerQuiz(choice) {
    var item = quizItems[quizIndex];
    if (choice === item.correct) {
        quizScore++;
        document.getElementById("quiz-result").innerHTML = "Correct! " + item.why;
    }
    else {
        document.getElementById("quiz-result").innerHTML = "The correct answer is: " + item.answers[item.correct] + ". " + item.why;
    }
    var buttons = document.getElementsByClassName("quiz-option");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }
    document.getElementById("quiz-next").style.display = "inline-block";
}
// Move to next question
function nextQuiz() { quizIndex++; if (quizIndex < quizItems.length) {
    showQuiz();
}
else {
    document.getElementById("quiz-game").innerHTML = "<h2>Quiz complete!</h2><p>Your score: <strong>" + quizScore + " / " + quizItems.length + "</strong></p><p>Thanks for learning with EcoSort UAE!</p><button class='btn' id='restart-quiz'>Try again</button>";
    document.getElementById("restart-quiz").addEventListener("click", function () { window.location.reload(); });
} }
// Filter recycling materials
function filterGuide() {
    var choice = document.getElementById("material-filter").value;
    var cards = document.getElementsByClassName("material-card");
    for (var i = 0; i < cards.length; i++) {
        if (choice === "all" || cards[i].getAttribute("data-category") === choice) {
            cards[i].style.display = "block";
        }
        else {
            cards[i].style.display = "none";
        }
    }
}
// Check feedback form
function handleContact(event) {
    event.preventDefault();
    var name = document.getElementById("visitor-name").value;
    var message = document.getElementById("visitor-message").value;
    if (name.length < 2 || message.length < 10) {
        window.alert("Please enter your name and a message of at least 10 characters.");
    }
    else {
        document.getElementById("contact-result").innerHTML = "Thanks for your feedback! Your entries were checked in this browser. Your message was not sent or saved.";
        document.getElementById("contact-form").reset();
    }
}
// Set up page interactions
function startPage() {
    var page = document.body.getAttribute("data-page");
    if (page === "guide") {
        document.getElementById("material-filter").addEventListener("change", filterGuide);
    }
    if (page === "challenge") {
        showSort();
        var buttons = document.getElementsByClassName("sort-option");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function () { chooseSort(this.getAttribute("data-category")); });
        }
        document.getElementById("sort-next").addEventListener("click", nextSort);
    }
    if (page === "quiz") {
        showQuiz();
        document.getElementById("quiz-next").addEventListener("click", nextQuiz);
    }
    if (page === "about") {
        document.getElementById("contact-form").addEventListener("submit", handleContact);
    }
}
window.addEventListener("load", startPage);

