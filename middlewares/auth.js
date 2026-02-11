
export const checkAuth = (req,res,next) =>{
    if(req.session.userId){
        next()
    }
    else{
        res.status(400).json({
            message:"Unauthorized user",
            succes:false,
        })
    }
}
