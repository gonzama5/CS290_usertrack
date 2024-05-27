import { default as express } from 'express';
const router = express.Router();


import { default as Flower } from "../models/flowers.mjs";

router.get("/", async function (req, res) {
    try {
        let flowerList = await Flower.find();
        res.render("flowers", { flowerList: flowerList })
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.get("/flowers/id/:id", async function (req, res) {
    try {
        let flowerSingle = await Flower.findById(req.params.id);
        res.render("single", { flowerSingle: flowerSingle });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.get("/flowers/create/", async function (req, res) {
    try {
        let flower = new Flower({});
        res.render("flowerForm", { title: "create Flower", flower: flower });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.get("/flowers/update/:id", async function (req, res, next) {
    try {
        let flower = await Flower.findById(req.params.id).exec();
        if (!flower) {
            res.status(404).send('Flower not found');
            return;
        }
        res.render("flowerForm", { title: "Update Flower", flower: flower });
    } catch (err) {
        next();
    }
});

router.post("/flowers/update/:id", async function (req, res, next) {
    try {
        const flowerId = req.params.id;
        let flower = await Flower.findById(flowerId).exec();

        if (!flower) {
            flower = new Flower({
                _id: flowerId,
                name: req.body.name,
                lifeSpan: req.body.lifeSpan,
                types: req.body.types.split(',').map(type => type.trim()),
                regions: [],
                seasons: []
            });
        } else {
            console.log("Step 1: Existing flower:", flower.toObject());

            flower.name = req.body.name;
            flower.lifeSpan = req.body.lifeSpan;
            flower.types = req.body.types.split(',').map(type => type.trim());
        }

        console.log("Step 2: Form data:", req.body);


        flower.regions = [];
        for (let key in req.body) {
            if (key.startsWith('regions[') && key.endsWith('].regionName')) {
                let index = key.match(/\d+/)[0];
                flower.regions.push({
                    regionName: req.body[`regions[${index}].regionName`] || "",
                    climate: req.body[`regions[${index}].climate`] || "",
                    avgTemp: req.body[`regions[${index}].avgTemp`] || ""
                });
            }
        }

        console.log("Step 3: Updated regions:", flower.regions);

        flower.seasons = Array.isArray(req.body['seasons[]']) ? req.body['seasons[]'] : [req.body['seasons[]']];
        flower.seasons = flower.seasons.filter(season => season);

        console.log("Step 4: Updated seasons:", flower.seasons);

        await flower.save();

        console.log("Step 5: Saved flower:", flower.toObject());

        res.redirect(`/flowers/id/${flower._id}`);
    } catch (err) {

        console.error("Error updating flower:", err);
        next(err);
    }
});


export default router;