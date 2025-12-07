import express from 'express';
import { passportJWT } from '../../middleware/authorize';
import { roleAccessManager } from '../../services/authorization';
import {
  getAllCars,
  addCar,
  removeCar,
  updateCarById,
  getAllCarsById,
} from './handler';

const Router = express.Router();

Router.get('/allCars', passportJWT, roleAccessManager([1, 2]), getAllCars);
Router.post('/addCar', passportJWT, roleAccessManager([1, 2]), addCar);
Router.patch(
  '/updateCar/:id',
  passportJWT,
  roleAccessManager([1, 2]),
  updateCarById,
);
Router.get(
  '/getCarDetail/:id',
  passportJWT,
  roleAccessManager([1, 2]),
  getAllCarsById,
);
Router.delete('/removeCar', passportJWT, roleAccessManager([1, 2]), removeCar);

export default Router;
