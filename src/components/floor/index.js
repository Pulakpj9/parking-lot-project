import express from 'express';
import { passportJWT } from '../../middleware/authorize';
import { roleAccessManager } from '../../services/authorization';

import {
  createNewFloor,
  getAllFloors,
  getFloorById,
  updateFloor,
} from './handler';

const Router = express.Router();

Router.post(
  '/createNewFloor',
  passportJWT,
  roleAccessManager([1, 2]),
  createNewFloor,
);
Router.get('/getAll', passportJWT, roleAccessManager([1, 2]), getAllFloors);
Router.get(
  '/getFloorById/:id',
  passportJWT,
  roleAccessManager([1, 2]),
  getFloorById,
);
Router.patch(
  '/updateFloor/:id',
  passportJWT,
  roleAccessManager([1, 2]),
  updateFloor,
);

export default Router;
