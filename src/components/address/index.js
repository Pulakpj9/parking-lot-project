import express from 'express';
import { listen, addUser, updateUser, listUser, userDetails } from './handler';
import { passportJWT } from '../../middleware/authorize';
import { roleAccessManager } from '../../services/authorization';

const Router = express.Router();

Router.get('/', passportJWT, listen);
Router.post('/add', roleAccessManager([1]), addUser);
Router.patch('/update', passportJWT, updateUser);
Router.get('/list', passportJWT, roleAccessManager([1, 2, 3]), listUser);
Router.get('/userDetail', passportJWT, userDetails);

export default Router;
