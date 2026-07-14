const questionText = document.getElementById("question");
const answersDiv = document.getElementById("answers");

const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");
const progressText = document.getElementById("progress");
const timerText = document.getElementById("timer");

const result = document.getElementById("result");
const medal = document.getElementById("medal");
const finalScore = document.getElementById("finalScore");
const playAgain = document.getElementById("playAgain");

let score = 0;
let current = 0;
let timeLeft = 20;

let best = Number(localStorage.getItem("planetBest")) || 0;

bestText.textContent = "🏆 Best: " + best;

const questions = [

{
question:"Which planet is called the Red Planet?",
answers:["Mars","Venus","Earth","Jupiter"],
correct:0
},

{
question:"Which is the biggest planet?",
answers:["Saturn","Jupiter","Earth","Mars"],
correct:1
},

{
question:"Which planet has beautiful rings?",
answers:["Mercury","Saturn","Mars","Venus"],
correct:1
},

{
question:"Which planet is closest to the Sun?",
answers:["Mercury","Earth","Mars","Neptune"],
correct:0
},

{
question:"Which planet do we live on?",
answers:["Mars","Earth","Venus","Jupiter"],
correct:1
},

{
question:"Which planet is known as the Blue Planet?",
answers:["Earth","Mars","Saturn","Mercury"],
correct:0
},

{
question:"Which planet is famous for the Great Red Spot?",
answers:["Jupiter","Venus","Earth","Mercury"],
correct:0
},

{
question:"Which is the hottest planet?",
answers:["Mars","Venus","Mercury","Earth"],
correct:1
},

{
question:"Which planet is farthest from the Sun?",
answers:["Neptune","Earth","Mars","Saturn"],
correct:0
},

{
question:"Which planet rotates on its side?",
answers:["Uranus","Earth","Mars","Venus"],
correct:0
},

{
question:"Which planet is the smallest?",
answers:["Mercury","Earth","Mars","Jupiter"],
correct:0
},

{
question:"How many planets are in our Solar System?",
answers:["7","8","9","10"],
correct:1
}

,
{
question:"Which planet is known as the Morning Star?",
answers:["Venus","Mars","Mercury","Saturn"],
correct:0
},
{
question:"Which planet takes about 365 days to orbit the Sun?",
answers:["Mars","Earth","Venus","Mercury"],
correct:1
},
{
question:"Which planet has the most moons?",
answers:["Mars","Jupiter","Mercury","Venus"],
correct:1
},
{
question:"What is the largest planet in our Solar System?",
answers:["Earth","Saturn","Jupiter","Neptune"],
correct:2
},
{
question:"Which planet is famous for its giant rings?",
answers:["Saturn","Mars","Venus","Earth"],
correct:0
},
{
question:"Which planet is called the Ice Giant?",
answers:["Uranus","Mercury","Earth","Mars"],
correct:0
},
{
question:"Which planet is the second closest to the Sun?",
answers:["Venus","Earth","Mercury","Mars"],
correct:0
},
{
question:"Which planet has the shortest year?",
answers:["Mercury","Earth","Mars","Saturn"],
correct:0
}

];
function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        let j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=[array[j],array[i]];

    }

}

shuffle(questions);

questions.splice(10);

function showQuestion(){

    if(current>=questions.length){

        endQuiz();

        return;

    }

    progressText.textContent=
    "Question "+(current+1)+" / 10";

    const q=questions[current];

    questionText.textContent=q.question;

    answersDiv.innerHTML="";

    q.answers.forEach(function(answer,index){

        const btn=document.createElement("button");

        btn.textContent=answer;

        btn.onclick=function(){

            if(index===q.correct){

                score++;

                scoreText.textContent=
                "⭐ Score: "+score;

            }

            current++;

            showQuestion();

        };

        answersDiv.appendChild(btn);

    });

}

function endQuiz(){

    if(score>best){

        best=score;

        localStorage.setItem("planetBest",best);

    }

    bestText.textContent="🏆 Best: "+best;

    document.getElementById("quizBox").style.display="none";

    result.classList.remove("hidden");

    finalScore.textContent=
    "⭐ Score: "+score+" / 10";

    if(score>=9){

        medal.textContent="🥇 Gold";

    }else if(score>=7){

        medal.textContent="🥈 Silver";

    }else if(score>=5){

        medal.textContent="🥉 Bronze";

    }else{

        medal.textContent="🌟 Keep Practicing";

    }

}

showQuestion();
let timer;

function startTimer() {

    clearInterval(timer);

    timeLeft = 20;

    timerText.textContent = "⏱️ " + timeLeft;

    timer = setInterval(function () {

        timeLeft--;

        timerText.textContent = "⏱️ " + timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            current++;

            showQuestion();

            startTimer();

        }

    }, 1000);

}

const oldShowQuestion = showQuestion;

showQuestion = function () {

    if (current >= questions.length) {

        clearInterval(timer);

        endQuiz();

        return;

    }

    oldShowQuestion();

    startTimer();

};

playAgain.onclick = function () {

    score = 0;
    current = 0;

    scoreText.textContent = "⭐ Score: 0";

    document.getElementById("quizBox").style.display = "block";
    result.classList.add("hidden");

    shuffle(questions);

    questions.splice(10);

    showQuestion();

};