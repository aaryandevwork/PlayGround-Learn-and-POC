import dotenv from 'dotenv';
dotenv.config();

const dotenv_config = {
    MONGO_URI : process.env.MONGO_URI,
}

export default dotenv_config;