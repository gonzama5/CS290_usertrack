import { default as express } from 'express';
import { default as path } from 'path';
import { default as ejs } from 'ejs';

const __dirname = import.meta.dirname;
const PORT = 3000;
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html')
})

import { default as cardRoutes } from './routes/cards.mjs';
app.use('/route', cardRoutes);

import { default as nameRoutes } from './routes/names.mjs';
app.use('/name', nameRoutes);

app.use((req, res) => {
    res.status(404)
    res.sendFile(__dirname + '/public/error.html');
})

app.listen(PORT, () => { console.log(`Server Started. Listening on port ${PORT}`) })