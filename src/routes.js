import express from 'express';
const Router = express.Router();

import healthRouter from './components/health/index';
import authRouter from './components/auth/index';
import userRouter from './components/user/index';
import addressRouter from './components/address/index';
import userRolesRouter from './components/userRoles/index';
import rolesRouter from './components/roles/index';
import parkingLotRouter from './components/parkingLot/index';
import blockRouter from './components/block/index';
import floorRouter from './components/floor/index';
import carRouter from './components/car/index';

Router.use('/health', healthRouter);
Router.use('/auth', authRouter);
Router.use('/user', userRouter);
Router.use('/address', addressRouter);
Router.use('/userroles', userRolesRouter);
Router.use('/roles', rolesRouter);
Router.use('/parkingLot', parkingLotRouter);
Router.use('/block', blockRouter);
Router.use('/floor', floorRouter);
Router.use('/car', carRouter);

export default Router;
