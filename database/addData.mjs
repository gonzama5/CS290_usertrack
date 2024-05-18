import { default as mongoose } from "mongoose";
import { default as Flower } from "./models/flowers.mjs";
mongoose.connect("mongodb+srv://mgonz327:gonz123@cluster0.xaomyqz.mongodb.net/FlowersDB?retryWrites=true");

const flowerList = [
    {
        name: "Rose",
        lifeSpan: 5,
        types: ["Old Garden", "Floribunda", "Shrub", "China", "Gallica"],
        regions: [
            { regionName: "Asia", climate: "Warm", avgTemp: 70 },
            { regionName: "Europe", climate: "", avgTemp: 60 },
            { regionName: "North America", climate: "Cold", avgTemp: 20 }
        ],
        seasons: ["Spring", "Fall"]
    },
    {
        name: "Tulip",
        lifeSpan: 9,
        types: ["Darwin Hybrid", "Fosteriana", "Greigii", "Kaufmanniana", "Lily-flowered"],
        regions: [
            { regionName: "Europe", climate: "Warm", avgTemp: 80 },
            { regionName: "North America", climate: "Warm", avgTemp: 80 }
        ],
        seasons: ["Spring"]
    },
    {
        name: "Sunflower",
        lifeSpan: 14,
        types: ["Mammoth", "Ring of Fire", "Teddy Bear", "Soraya"],
        regions: [
            { regionName: "North America", climate: "Cool", avgTemp: 44 },
            { regionName: "South America", climate: "Warm", avgTemp: 82 }
        ],
        seasons: ["Summer", "Fall"]
    },
    {
        name: "Lily",
        lifeSpan: 12,
        types: ["Citronella", "Easter", "Blackberry", "Fire",],
        regions: [
            { regionName: "South Asia", climate: "Cold", avgTemp: -35 },
            { regionName: "North America", climate: "Cool", avgTemp: 65 },
            { regionName: "Europe", climate: "Cool", avgTemp: 58 }
        ],
        seasons: ["Fall", "Summer"]
    }
]

async function loadAllRecords() {
    await Flower.deleteMany();
    console.log("Deleting flowers");

    const flowerRecords = [];

    for (let item of flowerList) {
        const flower = new Flower(item);
        flowerRecords.push(flower);
        await flower.save();
    }

    console.log("Done loading flowers");
    mongoose.disconnect();
}

loadAllRecords();