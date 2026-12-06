import express from 'express'
import { privateRoute } from '../config/passport.js'
import { userControllers } from '../controllers/userControllers.js'
import { handlePhotoUpload } from '../middleware/handlePhoto,.js'
const router = express.Router()


router.post('/register',userControllers.createUser )
router.post('/login',userControllers.login )
router.get('/allUsers',privateRoute, userControllers.allUsers)
router.get('/userArea/:id',privateRoute, userControllers.userArea )
router.put('/userArea/:id',privateRoute, handlePhotoUpload, userControllers.updateUser )
router.delete('/userArea/:id',privateRoute, userControllers.delete )


export default router