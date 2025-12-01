function openTab(tabName) {
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    document.getElementById(tabName).classList.add('active');

    event.currentTarget.classList.add('active');
}
function calcularNotas() {
    const parcial1 = parseFloat(document.getElementById('parcial1').value);
    const parcial2 = parseFloat(document.getElementById('parcial2').value);
    const parcial3 = parseFloat(document.getElementById('parcial3').value);

    const errorDiv = document.getElementById('error1');
    const resultadosDiv = document.getElementById('resultados1');

    errorDiv.style.display = 'none';
    resultadosDiv.style.display = 'none';

    if (isNaN(parcial1) || isNaN(parcial2) || isNaN(parcial3)) {
        mostrarError('error1', ' Por favor ingrese valores numericos validos para los 3 parciales.');
        return;
    }

    if (parcial1 < 0 || parcial1 > 100 || parcial2 < 0 || parcial2 > 100 || parcial3 < 0 || parcial3 > 100) {
        mostrarError('error1', ' Las notas deben estar entre 0 y 100.');
        return;
    }

    const promedioParciales = (parcial1 + parcial2 + parcial3) / 3;
    const puntajeParciales = promedioParciales * 0.6;

    const rangosCalificacion = [
        { letra: 'A', minimo: 91, rango: '91 - 100' },
        { letra: 'B', minimo: 81, rango: '81 - 90' },
        { letra: 'C', minimo: 71, rango: '71 - 80' },
        { letra: 'D', minimo: 61, rango: '61 - 70' },
        { letra: 'F', minimo: 0, rango: '0 - 60' }
    ];

    const resultados = rangosCalificacion.map(({ letra, minimo, rango }) => {
        const notaNecesaria = (minimo - puntajeParciales) / 0.4;
        const notaMinima = Math.max(0, Math.ceil(notaNecesaria * 100) / 100);
        const esPosible = notaMinima <= 100;

        return {
            letra,
            rango,
            notaMinima: esPosible ? notaMinima : 0,
            esPosible
        };
    });

    document.getElementById('promedioInfo').innerHTML = `
        <p><strong>Promedio de Parciales: ${promedioParciales.toFixed(2)}</strong></p>
        <p>Aporte de parciales (60%): <span style="font-family: 'JetBrains Mono', monospace;">${puntajeParciales.toFixed(2)} puntos</span></p>
    `;

    const tablaBody = document.getElementById('tablaResultados');
    tablaBody.innerHTML = resultados.map(resultado => `
        <tr>
            <td><span class="grade">${resultado.letra}</span></td>
            <td style="font-family: 'JetBrains Mono', monospace;">${resultado.rango}</td>
            <td><span class="score">${resultado.esPosible ? resultado.notaMinima.toFixed(2) : '---'}</span></td>
            <td>
                ${resultado.esPosible 
                    ? '<span class="badge badge-success"> Posible</span>' 
                    : '<span class="badge badge-danger"> Imposible</span>'}
            </td>
        </tr>
    `).join('');

    resultadosDiv.style.display = 'block';
}
function generarMatriz() {
    const valorN = parseInt(document.getElementById('valorN').value);

    const errorDiv = document.getElementById('error2');
    const resultadosDiv = document.getElementById('resultados2');

    errorDiv.style.display = 'none';
    resultadosDiv.style.display = 'none';

    if (isNaN(valorN)) {
        mostrarError('error2', 'Por favor ingrese un valor numerico valido para N.');
        return;
    }

    if (valorN < 2 || valorN > 10) {
        mostrarError('error2', 'El valor de N debe estar entre 2 y 10.');
        return;
    }
    const matriz = [];
    const esquinas = [];

    for (let i = 0; i < valorN; i++) {
        matriz[i] = [];
        for (let j = 0; j < valorN; j++) {

            const esEsquina = (i === 0 && j === 0) || 
                              (i === 0 && j === valorN - 1) || 
                              (i === valorN - 1 && j === 0) || 
                              (i === valorN - 1 && j === valorN - 1);

            if (esEsquina) {
                const valorAleatorio = Math.floor(Math.random() * 100) + 1;
                matriz[i][j] = valorAleatorio;
                esquinas.push(valorAleatorio);
            } else {
                matriz[i][j] = 0;
            }
        }
    }

    const sumaEsquinas = esquinas.reduce((acumulador, valor) => acumulador + valor, 0);

    const matrizContainer = document.getElementById('matrizContainer');
    matrizContainer.style.gridTemplateColumns = `repeat(${valorN}, 50px)`;
    
    let matrizHtml = '';
    for (let i = 0; i < valorN; i++) {
        for (let j = 0; j < valorN; j++) {
            const esEsquina = (i === 0 && j === 0) || 
                              (i === 0 && j === valorN - 1) || 
                              (i === valorN - 1 && j === 0) || 
                              (i === valorN - 1 && j === valorN - 1);
            
            matrizHtml += `<div class="matrix-cell ${esEsquina ? 'corner' : 'zero'}">${matriz[i][j]}</div>`;
        }
    }
    matrizContainer.innerHTML = matrizHtml;

    document.getElementById('valoresEsquinas').innerHTML = esquinas
        .map(valor => `<span class="badge badge-secondary">${valor}</span>`)
        .join('');
    document.getElementById('sumaEsquinas').textContent = sumaEsquinas;
    resultadosDiv.style.display = 'block';
}
function validarNumeros() {
    const numero1 = document.getElementById('numero1').value;
    const numero2 = document.getElementById('numero2').value;

    const errorDiv = document.getElementById('error3');
    const resultadosDiv = document.getElementById('resultados3');


    errorDiv.style.display = 'none';
    resultadosDiv.style.display = 'none';

    if (!numero1 || !numero2 || isNaN(parseInt(numero1)) || isNaN(parseInt(numero2))) {
        mostrarError('error3', 'Por favor ingrese dos numeros enteros validos.');
        return;
    }

    const num1 = Math.abs(parseInt(numero1));
    const num2 = Math.abs(parseInt(numero2));

    const cifras1 = obtenerCifras(num1);
    const cifras2 = obtenerCifras(num2);

    const todasPares = cifras1.every(cifra => cifra % 2 === 0);
    const todasImpares = cifras2.every(cifra => cifra % 2 !== 0);

    document.getElementById('resultado1').innerHTML = `
        <h4>Primer Numero: <span class="number">${num1}</span></h4>
        <p class="digits">Cifras: ${cifras1.join(', ')}</p>
        <div class="status ${todasPares ? 'success' : 'error'}">
            ${todasPares 
                ? 'Solo cifras pares' 
                : 'Contiene cifras impares'}
        </div>
    `;

    document.getElementById('resultado2').innerHTML = `
        <h4>Segundo Número: <span class="number">${num2}</span></h4>
        <p class="digits">Cifras: ${cifras2.join(', ')}</p>
        <div class="status ${todasImpares ? 'success' : 'error'}">
            ${todasImpares 
                ? 'Solo cifras impares' 
                : 'Contiene cifras pares'}
        </div>
    `;

    resultadosDiv.style.display = 'block';
}
function obtenerCifras(numero) {
    return Math.abs(numero).toString().split('').map(Number);
}
function mostrarError(elementId, mensaje) {
    const errorDiv = document.getElementById(elementId);
    errorDiv.textContent = mensaje;
    errorDiv.style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', function() {
    ['parcial1', 'parcial2', 'parcial3'].forEach(id => {
        document.getElementById(id).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calcularNotas();
            }
        });
    });

    document.getElementById('valorN').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generarMatriz();
        }
    });
    ['numero1', 'numero2'].forEach(id => {
        document.getElementById(id).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                validarNumeros();
            }
        });
    });
});
