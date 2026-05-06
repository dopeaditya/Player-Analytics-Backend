import Player from "../models/Player.js";

export const addPlayer = async(req,res)=>{
    try {
        const {name, age, team, role, matchesPlayed, performance, sport, performanceType, subRole} = req.body

        if(!name || !team || !role || !sport || !performanceType || !subRole){
            return res.status(400).json({message:"Name, Team and Role are required"})
        }

        if(age < 0 || matchesPlayed < 0 || performance < 0){
            return res.status(400).json({message:"Age, Matches Played and Performance cannot be negative"})
        }

        const player = await Player.create({
            name,
            age,
            team,
            role,
            matchesPlayed,
            performance,
            sport,
            performanceType,
            subRole
        })

        res.status(201).json({success:true, message:"Player added successfully",player})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false, message:error.message})
        
    }
}

export const getPlayers = async(req,res)=>{
    try {
        const players = await Player.find().sort({createdAt:-1})

        res.status(200).json({success:true, message:"Players fetched successfully", data:players})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false, message:error.message})
    }
}

export const updatePlayer = async(req,res)=>{
    try {
        const data = req.body
        const playerId = req.params.id 

        const player = await Player.findByIdAndUpdate(playerId, data, {returnDocument:"after"})
        if(!player){
            return res.status(404).json({success:false, message:"Player not found"})
        }
        res.status(200).json({success:true, message:"Player updated successfully", player})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false, message:error.message})
    }
}

export const deletePlayer = async(req,res)=>{
    try {
        const playerId = req.params.id

        const player = await Player.findByIdAndDelete(playerId)
        if(!player){
            return res.status(404).json({success:false, message:"Player not found"})
        }
        res.status(200).json({success:true, message:"Player deleted successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false, message:error.message})
    }
}


//fetch player by id
export const getPlayerById = async(req,res)=>{
    try {
        const playerId = req.params.id

        const player = await Player.findById(playerId)
        if(!player){
            return res.status(404).json({success:false, message:"Player not found"})
        }
        res.status(200).json({success:true, message:"Player fetched successfully", data:player})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false, message:error.message})
    }
}