import { default as express } from 'express';
import { default as path } from 'path';
import { default as mongoose } from "mongoose";

mongoose.connect("mongodb+srv://mgonz327:gonz123@cluster0.xaomyqz.mongodb.net/FlowersDB?retryWrites=true");

const __dirname = import.meta.dirname;
const PORT = 3000;
const app = express();

app.use(express.urlencoded({ extended: false }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, 'public')));

import { default as flowerRouter } from "./routes/flowerRoutes.mjs";
app.use('/', flowerRouter);

//make the server look and serve routes before trying to serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => {
    res.status(404)
    res.sendFile(__dirname + '/public/error.html');
})

app.listen(PORT, () => {
    console.log(
        `Server Started. Listening on port ${PORT} in directory ${__dirname}`
    );
});