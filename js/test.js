// const output = document.getElementById('output')
// const h1=document.getElementsByTagName('h1')[0];
// output.innerHTML="Heading - "+h1.innerHTML+"<br/>";

// n=1;
// function doubleNum(){
//     n*=2;
//     console.log(this);
//     this.innerHTML = n;
// }
// let b1=document.getElementById('square-btn');

// b1.addEventListener('click', doubleNum)

count=10
output=document.getElementById('output')
output.innerText="Counter "+count;
function counterUp(){
    count++;
    console.log(count)
    output.innerText="Counter "+count;
}

function f1(){
    let a = 10;
    let f=function(v){
        a=v;
        console.log(a);
    }
    return [a, f]
}
