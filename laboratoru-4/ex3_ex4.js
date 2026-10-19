// Laboratorul 4 – Exercițiile 3 și 4: Lista de cumpărături

let produse = ["Pâine", "Lapte", "Ouă"];

const inputProdus = document.getElementById("produs");
const zonaLista = document.getElementById("lista");
const mesaj = document.getElementById("mesaj");

// Afișează lista pe pagină (se apelează după fiecare operație)
function afiseazaLista() {
  zonaLista.innerHTML = "";

  if (produse.length === 0) {
    let gol = document.createElement("p");
    gol.className = "gol";
    gol.textContent = "Lista este goală!";
    zonaLista.appendChild(gol);
    return;
  }

  let ul = document.createElement("ul");
  ul.className = "lista-produse";
  produse.forEach(function (produs) {
    let li = document.createElement("li");
    li.textContent = produs;
    ul.appendChild(li);
  });
  zonaLista.appendChild(ul);

  let text = document.createElement("p");
  text.className = "text-lista";
  let cuvant = produse.length === 1 ? " produs" : " produse";
  text.textContent = produse.join(" | ") + "   (" + produse.length + cuvant + ")";
  zonaLista.appendChild(text);
}

// Afișează un mesaj sub câmpul de introducere
function arataMesaj(text, tip) {
  mesaj.textContent = text;
  mesaj.className = "mesaj " + tip;
}

// Citește produsul din input; returnează null dacă câmpul este gol
function citesteProdus() {
  let produs = inputProdus.value.trim();
  if (produs === "") {
    arataMesaj("Introduceți denumirea produsului!", "eroare");
    inputProdus.focus();
    return null;
  }
  return produs;
}

// Exercițiul 3 – adăugare la sfârșit cu push()
function adaugaLaSfarsit() {
  let produs = citesteProdus();
  if (produs === null) return;

  produse.push(produs);
  arataMesaj("„" + produs + "” a fost adăugat la sfârșitul listei.", "succes");
  inputProdus.value = "";
  inputProdus.focus();
  afiseazaLista();
}

// Exercițiul 3 – adăugare la început cu unshift()
function adaugaLaInceput() {
  let produs = citesteProdus();
  if (produs === null) return;

  produse.unshift(produs);
  arataMesaj("„" + produs + "” a fost adăugat la începutul listei.", "succes");
  inputProdus.value = "";
  inputProdus.focus();
  afiseazaLista();
}

// Exercițiul 4 – ștergerea primului element cu shift()
function stergePrimul() {
  if (produse.length === 0) {
    arataMesaj("Lista este goală!", "eroare");
    return;
  }
  let sters = produse.shift();
  arataMesaj("A fost șters primul produs: „" + sters + "”.", "succes");
  afiseazaLista();
}

// Exercițiul 4 – ștergerea ultimului element cu pop()
function stergeUltimul() {
  if (produse.length === 0) {
    arataMesaj("Lista este goală!", "eroare");
    return;
  }
  let sters = produse.pop();
  arataMesaj("A fost șters ultimul produs: „" + sters + "”.", "succes");
  afiseazaLista();
}

document.getElementById("btnSfarsit").addEventListener("click", adaugaLaSfarsit);
document.getElementById("btnInceput").addEventListener("click", adaugaLaInceput);
document.getElementById("btnStergePrimul").addEventListener("click", stergePrimul);
document.getElementById("btnStergeUltimul").addEventListener("click", stergeUltimul);

// Tasta Enter în câmpul de text adaugă produsul la sfârșit
inputProdus.addEventListener("keydown", function (e) {
  if (e.key === "Enter") adaugaLaSfarsit();
});

afiseazaLista();
