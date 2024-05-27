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

export default router;