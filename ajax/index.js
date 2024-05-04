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

        displayCards(cardData.data);


    } catch (error) {
        console.error(error);
    }
}
fetchData();

function displayCards(cardData) {
    const container = document.querySelector(".container");
    container.style.marginLeft = '10%';
    container.style.marginRight = '10%';

    const title = document.createElement("h1");
    title.textContent = 'Yu Gi Oh! Blue Eye Cards';
    title.style.textAlign = 'center';
    container.appendChild(title);

    cardData.forEach(card => {
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("card");
        cardDiv.innerHTML = ` <h2>Name: ${card.name}</h2>`;
        createimg(card.card_images, cardDiv);
        createTable(card, cardDiv);
        cardDiv.appendChild(priceList(card.card_prices));

        container.appendChild(cardDiv);
    })
}

function createTable(card, container) {
    const table = document.createElement("table");
    table.style.width = '20%';
    table.style.border = '1px solid black';
    table.style.margin = '1%';
    table.style.textAlign = 'center';
    table.classList.add("table-stats");

    const properties = ['id', 'race', 'type'];

    const titleRow = table.insertRow();
    const titleCell = titleRow.insertCell();
    titleCell.textContent = 'Card Information';
    titleCell.colSpan = 2;
    titleCell.style.textAlign = 'center';
    titleCell.style.fontWeight = 'bold';
    titleCell.style.border = '1px solid black';

    properties.forEach(property => {
        const row = table.insertRow();
        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);

        cell1.textContent = property.charAt(0).toUpperCase() + property.slice(1);
        cell2.textContent = card[property];

        cell1.style.border = '1px solid black';
        cell2.style.border = '1px solid black';
    });

    container.appendChild(table);
}

function createimg(cardImages, cardDiv) {
    const imgElement = document.createElement("img");
    imgElement.style.width = '30%';
    imgElement.style.border = '10px solid black';
    imgElement.style.margin = '1%';

    cardImages.forEach(image => {
        imgElement.src = image.image_url;
        cardDiv.appendChild(imgElement);
    });
}

function priceList(prices) {
    const list = document.createElement("ul");
    const title = document.createElement("h3");
    title.textContent = 'Price Information: ';
    list.appendChild(title);

    prices.forEach(price => {
        const amazonItem = document.createElement("li");
        amazonItem.textContent = `Amazon: ${price.amazon_price}`;
        list.appendChild(amazonItem);

        const cardmarketItem = document.createElement("li");
        cardmarketItem.textContent = `Cardmarket: ${price.cardmarket_price}`;
        list.appendChild(cardmarketItem);

        const coolstuffincItem = document.createElement("li");
        coolstuffincItem.textContent = `CoolStuffInc: ${price.coolstuffinc_price}`;
        list.appendChild(coolstuffincItem);

        const ebayItem = document.createElement("li");
        ebayItem.textContent = `eBay: ${price.ebay_price}`;
        list.appendChild(ebayItem);

        const tcgplayerItem = document.createElement("li");
        tcgplayerItem.textContent = `TCGPlayer: ${price.tcgplayer_price}`;
        list.appendChild(tcgplayerItem);
    })

    return list;
}

function RecentRarity(cardSets) {
    const container = document.createElement("div");

    const mostRecent = cardSets[cardsSets.length - 1];
    const title = document.createElement("h3");
    title.textContent = 'Most Recent Rarity';

    const info = document.createElement("p");
    info.textContent = `Set Name: ${mostRecentSet.set_name}, Rarity: ${mostRecentSet.set_rarity}`;
    container.appendChild(info);
}

