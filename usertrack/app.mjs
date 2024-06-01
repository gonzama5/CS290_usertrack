import { default as express } from 'express';
import { default as path } from 'path';
import { default as mongoose } from 'mongoose';
import { default as cookieParser } from 'cookie-parser';
import { default as session } from 'express-session';
import { default as credentials } from './dbCredential.mjs';
import { default as MongoDBStore } from 'connect-mongodb-session';

const __dirname = import.meta.dirname;
const PORT = 3000;
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({extended: false}));


//////////////////////////////////////////////////////////////////////////////////////////////

const sessionStore = new MongoDBStore(session)({
    uri: credentials.connection_string,
    collection: "mySessions",
});

sessionStore.on('error', function(error){
    console.log(error);
});

app.use(
    session({
        secret: "123456789",
        cookie: {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24 * 7,
        },
        resave: false,
        saveUninitialized: false,

        store: sessionStore,
    })
);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
import {default as usertrackRouter } from './routes/usertrack.mjs';
app.use('/', usertrackRouter);


////////////////////////////////////////////////////////////////////////////////////

app.get('/favicon.ico', (req, res) => res.status(204));


app.use((req, res) =>{
    res.status(400);
    res.sendFile(__dirname + '/public/error.html');
});

app.listen(PORT, () => {
    console.log(
        `Server Started. Listening on port ${PORT} in directory ${__dirname}`    );
});