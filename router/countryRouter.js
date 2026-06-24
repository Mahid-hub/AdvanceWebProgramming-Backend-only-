import express from 'express';
import { addCountry, getCountry, updateCountry, deleteCountry, searchCountry } from '../controller/countryController.js';
import { validateCapital, validateCurrency, validateFlag, validateLanguage, validateNativeName, validatePopulation, validateRegion, validateSubRegion, validation } from '../middleware/validateMiddleware.js';
export const countryRouter = express.Router();

countryRouter.post("/country", validation, validateNativeName, validatePopulation, validateRegion, validateSubRegion, validateCapital, validateCurrency, validateLanguage, validateFlag, addCountry);
countryRouter.get("/country", validation, getCountry);
countryRouter.patch("/country/:name", validation, updateCountry);
countryRouter.delete("/country/:name", validation, deleteCountry);
countryRouter.get("/country/search", validation, searchCountry); //http://localhost:8000/api/country/search?name=Pakistan