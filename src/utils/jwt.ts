import jwt from 'jsonwebtoken';

export const generateAccessToken = (payload : any) => {
    return jwt.sign(payload, 'your_jwt_secret', { expiresIn: '1h' });
}

export const generateRefreshToken = (payload : any) => {
    return jwt.sign(payload, 'your_jwt_refresh_secret', { expiresIn: '7d' });
}