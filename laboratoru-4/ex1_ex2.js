// Laboratorul 4 – Exercițiile 1 și 2
// Rezultatele se afișează în consolă cu console.log().
// Pentru comoditate, aceleași rezultate sunt scrise și pe pagină.

// Afișează un mesaj în consolă și îl adaugă în blocul <pre> indicat
function afiseaza(idConsola, eticheta, valoare) {
  console.log(eticheta, valoare);

  let text = Array.isArray(valoare) ? JSON.stringify(valoare) : String(valoare);
  document.getElementById(idConsola).textContent += eticheta + " " + text + "\n";
}

// ===================== Exercițiul 1 – Creează prima listă =====================
console.log("--- Exercițiul 1 ---");

let fructe = ["Măr", "Pară", "Banana", "Portocală", "Kiwi"];

afiseaza("consola1", "Întreaga listă:", fructe);
afiseaza("consola1", "Primul element:", fructe[0]);
afiseaza("consola1", "Ultimul element:", fructe[fructe.length - 1]);
afiseaza("consola1", "Numărul de elemente:", fructe.length);

// ===================== Exercițiul 2 – Adaugă și elimină =======================
console.log("--- Exercițiul 2 ---");

let orase = ["Chișinău", "Bălți", "Cahul"];
afiseaza("consola2", "Lista inițială:", [...orase]);

orase.push("Orhei");          // adaugă la sfârșit
afiseaza("consola2", "După push(\"Orhei\"):", [...orase]);

orase.unshift("Soroca");      // adaugă la început
afiseaza("consola2", "După unshift(\"Soroca\"):", [...orase]);

let eliminatUltimul = orase.pop();   // elimină ultimul element
afiseaza("consola2", "După pop() – s-a eliminat \"" + eliminatUltimul + "\":", [...orase]);

let eliminatPrimul = orase.shift();  // elimină primul element
afiseaza("consola2", "După shift() – s-a eliminat \"" + eliminatPrimul + "\":", [...orase]);

afiseaza("consola2", "Lista finală:", orase);
