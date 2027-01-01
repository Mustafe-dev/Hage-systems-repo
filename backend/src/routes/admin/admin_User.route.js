import {Router} from 'express';

import {
    activateUser,
    deleteUser,
    getAllUsers,
    getUserById,
    suspendUser,
    updateUser,
} from '../../controllers/admin/admin_User.controller.js';

import adminAuthMiddleware from '../../middlewares/admin/admin_Auth.middleware.js';

const router = Router();



// ADMIN USER MANAGEMENT ROUTES.


// PROTECT ALL ADMIN USER MANAGEMENT ROUTES.
router.use(adminAuthMiddleware);


// 1. GET ALL USERS.
// get all user routes from the admin user controller.
router.get('/', getAllUsers);

// 2. GET USER BY ID
// get user by ID route from the admin user controller.
router.get('/:userId', getUserById);

// 3. UPDATE USER
// update user route from the admin user controller.
router.patch('/:userId', updateUser);

// 4. SUSPEND USER
// suspend user route from the admin user controller.
router.patch('/:userId/suspend', suspendUser);

// 5. ACTIVATE USER.
// activate user route from the admin user controller.
router.patch('/:userId/activate', activateUser);

// 6. DELETE USER (SOFT DELETE)
// delete user route from the admin user controller.
router.delete('/:userId', deleteUser);


// ==========================================
// EXPORT ROUTER
// ==========================================
// export the router to be used in other parts of the application.
export default router;
