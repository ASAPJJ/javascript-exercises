const add = function(a,b) {
	return a + b;
};

const subtract = function(a,b) {
	return a - b;
};

const sum = function(numbers) {
	return numbers.reduce((acum, num)=>{
    return acum + num;
  },0)
};

const multiply = function(numbers) {
	return numbers.reduce((acum, num)=>{
    return acum * num;
  },1)
};

const power = function(a ,b) {
  return( a ** b)
};

const factorial = function(n) {
  let total =  1;
	for(let i = n; i>0;i--){
    total = i * total
  }
  return total;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
