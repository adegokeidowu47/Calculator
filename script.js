
const Calculator = () => {

    let display = document.getElementById("display");


    const getEqual = () => {
        document.querySelector("#equal").addEventListener("click", function () {

            if (display.value === '') {
                display.value = '';
                return;
            } else if (display.value === '0') {
                display.value = '0';
                return;
            } else if (isNaN(display.value[display.value.length - 1])) {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else if (display.value.includes("/0")) {
                document.getElementById("err-msg").innerHTML = "Cannot divide by zero";
                return;
            } else if (display.value.includes("..") || display.value.includes(".+") || display.value.includes("-.") || display.value.includes(".*") || display.value.includes("./") || display.value.includes("+.") || display.value.includes("-.") || display.value.includes("*.") || display.value.includes("/.")) {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else if (display.value.includes("++") || display.value.includes("--") || display.value.includes("**") || display.value.includes("//") || display.value.includes("+-") || display.value.includes("-+") || display.value.includes("+*") || display.value.includes("*+") || display.value.includes("+/") || display.value.includes("/+") || display.value.includes("-*") || display.value.includes("*-") || display.value.includes("-/") || display.value.includes("/-") || display.value.includes("*/") || display.value.includes("/*")) {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else if (display.value[0] === "*" || display.value[0] === "/" || display.value[0] === "+" || display.value[0] === "-") {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else if (display.value[display.value.length - 1] === ".") {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else if (display.value.includes(" ")) {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else if (display.value.includes("%")) {
                document.getElementById("err-msg").innerHTML = "Enter valid input";
                return;
            } else {
                document.getElementById("err-msg").innerHTML = "";
                display.value = eval(display.value);
            }
        });
    }

    const getNumAndOperator = () => {
        document.querySelectorAll(".number").forEach((item) => {
            item.addEventListener('click', (e) => {
                display.value += e.target.value;
            });
        })
    }

    const getDeleteBtn = () => {
        document.getElementById("deleteBtn").addEventListener('click', () => {
            display.value = display.value.toString().slice(0, -1);
            return;
        });

    }
    const getClearBtn = () => {
        document.getElementById("clearBtn").addEventListener('click', () => {
            display.value = '';
            document.getElementById("err-msg").innerHTML = "";
            return;
        })
    }




    getNumAndOperator();
    getDeleteBtn();
    getClearBtn();
    getEqual();
}

Calculator();

















































// const operation = () => {
//     operator.forEach(btn => btn.onclick = () => {
//         const value = btn.value;
//         display.value += value;
//     })
// }
// operation();


// const multiplyOperator = () => {
//     console.log("Hello");
//     return display.value += value;
// }

// multiplyOperator();

// const dot = document.querySelector("#dot");

// dot.addEventListener("click", ()=>{
//     let d = display.value;
//     const arr = d.split("");
//     if(arr[arr.length -2] === "."){
//         const h = arr.filter(x => x !== ".");
//         console.log(h)
//     }
// })