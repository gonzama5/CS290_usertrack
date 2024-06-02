import {default as express } from 'express';
import {default as FormData} from '../models/user.mjs'

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        let viewCount = req.cookies.viewCount ? parseInt(req.cookies.viewCount) : 0;
        viewCount += 1;

        res.cookie('viewCount', viewCount, { maxAge: 1000 * 60 * 60, httpOnly: true });

        const formDataList = await FormData.find();

        res.render('usertrack', { viewCount, formDataList });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.post('/', async (req, res) => {
    try {
        const { name, choice } = req.body;
        let formData = await FormData.findOne({ name });

        if (formData) {
            formData.choice = choice;
        } else {
            formData = new FormData({ name, choice });
        }

        await formData.save();
        const formDataList = await FormData.find();
        console.log(formData);

        res.render('usertrack', { viewCount: req.cookies.viewCount, formDataList });
    } catch (error) {
        res.status(500).send(error.message);
    }
});
export default router;