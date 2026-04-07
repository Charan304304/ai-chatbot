import express from 'express'
import { getSessions, createSession, deleteSession, renameSession } from '../controllers/sessionController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect)
router.get('/', getSessions)
router.post('/', createSession)
router.delete('/:id', deleteSession)
router.put('/:id', renameSession)

export default router