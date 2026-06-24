import mongoose from "mongoose";
import userDB from "../config/userDB.js";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    countries: {
        type: [String],
        required: true
    },
});

export const User = userDB.model('User', userSchema);
