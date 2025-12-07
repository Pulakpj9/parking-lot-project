import express from 'express';
import { passportJWT } from '../../middleware/authorize';
import { roleAccessManager } from '../../services/authorization';

import {
  createNewBlock,
  getAllBlocks,
  getBlockByName,
  updateBlock,
} from './handler';

const Router = express.Router();

Router.post(
  '/createNewBlock',
  passportJWT,
  roleAccessManager([1, 2]),
  createNewBlock,
);
Router.get('/getAll', passportJWT, roleAccessManager([1, 2]), getAllBlocks);
Router.get(
  '/getBlockByName',
  passportJWT,
  roleAccessManager([1, 2]),
  getBlockByName,
);
Router.patch(
  '/updateBlock',
  passportJWT,
  roleAccessManager([1, 2]),
  updateBlock,
);

export default Router;
