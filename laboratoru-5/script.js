// Sarcina 1: tabloul de obiecte care păstrează studenții
let studenti = [
  { id: 1, nume: "Ana Popescu", grupa: "SI-231", varsta: 19, specialitate: "Securitate informațională", avatar: "👩‍💻" },
  { id: 2, nume: "Mihai Rusu", grupa: "SI-231", varsta: 20, specialitate: "Securitate informațională", avatar: "👨‍💻" },
  { id: 3, nume: "Irina Ciobanu", grupa: "PR-232", varsta: 18, specialitate: "Programare", avatar: "👩‍🎓" },
  { id: 4, nume: "Andrei Munteanu", grupa: "PR-232", varsta: 21, specialitate: "Programare", avatar: "👨‍🎓" },
  // studentul adăugat la Sarcina 1
  { id: 5, nume: "Elena Cojocaru", grupa: "PR-232", varsta: 19, specialitate: "Programare", avatar: "👩‍💻" }
];

let urmatorulId = Math.max(0, ...studenti.map(s => s.id)) + 1;

const lista = document.getElementById("lista");
const numar = document.getElementById("numar");
const formular = document.getElementById("formular");
const eroare = document.getElementById("eroare");

// Creează un element cu o clasă și un text (textContent previne injectarea de HTML)
function element(eticheta, clasa, text) {
  const el = document.createElement(eticheta);
  if (clasa) el.className = clasa;
  if (text !== undefined) el.textContent = text;
  return el;
}

function rand(titlu, valoare, clasa) {
  const div = element("div", "rand");
  div.append(element("span", "", titlu), element("span", clasa, valoare));
  return div;
}

function creeazaCard(student) {
  const card = element("article", "card");

  const antet = element("div", "antet");
  const info = element("div");
  info.append(element("h2", "", student.nume), element("p", "", "Grupa: " + student.grupa));
  antet.append(element("div", "avatar", student.avatar), info);

  const buton = element("button", "sterge", "Șterge");
  buton.addEventListener("click", () => stergeStudent(student.id));

  card.append(
    antet,
    rand("Vârsta", student.varsta + " ani"),
    rand("Specialitatea", student.specialitate),
    rand("Statut", "Înmatriculat", "statut"),
    buton
  );
  return card;
}

// Afișează din nou toată lista
function afiseazaStudenti() {
  lista.replaceChildren(...studenti.map(creeazaCard));
  numar.textContent = studenti.length;

  if (studenti.length === 0) {
    lista.append(element("p", "gol", "Nu există niciun student în listă."));
  }
}

// Sarcina 2: adăugare prin formular
formular.addEventListener("submit", event => {
  event.preventDefault();

  const nume = document.getElementById("nume").value.trim();
  const grupa = document.getElementById("grupa").value.trim();
  const textVarsta = document.getElementById("varsta").value.trim();
  const specialitate = document.getElementById("specialitate").value.trim();
  const avatar = document.getElementById("avatar").value;

  if (!nume || !grupa || !textVarsta || !specialitate || !avatar) {
    eroare.textContent = "Completați toate câmpurile.";
    return;
  }

  const varsta = Number(textVarsta);
  if (!Number.isInteger(varsta) || varsta < 14 || varsta > 100) {
    eroare.textContent = "Vârsta trebuie să fie un număr întreg între 14 și 100.";
    return;
  }

  studenti.push({ id: urmatorulId++, nume, grupa, varsta, specialitate, avatar });
  eroare.textContent = "";
  formular.reset();
  afiseazaStudenti();
});

// Sarcina 3: ștergere după ID
function stergeStudent(id) {
  studenti = studenti.filter(s => s.id !== id);
  afiseazaStudenti();
}

// Sarcina 4: schimbarea proprietăților Flexbox
document.querySelectorAll(".grup[data-prop]").forEach(grup => {
  const butoane = grup.querySelectorAll("button");

  butoane.forEach(buton => {
    buton.addEventListener("click", () => {
      lista.style[grup.dataset.prop] = buton.textContent;
      butoane.forEach(b => b.classList.toggle("activ", b === buton));
    });
  });
});

document.getElementById("gap").addEventListener("input", event => {
  const valoare = event.target.value + "px";
  lista.style.gap = valoare;
  document.getElementById("valoareGap").textContent = valoare;
});

afiseazaStudenti();
