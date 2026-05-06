import express from 'express'
import { login, register} from '../controllers/userController.js'
import { adminOnly, protect } from '../middleware/authMiddleware.js'


const router = express.Router()

router.post('/register',register)

router.post('/login', login )

router.get('/admin',protect,adminOnly,(req,res)=>{
    res.json({message:"Admin-data"})
})

export default router