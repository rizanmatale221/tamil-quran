async function getAyah() {

    const surah = document.getElementById("surah").value;
    const ayah = document.getElementById("ayah").value;

    if (!surah || !ayah) {
        alert("Please enter Surah and Ayah number");
        return;
    }

    try {

        // Arabic Ayah
        const arabicResponse = await fetch(
            `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/ar.alafasy`
        );

        const arabicData = await arabicResponse.json();

        // Tamil Translation
        const tamilResponse = await fetch(
            `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/ta.tamil`
        );

        const tamilData = await tamilResponse.json();

        document.querySelector(".arabic-text").innerHTML =
            arabicData.data.text;

        document.querySelector(".tamil-text").innerHTML =
            tamilData.data.text;

    } catch (error) {

        document.querySelector(".arabic-text").innerHTML =
            "Ayah not found";

        document.querySelector(".tamil-text").innerHTML =
            "Error fetching data";

        console.error(error);
    }
}