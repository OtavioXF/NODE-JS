const fs = require('fs');

fs.readFile('clientes.txt', 'utf8', (err, data) => {
    if (err) {
        console.log('Erro ao ler arquivo');
    } else {
        console.log(data);
    }
});
