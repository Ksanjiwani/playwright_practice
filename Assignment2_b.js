//Assignment2_b:- Research and implement split function.(split a Name each character)

console.log(" ** Split_Function **");

let userName = "sanjiwani";
let Res = userName.split("");
console.log(Res);

//using a for each loop
console.log(" ** using a for each loop ** ");
Res.forEach(letter =>
{
    console.log(letter);
});