let score = sessionStorage.getItem("quizScore");

if (score === null) {

    document.getElementById("score").innerText =
        "Please complete the quiz first.";

} else {

    document.getElementById("score").innerText =
        "Your Score: " + score + " / 5";

    if (Number(score) >= 3) {

        document.getElementById("message").innerText =
            "Congratulations! Good Job!";

    } else {

        document.getElementById("message").innerText =
            "Keep Practicing! Try Again!";

    }
}