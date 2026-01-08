//Chiedo all’utente di inserire una parola

let parola = prompt("Inserisci una parola:");

//Creo la funzione che mi verificherà se la parola è palindroma:
function isPalindroma(testo) {
  //Rendo le parole tutte in minuscolo:
  testo = testo.toLowerCase();

  //Inverto la parola per leggerla in entrambe le direzioni:
  let testoInverso = testo.split("").reverse().join("");

  //Faccio il confronto tra la parola originale e quella invertita:
  return testo === testoInverso;
}
//Verifico e stampo in console il risultato:
if (isPalindroma(parola)) {
  console.log("La parola è palindroma!");
} else {
  console.log("La parola non è palindroma!");
}
