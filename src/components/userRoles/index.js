import express from 'express';
import {
  listen,
  addUserRole,
  listAllUserRoles,
  listUserWithRole,
  updateUserRoleById,
} from './handler';
import { passportJWT } from '../../middleware/authorize';

const Router = express.Router();

Router.get('/', passportJWT, listen);
Router.post('/addUserRole', passportJWT, addUserRole);
Router.get('/listAll', passportJWT, listAllUserRoles);
Router.get('/list', passportJWT, listUserWithRole);
Router.patch('/update', passportJWT, updateUserRoleById);

export default Router;
