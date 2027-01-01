import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../../schema/user.schema.js';

// ADMIN AUTHENTICATION MIDDLEWARE
// this middlewar checks if the user is authenticated as an admin before allowing access to admin  routes.
const adminAuthMiddleware = async (req, res, next) => {
    try {
        // 1. GET ADMIN TOKEN FROM COOKIE
        //the token is expected to be stored in a cookie named 'hageAdminToken'.
        const token = req.cookies?.hageAdminToken;

        if (!token) {
            return res.status(401).json({
                isSuccess: false,
                message: 'Sorry, authentication is required. Please log in.',
            });
        }

        // 2. VERIFY JWT TOKEN
        // the token is verified using the secret key stored in the environment variable JWT_SECRET
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (
            !decoded ||
            typeof decoded.id !== 'string' ||
            !mongoose.Types.ObjectId.isValid(decoded.id)
        ) {
            return res.status(401).json({
                isSuccess: false,
                message: 'Oops! Your authentication token is invalid.',
            });
        }

        // 3. FIND THE ACCOUNT ASSOCIATED WITH THE TOKEN
        // the user is fetched from the database using the ID from the decoded token
        const admin = await User.findById(decoded.id).select(
            '_id role status isEmailVerified'
        );

        if (!admin) {
            return res.status(401).json({
                isSuccess: false,
                message: 'Sorry, this account could not be authenticated.',
            });
        }

        // 4. CHECK THE TOKEN AND DATABASE ROLES
        // the role from the decoded token and the role from the database are compared to ensure they match and that the user is indeed an admin 
        if (decoded.role !== 'ADMIN' || admin.role !== 'ADMIN') {
            return res.status(403).json({
                isSuccess: false,
                message: 'Oops! You do not have permission to access this resource.',
            });
        }

        // 5. CHECK ACCOUNT STATUS
        // the account status is checked to ensure that the admin account is active before allowing access to admin routes
        if (admin.status !== 'ACTIVE') {
            return res.status(403).json({
                isSuccess: false,
                message: 'Sorry, your admin account is not currently active.',
            });
        }

       
        // 6. ChECK EMAIL VERIFICATION
        if (!admin.isEmailVerified) {
            return res.status(403).json({
                isSuccess: false,
                message: 'Please verify your email before accessing this resource.',
            });
        }

        // 7. ATTACH ADMIN INFORMATION TO REQUEST OBJECT
        // the admin's ID and role are attached to the request object for use in subsequent middleware or controllers
        req.user = {
            id: admin._id.toString(),
            role: admin.role,
        };

        // 8. CONTINUE TO NEXT MIDDLEWARE OR CONTROLLER
        next();

    } catch (error) {

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                isSuccess: false,
                message: 'Your session has expired. Please log in again.',
            });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                isSuccess: false,
                message: 'Oops! Your authentication token is invalid.',
            });
        }

        console.error('Admin Authentication Middleware Error:', error);

        return res.status(500).json({
            isSuccess: false,
            message: 'Oops! Something went wrong during authentication.',
        });
    }
};

export default adminAuthMiddleware;
