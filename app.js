
 // Aufgabe a) Zufälliges Katzenbild laden

document.getElementById("cat-btn").addEventListener("click", async function () {

    // Platzhalter auswählen
    const result = document.getElementById("cat-result");

    // Ladehinweis anzeigen
    result.textContent = "Katzenbild wird geladen...";

    try {
        // API aufrufen
        const response = await fetch(
            "https://api.thecatapi.com/v1/images/search"
        );

        if (!response.ok) {
            throw new Error("API-Anfrage fehlgeschlagen");
        }

        // JSON-Daten auslesen
        const data = await response.json();

        // Bild erstellen
        const image = document.createElement("img");
        image.src = data[0].url;
        image.alt = "Zufälliges Katzenbild";

        // Bild anzeigen
        result.replaceChildren(image);

    } catch (error) {
        result.textContent = "Katzenbild konnte nicht geladen werden.";
        console.error(error);
    }
});
