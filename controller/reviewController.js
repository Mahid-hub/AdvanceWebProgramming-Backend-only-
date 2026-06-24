import { Review } from "../Model/reviewModel.js";


export const addReview = async (req, res) => {
    const data = req.body;
    if (data.length === 0) {
        return res.json({
            status: 'Failure',
            message: 'No review...'
        })
    }

    const review = await Review.create(data);
    return res.json({
        status: 'Success',
        message: 'Review Added',
        review: review
    })
};

export const getReview = async (req, res) => {
    const review = await Review.find();
    res.json({
        status: 'Success',
        reviews: review
    })
}


export const updateReview = async (req, res) => {
    const id = req.params.id;
    const review = await Review.findOne({ _id: id });

    if (!review) {
        return res.json({
            status: "Failure",
            error: "Review not found"
        })
    }

    const updatedReview = await Review.findOneAndUpdate(
        { _id: id },
        { $set: req.body }
    );

    return res.json({
        status: "Success",
        data: "Review updated successfully"
    });
}

export const deleteReview = async (req, res) => {
    const id = req.params.id;
    const review = await Review.deleteOne({ _id: id });
    if (!review) {
        return res.json({
            status: "Failure",
            error: "Review not found"
        })
    }
    return res.json({
        status: "Success",
        message: "Review deleted successfully"
    });
}

export const searchReview = async (req, res) => {
    const name = req.params.name;
    const review = await Review.find({ country: name });
    if (!review) {
        return res.json({
            status: "Failure",
            error: "Country has no review"
        })
    }

    return res.json({
        status: "Success",
        review: review
    });
}