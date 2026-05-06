import express from 'express'
import { adminOnly, protect } from '../middleware/authMiddleware.js'
import { addPlayer, deletePlayer, getPlayerById, getPlayers, updatePlayer } from '../controllers/playerController.js'

const router = express.Router()

//only for admin
router.post("/add", protect, adminOnly, addPlayer)

//for all users
router.get("/all", protect, getPlayers)

//for admin
router.put("/update/:id", protect, adminOnly, updatePlayer)

//for admin
router.delete("/delete/:id", protect, adminOnly, deletePlayer)

//fetch single player
router.get('/getPlayer/:id', protect, getPlayerById)

export default router