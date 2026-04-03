
var quiz = [
    {
        question: "1: What is the correct syntax to declare a variable in JavaScript?",
        opt1: "var variableName;",
        opt2: "let variableName;",
        opt3: "const variableName;",
        opt4: "All of the above",
        answer: "All of the above",
    },
    {
        question: "2: Which of the following is used to create an object in JavaScript?",
        opt1: "{}",
        opt2: "[]",
        opt3: "()",
        opt4: "<>",
        answer: "{}",
    },
    {
        question: "3: Which method is used to parse a string to an integer in JavaScript?",
        opt1: "parseInt()",
        opt2: "parseInteger()",
        opt3: "parseNumber()",
        opt4: "parseFloat()",
        answer: "parseInt()",
    },
    {
        question: "4: What is the output of console.log(typeof null); in JavaScript?",
        opt1: "null",
        opt2: "object",
        opt3: "undefined",
        opt4: "string",
        answer: "object",
    },
    {
        question: "5: Which of the following is a JavaScript framework?",
        opt1: "django",
        opt2: "flask",
        opt3: "angular",
        opt4: "Ruby on Rails",
        answer: "angular",
    },
    {
        question: "6: Which of the following is the correct way to write an array in JavaScript?",
        opt1: 'var colors = "red", "green", "blue";',
        opt2: 'var colors = ["red", "green", "blue"];',
        opt3: 'var colors = (1:"red", 2:"green", 3:"blue");',
        opt4: "var colors = {red, green, blue};",
        answer: 'var colors = ["red", "green", "blue"];',
    },
    {
        question: "7: How do you define a function in JavaScript?",
        opt1: "function myFunction() {}",
        opt2: "def myFunction() {}",
        opt3: "void myFunction() {}",
        opt4: "function : myFunction(){}",
        answer: "function myFunction() {}",
    },
    {
        question: '8: What will be the output of the following code?{console.log("5" + 5);}',
        opt1: "10;",
        opt2: "55",
        opt3: "TypeError",
        opt4: "NaN",
        answer: "55",
    }, {
        question:
            "9: Which array method adds a new element to the end of an array?",
        opt1: "pop()",
        opt2: "push()",
        opt3: "shift()",
        opt4: "unshift()",
        answer: "push()",
    },
    {
        question: "10: How do you check if a variable x is an array in JavaScript?",
        opt1: "if (x.isArray())",
        opt2: "if (Array.isArray(x))",
        opt3: "if (x.instanceOf(Array))",
        opt4: "if (x === array)",
        answer: "if (Array.isArray(x))",
    },
]
var index = 0;
var score = 0
function render() {
    var quizdiv = document.getElementById("quizdiv")


    if (!quiz[index]) {
        quizdiv.innerHTML = `
            <div class="result-box text-center">
            <h2 style="color: #2c3e50;">Quiz Completed!</h2>
            <div class="score-circle">${score} / ${quiz.length}</div>
        </div>`;


        if (score >= 6) {
            Swal.fire({
                title: "Excellent! ",
                text: "You scored " + score + " out of " + quiz.length + ". Great job!",
                icon: "success",
                confirmButtonColor: "#2196f3"
            });
        } else {
            Swal.fire({
                title: "Keep it up! ",
                text: "Your score is " + score + "/" + quiz.length + ". Practice makes perfect!",
                icon: "info",
                confirmButtonColor: "#2196f3"
            });
        }
        return;
    }


    quizdiv.innerHTML = `<p class="question fw-bold">${quiz[index].question}</p>
         <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt1}">${quiz[index].opt1}  </label>
         <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt2}"> ${quiz[index].opt2} </label>
         <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt3}">${quiz[index].opt3}  </label>
         <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt4}"> ${quiz[index].opt4}</label>
         <div class="text-center">
          <button onclick="prev()" class="btn btn-primary w-25 " id="prevBtn" >Previous</button> 
          <button onclick="next()" class="btn btn-primary w-25 " id="next">NEXT</button> </div>`

    if (index === quiz.length - 1) {
        var next = document.getElementById("next")
        next.innerHTML = "Submit"
        next.classList.add("btn-success")

    }


    var prev = document.getElementById("prevBtn");
    if (prev) {
        if (index === 0) {
            prev.style.display = "none";
        } else {
            prev.style.display = "inline-block";
        }

    }
}
function next() {
    var options = document.getElementsByName("option");
    var selected = "";

    for (var i = 0; i < options.length; i++) {
        if (options[i].checked) {
            selected = options[i].value;
        }
    }


    if (!selected) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "please select the answer",
        })
        return;
    }


    if (selected.trim() === quiz[index].answer.trim()) {
        score++;
    }

    index++;
    render();
}


function prev() {
    if (index > 0) {
        index--;

        render();
    }
}

// function login() {
//     var name = document.getElementById("userName").value;
//     var email = document.getElementById("userEmail").value;

//     if (name.trim() === "" || email.trim() === "") {
//         Swal.fire({
//             icon: 'warning',
//             title: 'Khali hai!',
//             text: 'Please enter your Name and Email',
//             confirmButtonColor: '#2196f3'
//         });
//         return;
//     }

//     // Login chhupao aur Quiz dikhao
//     document.getElementById("login-screen").style.display = "none";
//     document.getElementById("quizdiv").style.display = "block";

//     // Aapka purana render function yahan se shuru hoga
//     render(); 
// }

// 1. Ye function page load hote hi login form banaye ga
function showLogin() {
    var loginDiv = document.getElementById("login-screen");
    loginDiv.innerHTML = `
        <h2 class="text-center mb-4" style="color: #2196f3;">Quiz Login</h2>
        <div class="mb-3">
            <label class="form-label fw-bold">Full Name</label>
            <input type="text" id="userName" class="form-control" placeholder="Enter name...">
        </div>
        <div class="mb-3">
            <label class="form-label fw-bold">Email</label>
            <input type="email" id="userEmail" class="form-control" placeholder="abc@gmail.com">
        </div>
        <button onclick="checkAuth()" class="btn btn-primary w-100 py-2 fw-bold">START QUIZ</button>`;
}

// 2. Ye function button dabne par check karega
function checkAuth() {
    var name = document.getElementById("userName").value;
    var email = document.getElementById("userEmail").value;

    if (name.trim() === "" || email.trim() === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Fields Empty!',
            text: 'Please enter your Name and Email',
        });
        return;
    }

    // Login screen ko gayab karo
    document.getElementById("login-screen").style.display = "none";

    // Quiz wale poore wrapper ko dikhao (agar HTML mein wrapper hai)
    var quizWrapper = document.getElementById("quiz-container-wrapper");
    if(quizWrapper) quizWrapper.style.display = "block";

    // Quiz shuru karo
    render(); 
}

// Sab se pehle form dikhao
showLogin();