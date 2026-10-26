import jwt from 'jsonwebtoken';
import dotenv_config from '../config/dotenv.config.js';


export const generateAccessToken = ({userId, role}) => {
    const accessToken = jwt.sign({userId, role},dotenv_config.ACCESS_TOKEN_SECRET,{expiresIn : "15m"});
    return accessToken;
}

export const readAccessToken = (accessToken) => {
    return jwt.verify(accessToken,dotenv_config.ACCESS_TOKEN_SECRET);
}

export const generateRefreshToken = ({userId, role}) => {
    const refreshToken = jwt.sign({userId, role}, dotenv_config.REFRESH_TOKEN_SECRET, {expiresIn: "7d"});
    return refreshToken;
}

export const readRefreshToken = (refreshToken) => {
    return jwt.verify(refreshToken, dotenv_config.REFRESH_TOKEN_SECRET)
}