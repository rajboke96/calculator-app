let operandBtns=document.getElementsByClassName("operand-btn")
let operatorBtns=document.getElementsByClassName("operator-btn")
let rBracketBtns=document.getElementsByClassName("rbracket-btn")
// console.log(operandBtns)
// console.log(operatorBtns)
// console.log(rBracketBtns)

let output=document.getElementById("output")
let allClearBtn=document.getElementById("b-ac")
let delBtn=document.getElementById("b-del")

let equalsBtn=document.getElementById("b-equals")

let expr=""

function updateOutput(s){
    output.value=s
}
function updateError(s){
    output.value=''
}

function allClear(f){
    expr=""
    if(f)
        f(expr)
}

function del(f){
    expr=expr.substring(0, expr.length-1)
    if(f)
        f(expr)
}

function addToExpr(val, f){
    expr+=val
    if(f)
        f(expr)
}

function addListeners(){
    // Add Event listeners
    output.addEventListener('blur', function(evt){
        // console.log("Blur!")
        expr=output.value
    })
    allClearBtn.addEventListener('click', function(evt){
        allClear(updateOutput)
    })
    delBtn.addEventListener('click', function(evt){
        del(updateOutput)
    })
    equalsBtn.addEventListener('click', function(evt){
        res=eval_expr(expr)
        updateOutput(res)
    })
    for (let b of operandBtns) {
        // console.log(b)
        b.addEventListener('click', function(evt){
            addToExpr(this.value, updateOutput)
        })
    }
    for (let b of operatorBtns) {
        // console.log(b)
        b.addEventListener('click', function(evt){
            addToExpr(this.value, updateOutput)
        })
    }
    for (let b of rBracketBtns) {
        // console.log(b)
        b.addEventListener('click', function(evt){
            addToExpr(this.value, updateOutput)
        })
    }
}


s="10+2*1/2/2+3*1" 

s="10+2*(1/2/2)+3*1" 

function setup(){
    addListeners()
}
setup()