
// // var quiz = [
// //     {
// //         question: "1: What is the correct syntax to declare a variable in JavaScript?",
// //         opt1: "var variableName;",
// //         opt2: "let variableName;",
// //         opt3: "const variableName;",
// //         opt4: "All of the above",
// //         answer: "All of the above",
// //     },
// //     {
// //         question: "2: Which of the following is used to create an object in JavaScript?",
// //         opt1: "{}",
// //         opt2: "[]",
// //         opt3: "()",
// //         opt4: "<>",
// //         answer: "{}",
// //     },
// //     {
// //         question: "3: Which method is used to parse a string to an integer in JavaScript?",
// //         opt1: "parseInt()",
// //         opt2: "parseInteger()",
// //         opt3: "parseNumber()",
// //         opt4: "parseFloat()",
// //         answer: "parseInt()",
// //     },
// //     {
// //         question: "4: What is the output of console.log(typeof null); in JavaScript?",
// //         opt1: "null",
// //         opt2: "object",
// //         opt3: "undefined",
// //         opt4: "string",
// //         answer: "object",
// //     },
// //     {
// //         question: "5: Which of the following is a JavaScript framework?",
// //         opt1: "django",
// //         opt2: "flask",
// //         opt3: "angular",
// //         opt4: "Ruby on Rails",
// //         answer: "angular",
// //     },
// //     {
// //         question: "6: Which of the following is the correct way to write an array in JavaScript?",
// //         opt1: 'var colors = "red", "green", "blue";',
// //         opt2: 'var colors = ["red", "green", "blue"];',
// //         opt3: 'var colors = (1:"red", 2:"green", 3:"blue");',
// //         opt4: "var colors = {red, green, blue};",
// //         answer: 'var colors = ["red", "green", "blue"];',
// //     },
// //     {
// //         question: "7: How do you define a function in JavaScript?",
// //         opt1: "function myFunction() {}",
// //         opt2: "def myFunction() {}",
// //         opt3: "void myFunction() {}",
// //         opt4: "function : myFunction(){}",
// //         answer: "function myFunction() {}",
// //     },
// //     {
// //         question: '8: What will be the output of the following code?{console.log("5" + 5);}',
// //         opt1: "10;",
// //         opt2: "55",
// //         opt3: "TypeError",
// //         opt4: "NaN",
// //         answer: "55",
// //     }, {
// //         question:
// //             "9: Which array method adds a new element to the end of an array?",
// //         opt1: "pop()",
// //         opt2: "push()",
// //         opt3: "shift()",
// //         opt4: "unshift()",
// //         answer: "push()",
// //     },
// //     {
// //         question: "10: How do you check if a variable x is an array in JavaScript?",
// //         opt1: "if (x.isArray())",
// //         opt2: "if (Array.isArray(x))",
// //         opt3: "if (x.instanceOf(Array))",
// //         opt4: "if (x === array)",
// //         answer: "if (Array.isArray(x))",
// //     },
// // ]
// // var index = 0;
// // var score = 0
// // function render() {
// //     var quizdiv = document.getElementById("quizdiv")


// //     if (!quiz[index]) {
// //         quizdiv.innerHTML = `
// //             <div class="result-box text-center">
// //             <h2 style="color: #2c3e50;">Quiz Completed!</h2>
// //             <div class="score-circle">${score} / ${quiz.length}</div>
// //         </div>`;


// //         if (score >= 6) {
// //             Swal.fire({
// //                 title: "Excellent! ",
// //                 text: "You scored " + score + " out of " + quiz.length + ". Great job!",
// //                 icon: "success",
// //                 confirmButtonColor: "#2196f3"
// //             });
// //         } else {
// //             Swal.fire({
// //                 title: "Keep it up! ",
// //                 text: "Your score is " + score + "/" + quiz.length + ". Practice makes perfect!",
// //                 icon: "info",
// //                 confirmButtonColor: "#2196f3"
// //             });
// //         }
// //         return;
// //     }


// //     quizdiv.innerHTML = `<p class="question fw-bold">${quiz[index].question}</p>
// //          <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt1}">${quiz[index].opt1}  </label>
// //          <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt2}"> ${quiz[index].opt2} </label>
// //          <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt3}">${quiz[index].opt3}  </label>
// //          <label  class="border-bottom m-2"> <input type="radio" name="option" value="${quiz[index].opt4}"> ${quiz[index].opt4}</label>
// //          <div class="text-center">
// //           <button onclick="prev()" class="btn btn-primary w-25 " id="prevBtn" >Previous</button> 
// //           <button onclick="next()" class="btn btn-primary w-25 " id="next">NEXT</button> </div>`

// //     if (index === quiz.length - 1) {
// //         var next = document.getElementById("next")
// //         next.innerHTML = "Submit"
// //         next.classList.add("btn-success")

// //     }


// //     var prev = document.getElementById("prevBtn");
// //     if (prev) {
// //         if (index === 0) {
// //             prev.style.display = "none";
// //         } else {
// //             prev.style.display = "inline-block";
// //         }

// //     }
// // }
// // function next() {
// //     var options = document.getElementsByName("option");
// //     var selected = "";

// //     for (var i = 0; i < options.length; i++) {
// //         if (options[i].checked) {
// //             selected = options[i].value;
// //         }
// //     }


// //     if (!selected) {
// //         Swal.fire({
// //             icon: "error",
// //             title: "Oops...",
// //             text: "please select the answer",
// //         })
// //         return;
// //     }


// //     if (selected.trim() === quiz[index].answer.trim()) {
// //         score++;
// //     }

// //     index++;
// //     render();
// // }


// // function prev() {
// //     if (index > 0) {
// //         index--;

// //         render();
// //     }
// // }

// // // function login() {
// // //     var name = document.getElementById("userName").value;
// // //     var email = document.getElementById("userEmail").value;

// // //     if (name.trim() === "" || email.trim() === "") {
// // //         Swal.fire({
// // //             icon: 'warning',
// // //             title: 'Khali hai!',
// // //             text: 'Please enter your Name and Email',
// // //             confirmButtonColor: '#2196f3'
// // //         });
// // //         return;
// // //     }

// // //     // Login chhupao aur Quiz dikhao
// // //     document.getElementById("login-screen").style.display = "none";
// // //     document.getElementById("quizdiv").style.display = "block";

// // //     // Aapka purana render function yahan se shuru hoga
// // //     render(); 
// // // }

// // // 1. Ye function page load hote hi login form banaye ga
// // function showLogin() {
// //     var loginDiv = document.getElementById("login-screen");
// //     loginDiv.innerHTML = `
// //         <h2 class="text-center mb-4" style="color: #2196f3;">Quiz Login</h2>
// //         <div class="mb-3">
// //             <label class="form-label fw-bold">Full Name</label>
// //             <input type="text" id="userName" class="form-control" placeholder="Enter name...">
// //         </div>
// //         <div class="mb-3">
// //             <label class="form-label fw-bold">Email</label>
// //             <input type="email" id="userEmail" class="form-control" placeholder="abc@gmail.com">
// //         </div>
// //         <button onclick="checkAuth()" class="btn btn-primary w-100 py-2 fw-bold">START QUIZ</button>`;
// // }

// // // 2. Ye function button dabne par check karega
// // function checkAuth() {
// //     var name = document.getElementById("userName").value;
// //     var email = document.getElementById("userEmail").value;

// //     if (name.trim() === "" || email.trim() === "") {
// //         Swal.fire({
// //             icon: 'warning',
// //             title: 'Fields Empty!',
// //             text: 'Please enter your Name and Email',
// //         });
// //         return;// Yahan se return hona zaroori hai taake agla code na chale
// //     }

// //     // User ka naam safe rakhne ke liye localStorage use karein taake quiz page par dikha sakein
// //     localStorage.setItem("quiz_user_name", name);

// //     // Pop-up window ki configurations (Width, Height aur position screen ke center mein)
// //     var width = 700;
// //     var height = 600;
// //     var left = (screen.width - width) / 2;
// //     var top = (screen.height - height) / 2;

// //     var windowFeatures = `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`;

// //     // quiz.html ko pop-up window mein open karna
// //     window.open("quiz.html", "QuizWindow", windowFeatures);
// // }


// // // Login screen ko gayab karo
// // document.getElementById("login-screen").style.display = "none";

// // // Quiz wale poore wrapper ko dikhao (agar HTML mein wrapper hai)
// // var quizWrapper = document.getElementById("quiz-container-wrapper");
// // if (quizWrapper) quizWrapper.style.display = "block";

// // // Quiz shuru karo
// // render(); 


// // // Sab se pehle form dikhao
// // showLogin();









// var quiz = [
//     {
//         question: "1: What is the correct syntax to declare a variable in JavaScript?",
//         opt1: "var variableName;",
//         opt2: "let variableName;",
//         opt3: "const variableName;",
//         opt4: "All of the above",
//         answer: "All of the above",
//     },
//     {
//         question: "2: Which of the following is used to create an object in JavaScript?",
//         opt1: "{}",
//         opt2: "[]",
//         opt3: "()",
//         opt4: "<>",
//         answer: "{}",
//     },
//     {
//         question: "3: Which method is used to parse a string to an integer in JavaScript?",
//         opt1: "parseInt()",
//         opt2: "parseInteger()",
//         opt3: "parseNumber()",
//         opt4: "parseFloat()",
//         answer: "parseInt()",
//     },
//     {
//         question: "4: What is the output of console.log(typeof null); in JavaScript?",
//         opt1: "null",
//         opt2: "object",
//         opt3: "undefined",
//         opt4: "string",
//         answer: "object",
//     },
//     {
//         question: "5: Which of the following is a JavaScript framework?",
//         opt1: "django",
//         opt2: "flask",
//         opt3: "angular",
//         opt4: "Ruby on Rails",
//         answer: "angular",
//     },
//     {
//         question: "6: Which of the following is the correct way to write an array in JavaScript?",
//         opt1: 'var colors = "red", "green", "blue";',
//         opt2: 'var colors = ["red", "green", "blue"];',
//         opt3: 'var colors = (1:"red", 2:"green", 3:"blue");',
//         opt4: "var colors = {red, green, blue};",
//         answer: 'var colors = ["red", "green", "blue"];',
//     },
//     {
//         question: "7: How do you define a function in JavaScript?",
//         opt1: "function myFunction() {}",
//         opt2: "def myFunction() {}",
//         opt3: "void myFunction() {}",
//         opt4: "function : myFunction(){}",
//         answer: "function myFunction() {}",
//     },
//     {
//         question: '8: What will be the output of the following code?{console.log("5" + 5);}',
//         opt1: "10;",
//         opt2: "55",
//         opt3: "TypeError",
//         opt4: "NaN",
//         answer: "55",
//     }, 
//     {
//         question: "9: Which array method adds a new element to the end of an array?",
//         opt1: "pop()",
//         opt2: "push()",
//         opt3: "shift()",
//         opt4: "unshift()",
//         answer: "push()",
//     },
//     {
//         question: "10: How do you check if a variable x is an array in JavaScript?",
//         opt1: "if (x.isArray())",
//         opt2: "if (Array.isArray(x))",
//         opt3: "if (x.instanceOf(Array))",
//         opt4: "if (x === array)",
//         answer: "if (Array.isArray(x))",
//     }
// ];

// var index = 0;
// var score = 0;

// // --- STEP 1: LOGIN CONTROL (MAIN WINDOW) ---

// // Page load hote hi sirf ye function chalega aur form dikhayega
// function showLogin() {
//     var loginDiv = document.getElementById("login-screen");
//     if (loginDiv) {
//         loginDiv.innerHTML = `
//             <h2 class="text-center mb-4" style="color: #2196f3;">Quiz Login</h2>
//             <div class="mb-3">
//                 <label class="form-label fw-bold">Full Name</label>
//                 <input type="text" id="userName" class="form-control" placeholder="Enter name...">
//             </div>
//             <div class="mb-3">
//                 <label class="form-label fw-bold">Email</label>
//                 <input type="email" id="userEmail" class="form-control" placeholder="abc@gmail.com">
//             </div>
//             <button onclick="checkAuth()" class="btn btn-primary w-100 py-2 fw-bold">START QUIZ</button>`;
//     }
// }

// // User details check karne aur pop-up window open karne ka function
// function checkAuth() {
//     var name = document.getElementById("userName").value;
//     var email = document.getElementById("userEmail").value;

//     if (name.trim() === "" || email.trim() === "") {
//         Swal.fire({
//             icon: 'warning',
//             title: 'Fields Empty!',
//             text: 'Please enter your Name and Email',
//         });
//         return; 
//     }

//     // Local Storage me user ka naam save karna taake quiz window me use ho sake
//     localStorage.setItem("quiz_user_name", name);

//     // Pop-up window ki sizing aur screen ke center me position nikalna
//     var width = 750;
//     var height = 650;
//     var left = (screen.width - width) / 2;
//     var top = (screen.height - height) / 2;
//     var windowFeatures = `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`;

//     // Ek naye blank window/tab ko open karna
//     var quizWindow = window.open("", "QuizWindow", windowFeatures);

//     // Agar pop-up blocker active na ho toh usme HTML inject karna
//     if (quizWindow) {
//         setupQuizWindow(quizWindow);
//     } else {
//         alert("Please allow pop-ups for this website to start the quiz.");
//     }
// }

// // --- STEP 2: POP-UP WINDOW HANDLING ---

// // Is function se hum pop-up window ke andar Bootstrap, SweetAlert aur basic structure dalte hain
// function setupQuizWindow(win) {
//     var userName = localStorage.getItem("quiz_user_name") || "User";
    
//     // Naye window ka document reset aur write karna
//     win.document.write(`
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//             <meta charset="UTF-8">
//             <title>JavaScript Quiz Window</title>
//             <!-- Bootstrap CSS -->
//             <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
//             <style>
//                 body { background-color: #f8f9fa; padding: 30px; font-family: sans-serif; }
//                 .quiz-box { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
//                 .question { font-size: 1.2rem; color: #2c3e50; margin-bottom: 20px; }
//                 label { display: block; padding: 10px; margin-bottom: 10px; background: #f1f3f5; border-radius: 5px; cursor: pointer; transition: 0.2s; }
//                 label:hover { background: #e2e6ea; }
//                 .score-circle { width: 120px; height: 120px; line-height: 120px; border-radius: 50%; background: #2196f3; color: white; font-size: 1.8rem; font-weight: bold; margin: 20px auto; }
//             </style>
//         </head>
//         <body>
//             <div class="container">
//                 <div class="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
//                     <h4 class="text-secondary">JS Core Quiz</h4>
//                     <span class="badge bg-primary fs-6">Candidate: ${userName}</span>
//                 </div>
//                 <div id="popup-quizdiv" class="quiz-box">
//                     <!-- Quiz content dynamic load hoga -->
//                 </div>
//             </div>
            
//             <!-- Scripts inside pop-up -->
//             <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
//         </body>
//         </html>
//     `);
//     win.document.close();

//     // Index aur score ko fresh start dena naye window ke liye
//     index = 0;
//     score = 0;

//     // Pop-up ke andar rendering function inject karna aur trigger karna
//     win.renderQuiz = function() {
//         var quizdiv = win.document.getElementById("popup-quizdiv");
//         if (!quizdiv) return;

//         if (!quiz[index]) {
//             quizdiv.innerHTML = `
//                 <div class="result-box text-center">
//                     <h2 style="color: #2c3e50;">Quiz Completed!</h2>
//                     <div class="score-circle">${score} / ${quiz.length}</div>
//                 </div>`;

//             if (score >= 6) {
//                 win.Swal.fire({
//                     title: "Excellent!",
//                     text: "You scored " + score + " out of " + quiz.length + ". Great job!",
//                     icon: "success",
//                     confirmButtonColor: "#2196f3"
//                 });
//             } else {
//                 win.Swal.fire({
//                     title: "Keep it up!",
//                     text: "Your score is " + score + "/" + quiz.length + ". Practice makes perfect!",
//                     icon: "info",
//                     confirmButtonColor: "#2196f3"
//                 });
//             }
//             return;
//         }

//         quizdiv.innerHTML = `
//             <p class="question fw-bold">${quiz[index].question}</p>
//             <label><input type="radio" name="option" value="${quiz[index].opt1}" class="me-2">${quiz[index].opt1}</label>
//             <label><input type="radio" name="option" value="${quiz[index].opt2}" class="me-2">${quiz[index].opt2}</label>
//             <label><input type="radio" name="option" value="${quiz[index].opt3}" class="me-2">${quiz[index].opt3}</label>
//             <label><input type="radio" name="option" value="${quiz[index].opt4}" class="me-2">${quiz[index].opt4}</label>
//             <div class="text-center mt-4">
//                 <button id="popPrev" class="btn btn-primary w-25 me-2">Previous</button> 
//                 <button id="popNext" class="btn btn-primary w-25">NEXT</button>
//             </div>`;

//         var nextBtn = win.document.getElementById("popNext");
//         var prevBtn = win.document.getElementById("popPrev");

//         if (index === quiz.length - 1) {
//             nextBtn.innerHTML = "Submit";
//             nextBtn.classList.remove("btn-primary");
//             nextBtn.classList.add("btn-success");
//         }

//         if (index === 0) {
//             prevBtn.style.display = "none";
//         } else {
//             prevBtn.style.display = "inline-block";
//         }

//         // Pop-up buttons ke click events ko main window ke logic se jorna
//         nextBtn.onclick = function() {
//             var options = win.document.getElementsByName("option");
//             var selected = "";
//             for (var i = 0; i < options.length; i++) {
//                 if (options[i].checked) selected = options[i].value;
//             }

//             if (!selected) {
//                 win.Swal.fire({ icon: "error", title: "Oops...", text: "Please select an answer!" });
//                 return;
//             }

//             if (selected.trim() === quiz[index].answer.trim()) {
//                 score++;
//             }
//             index++;
//             win.renderQuiz();
//         };

//         prevBtn.onclick = function() {
//             if (index > 0) {
//                 index--;
//                 win.renderQuiz();
//             }
//         };
//     };

//     // Pehli dafa rendering start karein pop-up window me
//     win.renderQuiz();
// }

// // Global area trigger on main page load
// showLogin();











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
    }, 
    {
        question: "9: Which array method adds a new element to the end of an array?",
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
    }
];

var index = 0;
var score = 0;

// --- STEP 1: LOGIN CONTROL (MAIN WINDOW) ---

function showLogin() {
    var loginDiv = document.getElementById("login-screen");
    if (loginDiv) {
        // Form ko block display dena zaroori hai kyunki finish ke baad ye dubara dikhana hai
        loginDiv.style.display = "block"; 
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
}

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

    localStorage.setItem("quiz_user_name", name);

    var width = 750;
    var height = 650;
    var left = (screen.width - width) / 2;
    var top = (screen.height - height) / 2;
    var windowFeatures = `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`;

    var quizWindow = window.open("", "QuizWindow", windowFeatures);

    if (quizWindow) {
        setupQuizWindow(quizWindow);
    } else {
        alert("Please allow pop-ups for this website to start the quiz.");
    }
}

// --- STEP 2: POP-UP WINDOW HANDLING ---

function setupQuizWindow(win) {
    var userName = localStorage.getItem("quiz_user_name") || "User";
    
    win.document.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>JavaScript Quiz Window</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
                body { background-color: #f8f9fa; padding: 30px; font-family: sans-serif; }
                .quiz-box { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
                .question { font-size: 1.2rem; color: #2c3e50; margin-bottom: 20px; }
                label { display: block; padding: 10px; margin-bottom: 10px; background: #f1f3f5; border-radius: 5px; cursor: pointer; transition: 0.2s; }
                label:hover { background: #e2e6ea; }
                .score-circle { width: 120px; height: 120px; line-height: 120px; border-radius: 50%; background: #2196f3; color: white; font-size: 1.8rem; font-weight: bold; margin: 20px auto; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                    <h4 class="text-secondary">JS Core Quiz</h4>
                    <span class="badge bg-primary fs-6">Candidate: ${userName}</span>
                </div>
                <div id="popup-quizdiv" class="quiz-box">
                    <!-- Quiz content dynamic load hoga -->
                </div>
            </div>
            <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
        </body>
        </html>
    `);
    win.document.close();

    // Reset state for new window session
    index = 0;
    score = 0;

    win.renderQuiz = function() {
        var quizdiv = win.document.getElementById("popup-quizdiv");
        if (!quizdiv) return;

        // --- RESULTS SCREEN WITH RESTART AND FINISH BUTTONS ---
        if (!quiz[index]) {
            quizdiv.innerHTML = `
                <div class="result-box text-center">
                    <h2 style="color: #2c3e50;">Quiz Completed!</h2>
                    <div class="score-circle">${score} / ${quiz.length}</div>
                    <div class="mt-4">
                        <button id="btnRestart" class="btn btn-primary px-4 py-2 me-2 fw-bold">Restart Quiz</button>
                        <button id="btnFinish" class="btn btn-danger px-4 py-2 fw-bold">Finish Quiz</button>
                    </div>
                </div>`;

            // SweetAlert Alerts Triggering
            if (score >= 6) {
                win.Swal.fire({
                    title: "Excellent!",
                    text: "You scored " + score + " out of " + quiz.length + ". Great job!",
                    icon: "success",
                    confirmButtonColor: "#2196f3"
                });
            } else {
                win.Swal.fire({
                    title: "Keep it up!",
                    text: "Your score is " + score + "/" + quiz.length + ". Practice makes perfect!",
                    icon: "info",
                    confirmButtonColor: "#2196f3"
                });
            }

            // 1. Restart Quiz Logic (New tab/window ke andar hi refresh ho kar Q1 par le jaye)
            win.document.getElementById("btnRestart").onclick = function() {
                index = 0;
                score = 0;
                win.renderQuiz(); // Dobara render trigger
            };

            // 2. Finish Quiz Logic (Pop up close ho jaye aur main window par login show ho)
            win.document.getElementById("btnFinish").onclick = function() {
                // Main window par dubara login screen ko activate aur fresh karne ke liye
                if (window.opener && !window.opener.closed) {
                    window.opener.showLogin(); 
                }
                win.close(); // Pop-up window close
            };
            return;
        }

        // --- REGULAR QUESTION RENDERING ---
        quizdiv.innerHTML = `
            <p class="question fw-bold">${quiz[index].question}</p>
            <label><input type="radio" name="option" value="${quiz[index].opt1}" class="me-2">${quiz[index].opt1}</label>
            <label><input type="radio" name="option" value="${quiz[index].opt2}" class="me-2">${quiz[index].opt2}</label>
            <label><input type="radio" name="option" value="${quiz[index].opt3}" class="me-2">${quiz[index].opt3}</label>
            <label><input type="radio" name="option" value="${quiz[index].opt4}" class="me-2">${quiz[index].opt4}</label>
            <div class="text-center mt-4">
                <button id="popPrev" class="btn btn-primary w-25 me-2">Previous</button> 
                <button id="popNext" class="btn btn-primary w-25">NEXT</button>
            </div>`;

        var nextBtn = win.document.getElementById("popNext");
        var prevBtn = win.document.getElementById("popPrev");

        if (index === quiz.length - 1) {
            nextBtn.innerHTML = "Submit";
            nextBtn.classList.remove("btn-primary");
            nextBtn.classList.add("btn-success");
        }

        if (index === 0) {
            prevBtn.style.display = "none";
        } else {
            prevBtn.style.display = "inline-block";
        }

        nextBtn.onclick = function() {
            var options = win.document.getElementsByName("option");
            var selected = "";
            for (var i = 0; i < options.length; i++) {
                if (options[i].checked) selected = options[i].value;
            }

            if (!selected) {
                win.Swal.fire({ icon: "error", title: "Oops...", text: "Please select an answer!" });
                return;
            }

            if (selected.trim() === quiz[index].answer.trim()) {
                score++;
            }
            index++;
            win.renderQuiz();
        };

        prevBtn.onclick = function() {
            if (index > 0) {
                index--;
                win.renderQuiz();
            }
        };
    };

    win.renderQuiz();
}

// Global invocation area on load
showLogin();