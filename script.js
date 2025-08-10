let score=0;
        score=1000;
        console.log("Your bill amount bill Rs."+score);
let name = "Balaji"
console.log(name);
let n=Math.floor(Math.random()*name.length)
console.log(name.slice(n,n+1))
// let message = document.getElementById("message");
// message.innerHTML="BALAJI";

function convert(){
    let word=String(document.querySelector("#input").value);
    let result=document.querySelector("#result");
    let pal=word.split("").reverse().join("");
    if (pal==word){
        result.innerHTML=`It is an Palindrome and Palindrome word is : ${pal}`;
    }
    else{
        result.innerHTML=`it is not an Palindrome`
    }
}

// let button=document.querySelector("#button")
// button.addEventListener('click',display)
// function display(){
//     let result=document.querySelector("#result")
//     result.innerHTML="Clicked"
// }

let item={
    name:'Phone',
    price:25000,
    quantity:1
}
console.log(item);

let item1 = new Object();
item1.name='Charger'
item1.price=700
item1.quantity=1

console.log(item1);

function greetconsole(name){
    console.log("hello"+name)
}
function greet(callback){
    callback("Balaji");
}
greet(greetconsole)

let arr=[1,2,3,4,5,5,6,6,7,8,9]
let arr1=new Set(arr)

console.log(arr)
console.log(arr1)

setTimeout(()=>console.log('step1'),4000)
setTimeout(()=>console.log('step2'),2000)
setTimeout(()=>console.log('step3'),1000)
