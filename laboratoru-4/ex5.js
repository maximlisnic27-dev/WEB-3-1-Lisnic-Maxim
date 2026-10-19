// Laboratorul 4 – Exercițiul 5: Catalog electronic al elevilor

let elevi = [
  { nume: "Popescu Ana", varsta: 17, nota: 9 },
  { nume: "Rusu Mihai", varsta: 18, nota: 8 },
  { nume: "Ciobanu Maria", varsta: 17, nota: 10 }
];

// Compară două nume fără a ține cont de majuscule și de spațiile de la capete
function acelasiNume(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

function arataMesaj(id, text, tip) {
  let element = document.getElementById(id);
  element.textContent = text;
  element.className = "mesaj " + tip;
}

// 1. Afișarea catalogului (forEach) + 5. Numărul de elevi (length)
function afiseazaElevi() {
  document.getElementById("numarElevi").textContent = "Număr de elevi: " + elevi.length;

  let catalog = document.getElementById("catalog");
  catalog.innerHTML = "";

  if (elevi.length === 0) {
    let li = document.createElement("li");
    li.textContent = "Catalogul este gol.";
    catalog.appendChild(li);
    return;
  }

  elevi.forEach(function (elev, index) {
    let li = document.createElement("li");

    let nr = document.createElement("span");
    nr.className = "nr";
    nr.textContent = index + 1;

    let info = document.createElement("div");
    let nume = document.createElement("div");
    nume.className = "nume";
    nume.textContent = elev.nume;
    let detalii = document.createElement("div");
    detalii.className = "detalii";
    detalii.textContent = "Vârsta: " + elev.varsta + "  ·  Nota: " + elev.nota;

    info.appendChild(nume);
    info.appendChild(detalii);
    li.appendChild(nr);
    li.appendChild(info);
    catalog.appendChild(li);
  });
}

// 2. Adăugarea unui elev (push)
function adaugaElev() {
  let nume = document.getElementById("nume").value.trim();
  let varsta = Number(document.getElementById("varsta").value);
  let nota = Number(document.getElementById("nota").value);

  // validarea datelor introduse
  if (nume === "") {
    arataMesaj("mesajAdauga", "Introduceți numele elevului!", "eroare");
    return;
  }
  if (!Number.isInteger(varsta) || varsta < 5 || varsta > 100) {
    arataMesaj("mesajAdauga", "Vârsta trebuie să fie un număr întreg între 5 și 100!", "eroare");
    return;
  }
  if (!Number.isInteger(nota) || nota < 1 || nota > 10) {
    arataMesaj("mesajAdauga", "Nota trebuie să fie un număr întreg între 1 și 10!", "eroare");
    return;
  }
  if (elevi.find(function (e) { return acelasiNume(e.nume, nume); })) {
    arataMesaj("mesajAdauga", "Elevul „" + nume + "” există deja în catalog!", "eroare");
    return;
  }

  let elevNou = {
    nume: nume,
    varsta: varsta,
    nota: nota
  };

  elevi.push(elevNou);

  arataMesaj("mesajAdauga", "Elevul „" + nume + "” a fost adăugat.", "succes");
  document.getElementById("nume").value = "";
  document.getElementById("varsta").value = "";
  document.getElementById("nota").value = "";
  afiseazaElevi();
}

// 3. Ștergerea unui elev (căutare după nume + splice)
function stergeElev() {
  let nume = document.getElementById("numeSters").value.trim();
  if (nume === "") {
    arataMesaj("mesajSterge", "Introduceți numele elevului!", "eroare");
    return;
  }

  let pozitie = elevi.findIndex(function (elev) {
    return acelasiNume(elev.nume, nume);
  });

  if (pozitie === -1) {
    arataMesaj("mesajSterge", "Elevul nu a fost găsit!", "eroare");
    return;
  }

  let sters = elevi.splice(pozitie, 1)[0];
  arataMesaj("mesajSterge", "Elevul „" + sters.nume + "” a fost șters din catalog.", "succes");
  document.getElementById("numeSters").value = "";
  afiseazaElevi();
}

// 4. Căutarea unui elev (find)
function cautaElev() {
  let nume = document.getElementById("numeCautat").value.trim();
  let rezultat = document.getElementById("rezultatCautare");
  rezultat.innerHTML = "";

  let elev = elevi.find(function (e) {
    return acelasiNume(e.nume, nume);
  });

  if (nume !== "" && elev) {
    rezultat.className = "rezultat-cautare gasit";
    let linii = ["Elev găsit!", "", "Nume: " + elev.nume, "Vârsta: " + elev.varsta, "Nota: " + elev.nota];
    linii.forEach(function (text, i) {
      let p = document.createElement("div");
      p.textContent = text || " ";
      if (i === 0) p.style.fontWeight = "700";
      rezultat.appendChild(p);
    });
  } else {
    rezultat.className = "rezultat-cautare negasit";
    rezultat.textContent = "Elevul nu a fost găsit!";
  }
}

document.getElementById("btnAdauga").addEventListener("click", adaugaElev);
document.getElementById("btnSterge").addEventListener("click", stergeElev);
document.getElementById("btnCauta").addEventListener("click", cautaElev);

// Tasta Enter declanșează butonul corespunzător fiecărui câmp
["nume", "varsta", "nota"].forEach(function (id) {
  document.getElementById(id).addEventListener("keydown", function (e) {
    if (e.key === "Enter") adaugaElev();
  });
});
document.getElementById("numeSters").addEventListener("keydown", function (e) {
  if (e.key === "Enter") stergeElev();
});
document.getElementById("numeCautat").addEventListener("keydown", function (e) {
  if (e.key === "Enter") cautaElev();
});

// La încărcarea paginii se afișează catalogul
afiseazaElevi();
