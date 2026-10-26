import dotenv from 'dotenv';
dotenv.config();

const dotenv_config = {
    MONGO_URI : process.env.MONGO_URI,
    ACCESS_TOKEN_SECRET : process.env.ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET : process.env.REFRESH_TOKEN_SECRET
}

export default dotenv_config;