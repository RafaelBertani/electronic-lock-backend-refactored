const {Router} = require('express');

const authController = require('../controllers/authControllers');
const { authMiddleware } = require('../middlewares/authMiddleware');

const router = Router();

// Public
router.post('/create', authController.createUser);
router.post('/login', authController.login);

// Protected
// static
router.get('/users', authController.getUsers);
router.post('/lock-actions', authController.lockAction);
router.post('/register', authController.register);
router.post('/join', authController.join);
router.post('/remove-code', authController.removeCode);
router.post('/update-role', authController.updateRole);
// dynamic
router.put('/:email', authController.upload.single('profileImage'), controller.updateUser);
router.delete('/:email', authController.deleteUser);

module.exports = router;