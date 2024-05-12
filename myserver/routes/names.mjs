import { default as express } from 'express';
import { default as fetch } from 'node-fetch';

const routes = express.Router();

routes.get('/:cardName', async (req, res) => {
    try {
        const cardName = req.params.cardName;
        const response = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php?archetype=Blue-Eyes');
        if (!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`);
        }
        const responseData = await response.json();
        const cards = responseData.data;
        const filteredCards = cards.filter(card => card.name === cardName);

        let cardData = null;
        if (filteredCards.length > 0) {
            cardData = filteredCards[0];
        }

        res.render("names", { card: cardData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

export default routes;