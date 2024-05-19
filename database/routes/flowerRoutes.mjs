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

export default router;