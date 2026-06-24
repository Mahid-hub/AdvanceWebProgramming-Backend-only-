import { Country } from "../Model/countryModel.js";

export const addCountry = async (req, res) => {
    const data = req.body;
    if (data.length === 0) {
        return res.json({
            status: 'Failure',
            Error: 'No any country in send'
        });
    }

    const countries = await Country.insertMany(data);
    return res.json({
        status: "Success",
        message: "Countries Added",
        data: countries
    });

    const country = await Country.create(data);
    return res.json({
        status: "Success",
        message: "Country Added",
        data: country
    });
}

export const getCountry = async (req, res) => {
    const countries = await Country.find();
    res.json({
        "status": "success",
        "message": "Countries retrieved successfully",
        "data": countries
    });
}

export const updateCountry = async (req, res) => {
    const name = req.params.name;
    const country = await Country.findOne({
        nativeName: name
    });

    if (!country) {
        return res.json({
            status: "ERROR",
            message: "Country not found"
        });
    }
    const updatedCountry = await Country.findOneAndUpdate(
        { nativeName: name },
        { $set: req.body },
        { new: true });

    res.json({
        status: "Success",
        message: "Country Updated",
        data: updatedCountry
    });
}

export const deleteCountry = async (req, res) => {
    const name = req.params.name;
    const country = await Country.findOne(
        { nativeName: name });

    if (!country) {
        return res.json({
            status: "ERROR",
            message: "Country not found"
        });
    }

    const deletedCountry = await Country.findOneAndDelete(
        { nativeName: name },
        { new: true });

    res.json({
        status: "Success",
        message: "Country deleted successfully",
        data: deletedCountry
    });
}

export const searchCountry = async (req, res) => {
    const { name, region, capital, language } = req.query;
    let filter = {};
    if (name) {
        filter.nativeName = name;
    }

    if (language) {
        filter.languages = language;
    }

    if (region) {
        filter.region = region;
    }

    if (capital) {
        filter.capital = capital;
    }

    const result = await Country.find(filter);
    res.json({
        status: "Success",
        Country: result
    });
}