const {Router} = require('express');

const logController = require('../controllers/logControllers');
const { authMiddleware } = require('../middlewares/authMiddleware');

const router = Router();

// Public
// no public routes

// Protected
router.get('/', authMiddleware, logController.getAllLogs);
router.post('/', authMiddleware, logController.postNewLog);
router.post('/join', authMiddleware, logController.logJoin);
router.post('/reset', authMiddleware, logController.logReset);

module.exports = router;