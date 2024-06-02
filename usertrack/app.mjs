import { default as express } from 'express';
import { default as path } from 'path';
import { default as mongoose } from 'mongoose';
import { default as cookieParser } from 'cookie-parser';
import { default as session } from 'express-session';
import { default as MongoDBStore } from 'connect-mongodb-session';

mongoose.connect("mongodb+srv://mgonz327:gonz123@cluster0.xaomyqz.mongodb.net/usertrackDB?retryWrites=true");

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const PORT = 3000;
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

const MongoDBStoreSession = MongoDBStore(session);
const sessionStore = new MongoDBStoreSession({
    uri: "mongodb+srv://mgonz327:gonz123@cluster0.xaomyqz.mongodb.net/usertrackDB?retryWrites=true",
    collection: "mySessions",
    expires: 1000 * 60 * 60 * 24 * 7, 
});

sessionStore.on('error', function(error) {
    console.log(error);
});

app.use(
    session({
        secret: "123456789",
        resave: false,
        saveUninitialized: false,
        store: sessionStore,
        cookie: {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24 * 7,
        },
    })
);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

import usertrackRouter from './routes/usertrack.mjs';
app.use('/', usertrackRouter);

app.get('/favicon.ico', (req, res) => res.status(204));

app.use((req, res) => {
    res.status(400).sendFile(path.join(__dirname, 'public/error.html'));
});

app.listen(PORT, () => {
    console.log(`Server Started. Listening on port ${PORT} in directory ${__dirname}`);
});