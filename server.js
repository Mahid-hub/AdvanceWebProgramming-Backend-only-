import 'dotenv/config';
import express from 'express';
import { countryRouter } from './router/countryRouter.js';
import { userRouter } from './router/userRouter.js';
import { reviewRouter } from './router/reviewRouter.js';
import countryDB from './config/countryDB.js';
import userDB from './config/userDB.js';
import reviewDB from './config/reviewDB.js';
import session from "express-session";

const app = express();
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})

app.use(session({
    secret: "Session001",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false
    }
}));

app.use(express.json());
app.use("/api", countryRouter);
app.use("/api", userRouter);
app.use("/api", reviewRouter);
