import { default as mongoose } from "mongoose";
const Schema = mongoose.Schema;

var FlowersSchema = new Schema({
    name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 100
    },
    lifeSpan: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    types: [{
        type: String
    }],
    regions: [{
        regionName: {
            type: String,
            required: true,
            enum: ['Europe', 'Asia', 'North America', 'South America', 'South Asia'],
            minlength: 2,
            maxlength: 100
        },
        climate: {
            type: String,
            enum: ['Cold', 'Cool', 'Warm', 'Hot', '']
        },
        avgTemp: {
            type: Number,
            min: -50,
            max: 100
        }
    }],
    seasons: [{
        type: String,
        enum: ['Spring', 'Summer', 'Fall', 'Winter']
    }]
});

FlowersSchema.virtual("url").get(function () {
    return "/flowers/id/" + this._id;
});

FlowersSchema.virtual("lastType").get(function () {
    let size = this.types.length;
    if (size !== 0) {
        let last = this.types[size - 1];
        return last;
    }
    else {
        throw new Error('no types available');
    }
});

FlowersSchema.virtual("lastRegionName").get(function () {
    let size = this.regions.length;
    if (size !== 0) {
        let last = this.regions[size - 1];
        return last.regionName;
    }
    else {
        throw new Error('no regions available');
    }
});

export default mongoose.model('Flower', FlowersSchema);