const {Router} = require('express');

const accessController = require('../controllers/accessControllers');
const utilizationController = require('../controllers/utilizationControllers');
const { authMiddleware } = require('../middlewares/authMiddleware');

const router = Router();

// Public
// no public routes

// Protected
router.get('/status', authMiddleware, utilizationController.getStatus);
router.post('/status', authMiddleware, utilizationController.updateStatus);
router.get('/locks', authMiddleware, utilizationController.getLocks);
router.post('/register', authMiddleware, utilizationController.registerLock);
router.post('/join', authMiddleware, utilizationController.joinLock);
router.get('/invite-code', authMiddleware, utilizationController.getInviteCode);
router.post('/update-email', authMiddleware, utilizationController.updateEmail);
router.post('/remove-user-access', authMiddleware, accessController.removeAccess);
// registrationCode & email moved to body for security
router.delete('/locks/invite', authMiddleware, accessController.inviteUser);
// registrationCode moved to body for security
router.delete('/locks/self-access', authMiddleware, accessController.removeOwnAccess);

module.exports = router;