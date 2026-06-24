import mongoose from "mongoose";

const reviewDB = mongoose.createConnection(process.env.REVIEW_URL);
reviewDB.on('connected', () => { console.log('Review Database Connected...') });
reviewDB.on('error', (err) => { console.log(err) });

export default reviewDB;