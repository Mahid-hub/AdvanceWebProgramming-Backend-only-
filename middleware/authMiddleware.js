

export const authMiddleware = (req, res, next) => {
    if(req.session.user){
        next()
    }
    else{
        res.json({
            status: "Failure",
            message: "User not login..."
        })
    }
}