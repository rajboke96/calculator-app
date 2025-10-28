
let operatorsFunMap=new Map([
    ['+', (a, b)=>a+b],
    ['-', (a, b)=>a-b],
    ['/', (a, b)=>a/b],
    ['%', (a, b)=>a%b],
    ['*', (a, b)=>a*b],
    ['**', (a, b)=>a**b],
])
let operatorsPriority=new Map([
['+', 0],
['-', 0],
['/', 1],
['%', 1],
['*', 1],
['**', 2],
])

function pushOperandOperator(operand, operator, exprList){
    if(operand == 'expr') operand=''
    else {
        console.log("Pushing operand: "+operand)
        let num=Number(operand)
        if (Number.isNaN(num)) throw 'Invalid Operand: '+operand
        exprList.push( {type: 'operand', val: num })
    }
    if(operator){
        console.log("Pushing operator: "+operator)
        exprList.push({
            type: 'operator', val: operator, priority: operatorsPriority.get(operator), do: operatorsFunMap.get(operator)
        })
    }
}

function convertToExprList(s){
    let exprList=[]
    let operand=''
    for(let i=0;i<s.length;i++){
        console.log("s["+i+"]: "+s[i])
        let cOperator=s[i]+s[i+1]
        if(operatorsFunMap.has(cOperator)) {
            exprList.push(operand)
            exprList.push(cOperator)
            operand=''
            i+=1 // Move 1 step extra
        } else if(operatorsFunMap.has(s[i])) {
            exprList.push(operand)
            exprList.push(s[i])
            operand=''
        }
        else if(operand && i==s.length-1) exprList.push(operand)
        else{
            operand+=s[i]
        }
    }
    return exprList
}

function parse_expr(s){
    // console.log("expr: "+s)
    let exprList=[]
    let roundBracketStack=[]
    let operand='' // type: 'expr/numeric' for expression/numbers
    try {
        for(let i=0;i<s.length;i++){
            console.log("s["+i+"]: "+s[i])
            if(roundBracketStack.length>0) {
                if(s[i]=='('){
                    // console.log("Pushing '(' to stack!")
                    roundBracketStack.push(i)
                }else if(s[i]==')'){
                    if(roundBracketStack.length > 1){
                        // console.log("Removing inner grp!")
                        roundBracketStack.pop()
                    }else if(roundBracketStack.length==0){
                        throw "Invalid Expression"
                    }else{
                        // console.log("Found outermost ')' poping from stack!")
                        let grpExpr=s.substring(roundBracketStack.pop()+1, i)
                        // console.log("Grp: "+grpExpr)
                        res=parse_expr(grpExpr)
                        operand='expr'
                        // console.log("Pushing expr: ")
                        // console.log(res)
                        exprList.push(res)
                    }
                }
            } else{
                let cOperator=s[i]+s[i+1]
                if(operatorsFunMap.has(cOperator)) {
                    pushOperandOperator(operand, cOperator, exprList)
                    operand=''
                    i+=1 // Move 1 step extra
                    continue
                } else if(operatorsFunMap.has(s[i])) {
                    pushOperandOperator(operand, s[i], exprList)
                    operand=''
                }else if(i==s.length-1){
                    pushOperandOperator(operand, null, exprList)
                    operand=''
                }else{
                    // console.log("Adding: "+s[i])
                    operand+=s[i]
                    // console.log("operand: "+operand)
                }
            }
        }
    } catch (error) {
        throw error
    }
    if(roundBracketStack.length > 0) throw "Invalid Expression"
    return {type:'expr', expr: s, exprList: exprList}
}

function get_operand_grps(exprObj){
    let exprList=exprObj.exprList
    let grpList=[]
    for(let i=0;i<exprList.length;i=i+2){
        if(exprList[i].type=='expr'){
            tempGrpObj=get_operand_grps(exprList[i])
            grp={
                type: 'operandGrp',
                operand: tempGrpObj,
                operator: exprList[i+1]
            }
            grpList.push(grp)
        }else{
            grp={
                operand: exprList[i],
                operator: exprList[i+1]
            }
            grpList.push(grp)
        }
    }
    return {type: 'grp', exprObj: exprObj, grpList: grpList}
}

function eval_expr_grps(grpList){
    // console.log("Evaluating: ")
    // console.log(JSON.stringify(grpList))
    if(grpList.length==0) return 0
    let stk=[]
    stk.push(grpList.shift())
    while(stk.length>0){
        // console.log("Stack Length: "+stk.length)
        // console.log(JSON.stringify(stk))
        let peekGrp=stk[stk.length-1]
        let nextGrp=grpList.shift()
        // console.log("Peek grp: ")
        // console.log(peekGrp)
        // console.log("grp2: ")
        // console.log(nextGrp)
        // console.log(JSON.stringify(nextGrp))
        if(!nextGrp){
            let operand1=peekGrp.operand.val
            if(peekGrp.type=='expr') operand1=eval_expr_grps(peekGrp.operand.grpList)
            return operand1
        }else if(!nextGrp.operator || peekGrp.operator.priority >= nextGrp.operator.priority){
            let operand1=peekGrp.operand.val
            let operand2=nextGrp.operand.val
            if(peekGrp.type=='operandGrp') operand1=eval_expr_grps(peekGrp.operand.grpList)
            if(nextGrp.type == 'operandGrp') operand2=eval_expr_grps(nextGrp.operand.grpList)
            // console.log("Stk: "+stk.length)
            // console.log(JSON.stringify(stk))
            let res=peekGrp.operator.do(operand1, operand2)
            // console.log(operand1+" "+peekGrp.operator.val+" "+operand2+"="+res)
            newGrp={
                operand: {
                    type: 'operand', val: res
                },
                operator: nextGrp.operator
            }
            // console.log("New grp: ")
            // console.log(newGrp)
            poped=stk.pop() // Removing Peek element
            // console.log("Poped grp: ")
            // console.log(poped)
            if(newGrp.operator) stk.push(newGrp)
            else grpList.unshift(newGrp)
        } else stk.push(nextGrp)
    }
    // console.log("Returning: "+grpList[0].operand.val)
    return grpList[0].operand.val
}

function eval_expr(s){
    let exprObj=parse_expr(s)
    let grpObj=get_operand_grps(exprObj)
    let res=eval_expr_grps(grpObj.grpList)
    return res
}