const fs = require('fs');

const salario = 31.25 * 30;
const fgts = salario * 0.09;
const almoco = salario * 0.02;
const total = salario - fgts - almoco;

fs.readFile('clientes.txt', 'utf8', (err, data) => {

    if (err) {
        console.log('Erro ao ler arquivo');
    } else {

        const resultado = 'CLIENTES:\n' + data +
        '\n\nCALCULOS DOS FUNCIONARIOS:\n' +
        'Salario: R$ ' + salario +
        '\nFGTS: R$ ' + fgts +
        '\nAlmoco: R$ ' + almoco +
        '\nSalario final: R$ ' + total;

        fs.writeFile('resultado.txt', resultado, (err) => {
            if (err) {
                console.log('Erro ao salvar');
            } else {
                console.log('Arquivo criado com sucesso');
            }
        });
    }
});
