let a= Number(prompt("Enter First Number:"));
let b= Number(prompt("Enter Second Number:"));
let c= Number(prompt("Enter Third Number:"));
function greater(){
if(a>b&&a>c){
    return a;
}
else if(b>c){
    return b;
}
else{
    return c;
}}
let ans=document.getElementById("para").innerHTML= "Greatest number is: " + greater();






