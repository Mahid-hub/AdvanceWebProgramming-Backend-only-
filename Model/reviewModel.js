import mongoose from "mongoose";
import reviewDB from "../config/reviewDB.js";

const reviewSchema = new mongoose.Schema({
    reviewerName: {
        type: String,
        require: true
    },
    reviewText: {
        type: String,
        require: true
    },
    country: {
        type: String,
        require: true
    }
});

export const Review = reviewDB.model('Review', reviewSchema);