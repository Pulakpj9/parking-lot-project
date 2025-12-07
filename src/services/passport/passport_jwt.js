import dotenv from 'dotenv';
dotenv.config();

import { User } from '../../../models';

const passport = require('passport');

const JwtStrategy = require('passport-jwt').Strategy,
  ExtractJwt = require('passport-jwt').ExtractJwt;

let opts = {};

opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.JWT_SECRECT;

export default passport.use(
  new JwtStrategy(opts, async function (jwt_payload, done) {
    console.log(jwt_payload);
    try {
      const user = await User.findOne({
        where: {
          id: jwt_payload.id,
        },
      });

      if (user) {
        console.log(user);
        return done(null, jwt_payload);
      } else {
        console.log(null);
        return done(null, false);
      }
    } catch (error) {
      console.log('error ', error);
    }
  }),
);
