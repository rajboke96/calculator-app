

// BODMAS
// s="1+2-4*5+99"
// s="3-4*5+99"
// s="3-20+99"
// s="-17+119"
// s="82"


// 1+2-4*5+99
// 1+2-20+99
// 3-20+99
// -17-117
// 82

// s="1+2-4*5+(99-28)"

// s="(1+2)-(4*5)+99"

// s="1+2/4*5+99"
// s="(1+(2/4)*5)+99"



// s=a+b
// s=expr1+expr2+...+exprn
// s="10/(2-1)+2-2+3*1"
// s="10/(2-1)+2-2+3*1"

// s="(10/(2-1)+2)-(2+(3*1)"

// s="10/2-1+2-2+3*1"

// s="10+2*1/(2-(2+3*1))"

// put 10 + in stack
// eval 2*1=2
// eval 2/2=1
// push 1- in stack
// put 0+ in stack
// eval 3*1=3


// s1="1+2-4*5+(99-28)"
// s2="1+2-3*4/(2/5*6-3)+12*20"
// 3="1+2-4*5+99"

// first convert expr string to list of operand and operators
// expr_list=get_expr_list(s)
// e.g:
// l=[
//     {type: 'operand', val: 1},
//     {type: 'operator', val: '+', opCal: ''},
//     {type: 'operand', val: 2},
//     {type: 'operand', val: 3},
//     {type: 'operator', val: '*', opCal: ''},
//     {type: 'expr_list', val: [
//         // nested expr
//     ]},
// ]
