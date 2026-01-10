//L’utente sceglie pari o dispari:
const sceltaUtente = prompt("Scegli un numero tra pari e dispari");
//L'utente nserisce un numero da 1 a 5:
const numeroUtente = parseInt(prompt("Inserisci un numero da 1 a 5"));

//Uso la funzione per generare un numero randomico da 1 a 5:
function numeroRandom() {
  return Math.floor(Math.random() * 5) + 1;
}
//Uso la funzione per stabilire se un numero è pari o dispari:
function pariOdispari(numero) {
  if (numero % 2 === 0) {
    return "pari";
  } else {
    return "dispari";
  }
}
//Numero random del computer:
const numeroComputer = numeroRandom();
//Sommiamo i due numeri:
const somma = numeroUtente + numeroComputer;
//Verifichiamo con la funzione se la somma dei numeri è pari o dispari:
function risultato() {
  if (somma % 2) {
    return "pari";
  } else {
    return "dispari";
  }
}
//Dichiaro chi ha vinto tra Utente e Computer:
console.log("Numero utente:", numeroUtente);
console.log("Numero computer:", numeroComputer);
console.log("Somma:", somma);

if (risultato === sceltaUtente) {
  console.log("Hai vinto!Complimenti!");
} else {
  console.log("Ha vinto il computer!Mi dispiace :( !");
}
