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
    container.style.marginLeft = '5%';
    container.style.marginRight = '5%';

    const title = document.createElement("h1");
    title.textContent = 'Yu Gi Oh! Blue Eye Cards';
    title.style.textAlign = 'center';
    container.appendChild(title);

    cardData.forEach(card => {
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("card");

        switch (card.type) {
            case "Spell Card":
                cardDiv.style.backgroundColor = "lightblue";
                break;
            case "Trap Card":
                cardDiv.style.backgroundColor = "#FFB6C1";
                break;
            case "Normal Monster":
            case "Effect Monster":
                cardDiv.style.backgroundColor = "lightcoral";
                break;
            case "Ritual Effect Monster":
                cardDiv.style.backgroundColor = "lightcoral";
                break;
            case "Fusion Monster":
                cardDiv.style.backgroundColor = "#800080";
                break;
            case "Synchro Monster":
                cardDiv.style.backgroundColor = "white";
                break;
            default:
                cardDiv.style.backgroundColor = "lightgray";
        }


        const imgContainer = document.createElement("div");
        imgContainer.classList.add("img-container");

        const infoContainer = document.createElement("div");
        infoContainer.classList.add("info-container");

        cardDiv.appendChild(imgContainer);
        cardDiv.appendChild(infoContainer);

        const nameHeader = document.createElement("h2");
        nameHeader.textContent = card.name;
        infoContainer.appendChild(nameHeader);

        createimg(card.card_images, imgContainer);
        createTable(card, infoContainer);
        infoContainer.appendChild(priceList(card.card_prices));
        infoContainer.appendChild(RecentRarity(card.card_sets));

        container.appendChild(cardDiv);
    });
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
    if (cardImages.length > 0) {
        const imgElement = document.createElement("img");
        imgElement.style.width = '60%';
        imgElement.src = cardImages[0].image_url;
        cardDiv.appendChild(imgElement);
    }
}

function priceList(prices) {
    const container = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = 'Price Information: ';
    container.appendChild(title);

    const list = document.createElement("ul");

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
    });

    container.appendChild(title);
    container.appendChild(list);

    return container;
}

function RecentRarity(cardSets) {
    const container = document.createElement("div");

    const mostRecent = cardSets[cardSets.length - 1];
    const title = document.createElement("h3");
    title.textContent = 'Most Recent Rarity';

    const info = document.createElement("p");
    info.textContent = `Set Name: ${mostRecent.set_name}, Rarity: ${mostRecent.set_rarity}`;

    container.appendChild(title);
    container.appendChild(info);

    return container;
}

async function fetch_by_Name(name) {
    const url = `https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${name}`;
    const encoded = encodeURI(url);
    console.log(encoded);
    try {
        const response = await fetch(url);
        if (response.status !== 200) {
            throw new Error('Failed to fetch data');
        }
        const cardData = await response.json();
        clear();
        displayCards(cardData.data);
    } catch (error) {
        console.error(error);
    }
}

document.getElementById('searchBtn').addEventListener('click', function () {
    const searchVal = document.getElementById('inputField1').value;
    fetch_by_Name(searchVal);
})

function clear() {
    const container = document.querySelector(".container");
    container.innerHTML = "";
}