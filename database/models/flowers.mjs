import { default as mongoose } from "mongoose";
const Schema = mongoose.Schema;

var FlowersSchema = new Schema({
    name: { type: String, required: true },
    lifeSpan: { type: Number, required: true },
    types: [{ type: String }],
    regions: [{
        regionName: { type: String, required: true },
        climate: { type: String },
        avgTemp: { type: Number },
        avgRain: { type: Number },
    }],
    seasons: [{ type: String }]
});

FlowersSchema.virtual("url").get(function () {
    return "/flowers/id/" + this._id;
});

FlowersSchema.virtual("last_type").get(function () {
    let size = this.types.length;
    if (size !== 0) {
        let last = this.types[size - 1];
        return last;
    }
    else {
        throw new Error('no types available');
    }
});


export default mongoose.model('Flowers', FlowersSchema);