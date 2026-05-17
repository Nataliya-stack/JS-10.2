const resultado = document.getElementById("resultado");

const arrayNumeros = [];
for (let i = 100; i >= 0; i -= 2) {
  arrayNumeros.push(i);
}

resultado.textContent = arrayNumeros.join(", ");