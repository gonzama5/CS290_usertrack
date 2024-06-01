import { default as mongoose } from "mongoose";
const Schema = mongoose.Schema;

var userSchema = new Schema({
    name:{
        type: String,
    },
    counter:{
        type: Number,
    }
});

export default mongoose.model("User", userSchema);
