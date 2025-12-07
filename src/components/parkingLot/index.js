import express from 'express';
import {
  addNewParkingLot,
  getAllParkingLot,
  getParkingLotByName,
  updateParkingLot,
} from './handler';
import { passportJWT } from '../../middleware/authorize';
import { roleAccessManager } from '../../services/authorization';

const Router = express.Router();

Router.post(
  '/addNewParkingLot',
  passportJWT,
  roleAccessManager([1]),
  addNewParkingLot,
);

Router.get('/getAll', passportJWT, roleAccessManager([1]), getAllParkingLot);

Router.post(
  '/getByName',
  passportJWT,
  roleAccessManager([1]),
  getParkingLotByName,
);

Router.patch(
  '/update/:id',
  passportJWT,
  roleAccessManager([1]),
  updateParkingLot,
);

export default Router;
