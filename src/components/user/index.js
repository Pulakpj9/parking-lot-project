import express from 'express';
import { addUser, listAllUser, listByIdUser, updateUser } from './handler';
import { passportJWT } from '../../middleware/authorize';

const Router = express.Router();

Router.post('/add', passportJWT, addUser);
Router.get('/listAll', passportJWT, listAllUser);
Router.get('/list', passportJWT, listByIdUser);
Router.put('/update', passportJWT, updateUser);

export default Router;
