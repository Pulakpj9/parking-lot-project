import express from 'express';
import {
  listen,
  addRole,
  listAllRoles,
  listByIdRole,
  updateRole,
} from './handler';
import { passportJWT } from '../../middleware/authorize';
import { roleAccessManager } from '../../services/authorization';

const Router = express.Router();

Router.get('/', passportJWT, listen);
Router.post('/add', passportJWT, addRole);
Router.get('/listAll', passportJWT, roleAccessManager([1, 2, 3]), listAllRoles);
Router.get('/list', passportJWT, listByIdRole);
Router.patch('/update', passportJWT, updateRole);

export default Router;
