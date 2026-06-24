import validator from "validator";

export const validation = (req, res, next) => {
    try {
        next();
    } catch (err) {
        res.json({
            status: "ERROR",
            message: err.message
        });
    }
}

export const validateNativeName = (req, res, next) => {
    const { nativeName } = req.body;

    if (!nativeName || nativeName.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Native name is required"
        });
    }

    next();
}

export const validatePopulation = (req, res, next) => {
    const { population } = req.body;

    if (typeof population !== "number" || population < 1) {
        return res.status(400).json({
            status: "Failure",
            error: "Population should be greater than 1"
        });
    }

    next();
}

export const validateRegion = (req, res, next) => {
    const { region } = req.body;

    if (!region || region.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Region is required"
        });
    }

    next();
}

export const validateSubRegion = (req, res, next) => {
    const { subRegion } = req.body;

    if (!subRegion || subRegion.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Sub-Region is required"
        });
    }

    next();
}

export const validateCapital = (req, res, next) => {
    const { capital } = req.body;

    if (!capital || capital.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Capital is required"
        });
    }

    next();
}

export const validateCurrency = (req, res, next) => {
    const { currency } = req.body;

    if (!currency || currency.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Currency is required"
        });
    }

    next();
}

export const validateLanguage = (req, res, next) => {
    const { languages } = req.body;

    if (!languages || languages.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Language is required"
        });
    }

    next();
}

export const validateFlag = (req, res, next) => {
    const { flag } = req.body;

    if (!flag) {
        return res.status(400).json({
            status: "Failure",
            error: "Flag is required"
        });
    }

    if (!validator.isURL(flag)) {
        return res.status(400).json({
            status: "Failure",
            error: "Invalid flag format"
        });
    }

    next();
}

export const validateName = (req, res, next) => {
    const { name } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Name is required"
        });
    }

    next();
}

export const validateCountry = (req, res, next) => {
    const { country } = req.body;

    if (!country || country.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Country is required"
        });
    }

    next();

}

export const validateCountries = (req, res, next) => {
    const { countries } = req.body;

    if (!countries || countries.length === 0) {
        return res.status(400).json({
            status: "Failure",
            error: "At least one country is required"
        });
    }

    next();
}

export const validateEmail = (req, res, next) => {

    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            status: "Failure",
            error: "Email is required"
        });
    }

    if (!validator.isEmail(email)) {
        return res.status(400).json({
            status: "Failure",
            error: "Invalid email format"
        });
    }

    next();
};

export const validatePassword = (req, res, next) => {

    const { password } = req.body;

    if (!password) {
        return res.status(400).json({
            status: "Failure",
            error: "Password is required"
        });
    }

    if (!validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 0,
        minUppercase: 0,
        minNumbers: 0,
        minSymbols: 0
    })) {
        return res.status(400).json({
            status: "Failure",
            error: "Password must contain uppercase, lowercase, number, symbol and be at least 8 characters long"
        });
    }

    next();
};

export const validateReviewerName = (req, res, next) => {
    const { reviewerName } = req.body;

    if (!reviewerName || reviewerName.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Reviewer name is required"
        });
    }

    next();
}

export const validateReviewText = (req, res, next) => {
    const { reviewText } = req.body;

    if (!reviewText || reviewText.trim() === "") {
        return res.status(400).json({
            status: "Failure",
            error: "Review text is required"
        });
    }

    next();
}