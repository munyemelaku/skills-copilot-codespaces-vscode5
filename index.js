const calculator = require('./calculator');

function main() {
  console.log('Welcome to the Skills Calculator App!');
  console.log('=====================================\n');
  
  const a = 10;
  const b = 5;
  
  console.log(`Number 1: ${a}`);
  console.log(`Number 2: ${b}\n`);
  
  console.log(`Addition: ${a} + ${b} = ${calculator.add(a, b)}`);
  console.log(`Subtraction: ${a} - ${b} = ${calculator.subtract(a, b)}`);
  console.log(`Multiplication: ${a} * ${b} = ${calculator.multiply(a, b)}`);
  console.log(`Division: ${a} / ${b} = ${calculator.divide(a, b)}`);
}

if (require.main === module) {
  main();
}

module.exports = { main };
