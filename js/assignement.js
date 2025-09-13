alert("welcome to the website")
const getWelcomeMessage = (name) => {
  return `Welcome, ${name}! We're glad to have you here.`;
};

const multiply = (x,y) => {
    return x * y
} 
console.log(multiply(2,3))
console.log(getWelcomeMessage("Korman"));

const divide = (x,y) => {
    return x / y
} 
console.log(divide(2,3))
//These were all helpful because its easier to pass in names and reuse code if you need to