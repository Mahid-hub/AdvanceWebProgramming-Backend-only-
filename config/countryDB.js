import mongoose from "mongoose";

const countryDB = mongoose.createConnection(process.env.COUNTRY_URL);
countryDB.on("connected", () => console.log("Country Database Connected..."));
countryDB.on("error", (err) => console.log(err));

export default countryDB;