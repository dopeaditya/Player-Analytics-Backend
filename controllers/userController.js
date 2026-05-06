import User from "../models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

//User register controller
export const register = async(req,res)=>{
    try {
        const {name, email, password} = req.body

        const existUser = await User.findOne({email:email})

        if(existUser){
            return res.status(400).json({message:"User with given email already exists"})
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
                                        name,
                                        email,
                                        password:hashedPassword
        })

        res.status(201).json({
            success:true,
            message:"User Registered Successfully"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:error.message
        })
        
    }
};

//User login
export const login = async(req,res)=>{
    try {
        const {email, password} = req.body
        const secretKey = process.env.SECRET_KEY

        const existUser = await User.findOne({email:email})

        if(!email || !password){
            return res.status(400).json({message:"All Input fields required"})
        }

        if(!existUser){
            return res.status(404).json({message:"User with given email doesn't exist"})
        }

        const isMatch = await bcrypt.compare(password, existUser.password)

        if(!isMatch){
            return res.status(401).json({message:"Invalid Password"})
        }

        const token = await jwt.sign({id:existUser._id, name:existUser.name, role:existUser.role},secretKey,{expiresIn:"1d"});

        res.status(200).json({
            success:true,
            message:"User logged in Successfully",
            token:token,
            user:{
                id:existUser._id,
                role:existUser.role
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
};