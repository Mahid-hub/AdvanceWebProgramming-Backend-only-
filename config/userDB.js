import mongoose from "mongoose";

const userDB = mongoose.createConnection(process.env.USER_URL);
userDB.on("connected", () => console.log("User Database Connected..."));
userDB.on("error", (err) => console.log(err));

export default userDB;