import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

const EXPIRATION = "1h"

export const tokenService = {
    generate : (payload) => {
        return jwt.sign(payload, env.jwt.secret , {
            expiresIn: EXPIRATION
        })
    },
    compare: (token) => {
        return jwt.verify(token, env.jwt.secret)
    }
}