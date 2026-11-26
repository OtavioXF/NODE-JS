const salario = 31.25 * 30;

const fgts = salario * 0.09;

const almoco = salario * 0.02;

const total = salario - fgts - almoco;

console.log('Salário: R$ ' + salario);
console.log('Desconto FGTS: R$ ' + fgts);
console.log('Desconto Almoço: R$ ' + almoco);
console.log('Salário final: R$ ' + total);
