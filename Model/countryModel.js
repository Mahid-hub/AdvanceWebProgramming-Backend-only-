import mongoose from "mongoose";
import countryDB from "../config/countryDB.js";

const countrySchema = new mongoose.Schema({
    nativeName: {
        type: String,
        require: true
    },
    population: {
        type: Number,
        require: true
    },
    region: {
        type: String,
        require: true
    },
    subRegion: {
        type: String,
        required: true
    },
    capital: {
        type: String,
        required: true
    },
    currency: {
        type: String,
        required: true
    },
    languages: {
        type: String,
        required: true
    },
    flag: {
        type: String,
        required: true
    },
});

export const Country = countryDB.model('Country', countrySchema);
