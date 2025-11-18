import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import dotenv from 'dotenv'
dotenv.config();

/**
 * @desc    This middleware acts as a gatekeeper for protected routes.
 * It checks for a valid JSON Web Token in the request headers.
 * If the token is valid, it decodes the user's ID, fetches the user
 * from the database, and attaches the user object to the request (`req.user`).
 * If the token is missing or invalid, it sends a 401 Unauthorized response.
 */
const protect = async (req, res, next) => {
    let token;

    try {
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.id).select('-password');

            // Check if user still exists
            if (!req.user) {
                return res.status(401).json({ message: 'Not authorized, user not found for this token' });
            }
            next();
        } else {
            // If no token is found in the header, deny access
            res.status(401).json({ message: 'Not authorized, no token provided' });
        }
    } catch (err) {
        console.error('Token verification error:', err);
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

export default protect;