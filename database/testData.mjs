import { default as mongoose } from "mongoose";
import { default as Flower } from "./models/flowers.mjs";
mongoose.connect("mongodb+srv://mgonz327:gonz123@cluster0.xaomyqz.mongodb.net/FlowersDB?retryWrites=true");

async function test() {
    try {
        let records_1 = await Flower.find();
        records.forEach(record => {
            console.log(records_1);
        });
    } catch (error) {
        console.error("Error fetching data", error);
    }

    console.log("-----------------------");

    try {
        const records_2 = await Flower.find()
            .sort({ lifeSpan: -1 })
            .exec();

        console.log(records_2);
    } catch (error) {
        console.error("Error while ordering", error);
    }

    console.log("-----------------------");

    try {
        const records_3 = await Flower.find()
            .where('lifeSpan')
            .lt(10)
            .limit(5)
            .skip(0)
            .sort('-lifeSpan')
            .exec();

        console.log(records_3);
    } catch (error) {
        console.error("Error finding less than 10 life span", error);
    }

    mongoose.disconnect();
}

test();