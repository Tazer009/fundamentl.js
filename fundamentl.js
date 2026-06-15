const a = 30;
const b = 50;
const total = a + b;
console.log(`sum of a and b is: ${total}`);

const c = 50;
const d = 2;
const calculation = c / d;
console.log(`calculation is: ${calculation}`);

let x = 30;
console.log(`the incement value of x is: ${++x}`);

let y = 40;
let z = `40`;
let value = y == z;
console.log(`calculation is: ${value}`);

let firstName = !0;
let lastName = "matthew";
let isTrue = firstName && lastName;
console.log(`this is the ${isTrue}`);

const userProfile = { 
      isLoggedin: true,
      name:"John Doe",
      age:40,
      email:"johndoe@gmail.com"
}

const greeting = userProfile.isLoggedin ? `Hello ${userProfile.name}` : "PLease login"; 
console.log(greeting)

const checkAge = userProfile.isLoggedin === true && userProfile.age >= 18 ? `You passed the age requirement Welcome ${userProfile.age}` : "You did not pass the age rquirement";
console.log(checkAge)
