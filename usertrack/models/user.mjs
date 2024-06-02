import { default as mongoose } from "mongoose";
const Schema = mongoose.Schema;

var userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    choice: {
        type: String,
        required: true
    }
});
const FormData = mongoose.model('FormData', userSchema);

export default FormData;
