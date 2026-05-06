import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import dotenv from 'dotenv'
dotenv.config()

const secretKey = process.env.SECRET_KEY

export const protect = async(req,res,next)=>{
    try {
        const token = req.header('auth-token')

        if(!token){
            return res.status(404).json({message:"Token not found"})
        }

        const decoded = await jwt.verify(token, secretKey)

        req.user=decoded

        next()
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message})
        
    }
}

export const adminOnly = (req,res,next)=>{
    if(req.user && req.user.role === "admin"){
        next()
    }else{
        return res.status(403).json({message:"Admin only acess"})
    }
}