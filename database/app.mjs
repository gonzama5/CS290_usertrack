import { default as express } from 'express';
import { default as path } from 'path';
import { default as mongoose } from "mongoose";

const __dirname = import.meta.dirname;
const PORT = 3000;
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, 'public')));



app.listen(PORT, () => {
    console.log(
        `Server Started. Listening on port ${PORT} in directory ${__dirname}`
    );
});