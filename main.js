// ===== Countdown-Timer =====

// Ziel-Datum aus dem Speicher laden (null, wenn noch nichts gespeichert ist)
const gespeichert = localStorage.getItem("zielDatum");
const zielDatum = gespeichert ? new Date(gespeichert) : null;

// HTML-Elemente holen
const tageEl = document.getElementById("tage");
const stundenEl = document.getElementById("stunden");
const minutenEl = document.getElementById("minuten");
const sekundenEl = document.getElementById("sekunden");
const fertigMeldung = document.getElementById("fertigMeldung");

// Rechnet die Restzeit bis zum Ziel-Datum aus
function countdown(ziel) {
    const differenz = ziel.getTime() - Date.now();

    if (differenz <= 0) {
        return { fertig: true, tage: 0, stunden: 0, minuten: 0, sekunden: 0 };
    }

    const sekunden = Math.floor(differenz / 1000);
    return {
        fertig: false,
        tage: Math.floor(sekunden / 86400),
        stunden: Math.floor((sekunden % 86400) / 3600),
        minuten: Math.floor((sekunden % 3600) / 60),
        sekunden: sekunden % 60
    };
}

// Schreibt die Restzeit in die Anzeige
function anzeigeAktualisieren() {
    if (!zielDatum) return; // noch kein Event gesetzt

    const rest = countdown(zielDatum);

    if (rest.fertig) {
        fertigMeldung.style.display = "block";
        clearInterval(timer);
        return;
    }

    // zweistellig formatieren (z. B. 05 statt 5)
    tageEl.textContent = rest.tage;
    stundenEl.textContent = String(rest.stunden).padStart(2, "0");
    minutenEl.textContent = String(rest.minuten).padStart(2, "0");
    sekundenEl.textContent = String(rest.sekunden).padStart(2, "0");
}

// Formular: neues Event speichern
document.getElementById("eventFormular").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value;
    const datumWert = document.getElementById("eventDatum").value;

    if (!datumWert) return;

    const datum = new Date(datumWert);
    localStorage.setItem("eventName", name);
    localStorage.setItem("zielDatum", datum.toISOString());

    location.reload(); // Seite neu laden, damit alles frisch startet
});

// Timer jede Sekunde aktualisieren
const timer = setInterval(anzeigeAktualisieren, 1000);
anzeigeAktualisieren(); // sofort beim Laden starten
