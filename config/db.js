import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({path: './variables.env'});

const config = {
    url: process.env.URL_MONGO,
    opitons: {}
}

export function conectar(){
    return mongoose.connect(config.url, config.opitons);
}

export function desconectar(){
    return mongoose.disconnect();
}