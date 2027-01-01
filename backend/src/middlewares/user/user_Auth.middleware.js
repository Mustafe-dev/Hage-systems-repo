import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../../schema/user.schema.js';

// USER AUTHENTICATION MIDDLEWARE
// this middleware checks if the user is authenticated before allowing access to protected routes.
const authMiddleware = async (req, res, next) => {
    try {
        // 1. GET USER TOKEN FROM COOKIE
        // the token is expected to be stored in a cookie named 'hageToken'.
        const token = req.cookies?.hageToken;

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

        // 3. FIND USER ACCOUNT
        // the user is fetched from the database using the ID from the decoded token
        const user = await User.findById(decoded.id).select(
            '_id role status isEmailVerified'
        );

        if (!user) {
            return res.status(401).json({
                isSuccess: false,
                message: 'Sorry, this account could not be authenticated.',
            });
        }

        // 4. CHECK THE TOKEN AND DATABASE ROLES
        // the role from the decoded token and the role from the database are compared to ensure they match and that the user is indeed a regular user
        if (decoded.role !== 'USER' || user.role !== 'USER') {
            return res.status(403).json({
                isSuccess: false,
                message: 'Oops! You do not have permission to access this resource.',
            });
        }

        // 5. CHECK ACCOUNT STATUS
        // the account status is checked to ensure that the user account is active before allowing access to protected routes
        if (user.status !== 'ACTIVE') {
            return res.status(403).json({
                isSuccess: false,
                message: 'Sorry, your account is not currently active.',
            });
        }

        // 6. CHECK EMAIL VERIFICATION
        if (!user.isEmailVerified) {
            return res.status(403).json({
                isSuccess: false,
                message: 'Please verify your email before accessing this resource.',
            });
        }

        // 7. ATTACH USER INFORMATION TO REQUEST
        req.user = {
            id: user._id.toString(),
            role: user.role,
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

        console.error('User Authentication Middleware Error:', error);

        return res.status(500).json({
            isSuccess: false,
            message: 'Oops! Something went wrong during authentications.',
        });
    }
};

export default authMiddleware;
