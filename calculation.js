

        
        function appendvalue(value){
            document.getElementById("display").innerHTML += value;
        }

        function del(){
            var num = document.getElementById("display").innerHTML;
            var newnum = num.slice(0,-1);
            document.getElementById("display").innerHTML = newnum;
        }

        function calculate() {
            let num = document.getElementById("display").innerText;


            if (!/^[0-9+\-*/. ()a-zA-Z]+$/.test(num)) {
                return;
            }

            
           if (num.includes("sqrt(")) {
                num = num.replace(/sqrt\(/g, "Math.sqrt(");
            }
            if (num.includes("sin(")) {
                num = num.replace(/sin\(/g, "Math.sin(");
            }
            if (num.includes("cos(")) {
                num = num.replace(/cos\(/g, "Math.cos(");
            }
            if (num.includes("tan(")) {
                num = num.replace(/tan\(/g, "Math.tan(");
            }
            num = num.replace(/log\(/g, "Math.log10("); 
            num = num.replace(/in\(/g, "Math.log(");

            num = num.replace(/([0-9]+)\^([0-9]+)/g, "Math.pow($1,$2)"); // a^b
            num = num.replace(/x²/g, "**2");
            num = num.replace(/x³/g, "**3");

            if (num.includes("!")) {
        num = num.replace(/([0-9]+)!/g, "factorial($1)");
    }

            if (num.includes("nCr")) {
                num = num.replace(/([0-9]+)nCr([0-9]+)/g, "nCr($1,$2)");
            }
            
            let result = Function("return " + num)();
            document.getElementById('display').innerHTML = result;
        }

        