function decodificar(codigo){
    const valores = {
        '☽' : 1,
        '☾' : 5,
        '♁' : 10,
        '⚕' : 50,
        '⚡' : 100,
    };
    let total = 0;
    for (let i = 0; i < codigo.length; i++){
        let actual = valores[codigo[i]];
        let siguiente = valores[codigo[i + 1]];

        if (siguiente && actual < siguiente){
            total -= actual;
        } else{
            total += actual;
        }
    }
    return total;
}
const input = prompt("Introduce los simnolos magicos del codice: ");
const result = decodificar(input);

if(isNaN(result)) {
    alert("Error comnjuro equivocado: simbolo desconocido.");
}else{
    alert("el valor del conjuro es: " + result);
}


console.log(decodificar("III"));
console.log(decodificar("IV"));
console.log(decodificar("IX"));
console.log(decodificar("LVIII"));
console.log(decodificar("MCMXC"));
console.log(decodificar("MMXXV"));