import express from 'express';
import { login, logout, test } from './handler';
import { passportJWT } from '../../middleware/authorize';
import { passportLocal } from '../../middleware/authenticate';

const Router = express.Router();

Router.post('/login', passportLocal, login);
Router.get('/test', passportJWT, test);
Router.post('/logout', passportJWT, logout);

export default Router;
