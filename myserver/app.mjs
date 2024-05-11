import { default as express } from 'express';
import { default as path } from 'path';

const __dirname = import.meta.dirname;
const PORT = 3000;
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html')
})

import { default as routes } from './routes/routes.mjs';
app.use('/route', routes);

app.use((req, res) => {
    res.status(404)
    res.sendFile(__dirname + '/public/error.html');
})




app.listen(PORT, () => { console.log(`Server Started. Listening on port ${PORT}`) })