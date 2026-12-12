import {Router} from 'express';
import { scheduleNotification} from "../controllers/notifications"

const router = Router()

router.post('/', scheduleNotification)

export default router