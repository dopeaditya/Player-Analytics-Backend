import mongoose from 'mongoose'

const playerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        default:18
    },
    team:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true
    },
    subRole:{
        type:String
    },
    matchesPlayed:{
        type:Number,
        default:0
    },
    performance:{
        type:Number,
        default:0
    },
    performanceType:{
         type:String
    },
    sport:{
        type:String
    }

},
{timestamps:true})

const Player = mongoose.model('Player',playerSchema)
export default Player