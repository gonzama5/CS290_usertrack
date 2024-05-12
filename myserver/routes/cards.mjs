import { default as express } from 'express';
import { default as fetch } from 'node-fetch';

const routes = express.Router();

routes.get('/cards', async (req, res) => {
    try {
        const response = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php?archetype=Blue-Eyes');
        if (!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`);
        }
        const cardData = await response.json();
        res.render("cards", { cards: cardData.data });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

routes.get('/cards/:frame', async (req, res) => {
    try {
        const frameType = req.params.frame;
        const response = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php?archetype=Blue-Eyes');
        if (!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`);
        }
        const responseData = await response.json();
        const cards = responseData.data;
        const filteredCards = cards.filter(card => card.frameType === frameType);

        res.render("cards", { cards: filteredCards });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

export default routes;