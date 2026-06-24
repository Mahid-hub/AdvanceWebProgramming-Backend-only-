import { User } from "../Model/userModel.js";
import bcrypt from "bcrypt";

export const createUser = async (req, res) => {
    const { name, email, password, countries } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashPassword, countries });

    return res.json({
        status: "Success",
        message: "User Added",
        data: user
    });
}

export const getUser = async (req, res) => {
    const user = await User.find();
    res.json({
        status: "success",
        data: user
    });
}

export const updateUser = async (req, res) => {
    const userId = req.params.id;
    const user = await User.findOne({ _id: userId });

    if (!user) {
        return res.json({
            status: "ERROR",
            message: "User not found"
        });
    }

    const updatedUser = await User.findOneAndUpdate(
        { _id: userId },
        { $set: req.body },
        { new: true });

    res.json({
        status: "Success",
        data: updatedUser
    });
}

export const deleteUser = async (req, res) => {
    const userId = req.params.id;
    const user = await User.findOne({ _id: userId });
    if (!user) {
        return res.json({
            status: "ERROR",
            message: "User not found"
        });
    }

    const deletedUser = await User.deleteOne({ _id: userId });
    res.json({
        status: "Success",
        message: "User deleted",
        user: deleteUser
    });
}

export const addCountryToUser = async (req, res) => {
    const userId = req.params.id;
    const user = await User.findOne({ _id: userId });
    if (!userId) {
        return res.json({
            status: "ERROR",
            message: "User not found"
        });
    }
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        { $push: { countries: req.body.countries } },
        { new: true }
    );

    res.json({
        status: "Success",
        message: "Country added to user",
        data: updateUser
    });
}


export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
        return res.json({
            status: "Failure",
            error: "User not exist"
        })
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.json({
            status: "Failure",
            error: "Password incorrect"
        })
    }

    req.session.user = user;

    return res.json({
        status: "Success",
        message: "Login Successfully..."
    })
}

export const logout = async (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                status: "Failure",
                message: "Logout failed"
            });
        }
        else {
            res.status(200).json({
                status: "Success",
                message: "Logged out successfully"
            });
        }
    })
}

export const profile = async (req, res) => {
    res.json({
        status: "Success",
        user: req.session.user
    })
}