
function areaOfCircle(r) {
  return Math.PI * r ** 2;
}
console.log(areaOfCircle(5));  // ~78.54


function simplePassword() {
  let pin = '';
  for (let i = 0; i < 8; i++) {
    pin += Math.floor(Math.random() * 10);
  }
  return pin;
}

console.log(simplePassword());

function tax(price){
   return price * 1.07812
}

console.log(tax(500))