import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

const EXPIRATION = "1h"
const REFRESH_EXPIRATION = "30d"

export const tokenService = {
    generate : (payload) => {
        return jwt.sign(payload, env.jwt.secret , {
            expiresIn: EXPIRATION
        })
    },
    compare: (token) => {
        return jwt.verify(token, env.jwt.secret)
    },
    refresh : (payload) => {
        return jwt.sign(payload, env.jwt.refresh , {
            expiresIn: REFRESH_EXPIRATION
        })
    },
    compareRefresh: (token) => {
        return jwt.verify(token, env.jwt.refresh)
    }
}