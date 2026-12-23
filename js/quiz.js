document.getElementById("quizForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const answers = {
        q1: "HTML",
        q2: "CSS",
        q3: "JavaScript",
        q4: "Central Processing Unit",
        q5: "Sun Microsystems"
    };

    let score = 0;

    for (let question in answers) {

        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    sessionStorage.setItem("quizScore", score);

    window.location.href = "result.html";

});