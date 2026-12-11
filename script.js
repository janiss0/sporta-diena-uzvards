// Piesaistām funkciju pogas klikšķim
document.getElementById('calcButton').addEventListener('click', function() {
    const distance = parseFloat(document.getElementById('distance').value);
    const time = parseFloat(document.getElementById('time').value);
    const resultDiv = document.getElementById('result');

    // Pārbaudām, vai ievadīti derīgi dati
    if (isNaN(distance) || isNaN(time)) {
        resultDiv.textContent = "Lūdzu, ievadi skaitļus abos lauciņos!";
        resultDiv.style.color = "red";
        return;
    }

    // Pārbaude, ja laiks ir 0 vai mazāks
    if (time <= 0) {
        resultDiv.textContent = "Laiks nevar būt nulle!";
        resultDiv.style.color = "red";
        return;
    }

    // Aprēķinām ātrumu v = s / t
    const speed = distance / time;

    // Izvadam rezultātu, noapaļojot līdz 2 zīmēm aiz komata
    resultDiv.textContent = `Vidējais ātrums: ${speed.toFixed(2)} m/s`;
    resultDiv.style.color = "#333";
});
