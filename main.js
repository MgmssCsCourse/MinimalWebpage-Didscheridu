// ============================================================
//  main.js  –  Die komplette Logik für den Countdown
// ============================================================
//  Ablauf im Überblick:
//  1. countdown() rechnet die Restzeit aus
//  2. anzeigeAktualisieren() schreibt sie in die HTML-Kacheln
//  3. Das Formular speichert ein neues Event
//  4. Beim Seitenstart wird ein gespeichertes Event geladen
//  5. Ein Timer ruft alles jede Sekunde auf
// ============================================================

// ---------- 1. DIE RECHEN-FUNKTION ----------

// Ziel-Datum und Event-Name (aus dem Formular oder gespeichert)
let zielDatum = null;

// Diese Funktion rechnet aus, wie viel Zeit noch übrig ist.
// Sie bekommt ein Datum (zielDatum) und gibt ein Objekt zurück
// mit Tagen, Stunden, Minuten und Sekunden.
function countdown(zielDatum) {
  // "jetzt" = der aktuelle Zeitpunkt
  const jetzt = new Date();

  // differenz = Millisekunden zwischen jetzt und dem Ziel
  // Beispiel: 3.600.000 ms = 1 Stunde
  const differenz = zielDatum - jetzt;

  // Wenn die Differenz kleiner/gleich 0 ist, ist das Event vorbei
  if (differenz <= 0) {
    return { abgelaufen: true, tage: 0, stunden: 0, minuten: 0, sekunden: 0 };
  }

  // Wir rechnen alles in ganze Sekunden um (Math.floor rundet ab)
  const gesamtSekunden = Math.floor(differenz / 1000);

  // Jetzt zerlegen wir die Sekunden in Tage, Stunden, Minuten, Sekunden:
  return {
    abgelaufen: false,
    tage: Math.floor(gesamtSekunden / 86400),        // 1 Tag = 86400 s
    stunden: Math.floor((gesamtSekunden % 86400) / 3600), // Rest in Stunden
    minuten: Math.floor((gesamtSekunden % 3600) / 60),    // Rest in Minuten
    sekunden: gesamtSekunden % 60                         // letzte Sekunden
  };
}

// ---------- 2. DIE ANZEIGE-FUNKTION ----------

// Schreibt die berechnete Zeit in die Kacheln der HTML-Seite
function anzeigeAktualisieren() {
  // Ohne Ziel-Datum gibt es nichts anzuzeigen -> abbrechen
  if (!zielDatum) return;

  const rest = countdown(zielDatum);
  const fertig = document.getElementById("fertig");

  // Fall 1: Der Countdown ist abgelaufen
  if (rest.abgelaufen) {
    fertig.hidden = false;                       // Meldung zeigen
    document.getElementById("zeit").style.display = "none"; // Kacheln aus
    clearInterval(timer);                         // Timer stoppen
    return;                                       // Nichts mehr machen
  }

  // Fall 2: Es läuft noch -> Zahlen in die Kacheln schreiben
  // textContent ersetzt den Inhalt der HTML-Elemente
  document.getElementById("tage").textContent = rest.tage;
  document.getElementById("stunden").textContent = rest.stunden;
  document.getElementById("minuten").textContent = rest.minuten;
  document.getElementById("sekunden").textContent = rest.sekunden;
}

// ---------- 3. DAS FORMULAR ----------

// Wenn man auf "Speichern" klickt, passiert das hier:
document.getElementById("formular").addEventListener("submit", (e) => {
  e.preventDefault(); // Verhindert, dass die Seite neu lädt

  // Eingaben aus den beiden Feldern lesen
  const name = document.getElementById("eingabe-name").value;
  const datum = document.getElementById("eingabe-datum").value;

  // Ohne Datum können wir nichts starten
  if (!datum) return;

  // Ziel-Datum setzen und Kopfzeile aktualisieren
  zielDatum = new Date(datum);
  document.getElementById("event-name").textContent = name || "Countdown";
  document.getElementById("event-datum").textContent =
    zielDatum.toLocaleString("de-DE"); // z. B. "24.12.2026, 00:00:00"

  // Im Browser speichern, damit es nach dem Neuladen noch da ist
  localStorage.setItem("countdownZiel", datum);
  localStorage.setItem("countdownName", name);

  // Sofort eine erste Anzeige machen (nicht 1 Sekunde warten)
  anzeigeAktualisieren();
});

// ---------- 4. GESPEICHERTES EVENT LADEN ----------

// Diese Zeilen laufen einmal beim Seitenstart:
const gespeichert = localStorage.getItem("countdownZiel");
if (gespeichert) {
  // Es gab ein gespeichertes Event -> wiederherstellen
  zielDatum = new Date(gespeichert);

  const name = localStorage.getItem("countdownName");
  if (name) document.getElementById("event-name").textContent = name;

  document.getElementById("event-datum").textContent =
    zielDatum.toLocaleString("de-DE");
}

// ---------- 5. DER TIMER ----------

// Erste Anzeige sofort beim Start
anzeigeAktualisieren();

// Danach jede Sekunde (1000 ms) erneut aktualisieren
const timer = setInterval(anzeigeAktualisieren, 1000);
