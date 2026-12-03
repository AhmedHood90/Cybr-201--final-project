// Spot the Phish Game.
// Currently no pictures are implemented and better explanations will be put in future iterations of the website.
const emails = [{
  image : "email1.png", phishing : true, explanation : "This is a phishing email."
}, {
  image : "email2.png", phishing : false, explanation : "This is a legitimate email."
}, {
  image : "email3.png", phishing : true, explanation : "This is a phishing email."
}, {
  image : "email4.png", phishing : false, explanation : "This is a legitimate email."
}];
let currentEmail = 0;
let score = 0;
let answered = 0;
const emailImage = document.getElementById("emailImage");
const phishForm = document.getElementById("phishForm");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const nextButton = document.getElementById("nextButton");
// Game answer submission
if (phishForm && nextButton) {
phishForm.addEventListener("submit", function (event) {
  event.preventDefault(); const selectedAnswer = document.querySelector('input[name="answer"]:checked'); if (!selectedAnswer) {
    feedback.textContent = "Please select Yes or No"; return;
  } const userAnswer = selectedAnswer.value === "yes"; const correctAnswer = emails[currentEmail].phishing; answered++; if (userAnswer === correctAnswer) {
    score++; feedback.textContent = "Correct! " + emails[currentEmail].explanation;
  } else {
    feedback.textContent = "Incorrect! " + emails[currentEmail].explanation;
  } scoreDisplay.textContent = "Score: " + score + " / " + answered; document.querySelectorAll('input[name="answer"]').forEach(input => {
    input.disabled = true;
  }); phishForm.querySelector("button").disabled = true; nextButton.hidden = false;
});

// Next email button
nextButton.addEventListener("click", function () {
  currentEmail++; if (currentEmail >= emails.length) {
    emailImage.hidden = true; phishForm.hidden = true; nextButton.hidden = true; feedback.textContent = "Game Over! Your final score is " + score + " out of " + emails.length + "!"; return;
  } emailImage.src = emails[currentEmail].image; feedback.textContent = ""; document.querySelectorAll('input[name="answer"]').forEach(input => {
    input.checked = false; input.disabled = false;
  }); phishForm.querySelector("button").disabled = false; nextButton.hidden = true;
});

}
// Email form and saving game results
const emailForm = document.getElementById("emailForm");

if (emailForm) {
    emailForm.addEventListener("submit", function(event) {
  event.preventDefault(); let email = document.getElementById("email").value.trim(); if (email === "") {
    document.getElementById("result").textContent = "Please enter your email.";
  } else if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("result").textContent = "Please enter a valid email.";
  } else {
    let score = document.getElementById("score").textContent; let gameResults = {
      email : email, score : score
    }; localStorage.setItem("gameResults", JSON.stringify(gameResults)); document.getElementById("result").textContent = "Thank you! Your game results have been saved.";
  
    }
  });
}


/* birthday inputs */
const birthdayForm = document.getElementById("birthdayForm");
if(birthdayForm) {
    birthdayForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const birthday = document.getElementById("birthday").value;
        const today = new Date();
        const SelectedDate = new Date(birthday + "T00:00:00");
        if(birthday === "") {
            alert("Please enter your birthday!!");
    
        } else {
            alert("Birthday submitted");

        
            
        }




    });
}