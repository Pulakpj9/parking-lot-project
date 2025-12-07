import passport from '../services/passport/passport_local';

export const passportLocal = passport.authenticate('local');
