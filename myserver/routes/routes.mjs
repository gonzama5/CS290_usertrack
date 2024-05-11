import { default as express } from 'express';
import { default as fetch } from 'node-fetch';

const routes = express.Router();

routes.get('/data', async (req, res) => {
    try {
        const response = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php?archetype=Blue-Eyes');
        if (!response.ok) {
            throw new Error(`${response.status} ${response.statusText}`);
        }
        const cards = await response.json();
        res.json(cards);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error' });
    }
});

export default routes;