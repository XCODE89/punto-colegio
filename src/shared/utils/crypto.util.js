import bcrypt from 'bcrypt';

const ROUNDS = 10

export const cryptoService = {
    hashPassword : (password) => {
        return bcrypt.hash(password, ROUNDS)
    },
    comparePassword :(password, hash) => {
        return bcrypt.compare(password, hash)
    } 
}
