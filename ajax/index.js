async function fetchData() {
    const url = 'https://db.ygoprodeck.com/api/v7/cardinfo.php?archetype=Blue-Eyes';
    const encoded = encodeURI(url);
    console.log(encoded);

    try {
        const response = await fetch(encoded);
        if (response.status != 200) {
            throw response.status + " " + response.statusText;
        }
        const cardData = await response.json();
        console.log(cardData);

        displayCards(cardData.data)

    } catch (error) {
        console.error(error);
    }
}
fetchData();

function displayCards(cardData) {
    const container = document.querySelector(".container");
    cardData.forEach(card => {
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("card");
        cardDiv.innerHTML = `
        <p>ID: ${card.id}</p>
        <p>Name: ${card.name}</p>
        <p>Type: ${card.type}</p>
        <p>Frame Type: ${card.frameType}</p>
        <p>Description: ${card.desc}</p>`;
        container.appendChild(cardDiv);

    })
}