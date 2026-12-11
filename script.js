// Piesaistām funkciju pogas klikšķim
document.getElementById('calcButton').addEventListener('click', function() {
    // Iegūstam ievadītās vērtības un pārvēršam tās skaitļos
    const distance = parseFloat(document.getElementById('distance').value);
    const time = parseFloat(document.getElementById('time').value);
    const resultDiv = document.getElementById('result');

    // Pārbaudām, vai ievadīti derīgi dati
    if (isNaN(distance) || isNaN(time)) {
        resultDiv.textContent = "Lūdzu, ievadi skaitļus abos lauciņos!";
        resultDiv.style.color = "red";
        return;
    }

    if (time <= 0) {
        resultDiv.textContent = "Laikam jābūt lielākam par 0!";
        resultDiv.style.color = "red";
        return;
    }

    // Aprēķinām ātrumu v = s / t
    const speed = distance / time;

    // Izvadam rezultātu, noapaļojot līdz 2 zīmēm aiz komata (.toFixed(2))
    resultDiv.textContent = `Vidējais ātrums: ${speed.toFixed(2)} m/s`;
    resultDiv.style.color = "#333";
});
