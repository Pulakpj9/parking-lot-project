import passport from '../services/passport/passport_jwt';

export const passportJWT = passport.authenticate('jwt', { session: false });
