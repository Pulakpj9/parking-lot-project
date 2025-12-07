import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import {
  ParkingLot,
  Block,
  Floor,
  Car,
  Billing,
  sequelize,
} from '../../../models/index';
const moment = require('moment');

export async function getAllCars(request, response) {
  try {
    const data = await Car.findAll({});

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.CAR.ALL_LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function removeCar(request, response) {
  try {
    const exitTime = new Date();

    const numberPlate = request.body.numberPlate;

    const billEntry = await Billing.findOne({
      where: {
        numberPlate: numberPlate,
        exitTime: null,
      },
    });

    billEntry.exitTime = exitTime;

    const startMoment = moment(billEntry.entryTime);
    const endMoment = moment(billEntry.exitTime);

    const duration = moment.duration(endMoment.diff(startMoment));
    const totalTimeSpent = duration.asHours();

    const parkingLotDetail = await ParkingLot.findOne({
      where: {
        id: billEntry.parkingLotId,
      },
    });

    if (totalTimeSpent > 1) {
      billEntry.bill =
        parkingLotDetail.firstHourRate +
        parkingLotDetail.rateAfterFirstHour * (totalTimeSpent - 1);
    } else {
      billEntry.bill = parkingLotDetail.firstHourRate * totalTimeSpent;
    }

    await billEntry.save();
    await billEntry.reload();

    console.log('Bill generated: ', billEntry);

    const data = await Car.destroy({
      where: {
        carNumberPlate: numberPlate,
      },
      individualHooks: true,
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: billEntry.bill,
      message: MESSAGES.CAR.REMOVE_CAR,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getAllCarsById(request, response) {
  try {
    const data = await Car.findOne({
      where: {
        id: request.params.id,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.CAR.LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function updateCarById(request, response) {
  try {
    const incomingData = request.body;

    const data = await Car.update(incomingData, {
      where: {
        id: request.params.id,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.CAR.UPDATE_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function addCar(request, response) {
  try {
    const result = await sequelize.transaction(async (t) => {
      const data = request.body;

      const parking_lot = await ParkingLot.findOne(
        {
          where: {
            id: data.pid,
            isSlotAvailable: 1,
          },
          attributes: [['id', 'pid']],
        },
        { transaction: t },
      );

      if (parking_lot) {
        const block = await Block.findOne(
          {
            where: {
              pId: parking_lot.dataValues.pid,
              isSlotAvailable: 1,
            },
            attributes: [['id', 'bid']],
          },
          { transaction: t },
        );

        if (block) {
          const floor = await Floor.findOne(
            {
              where: {
                bId: block.dataValues.bid,
                currentlyOccupied: sequelize.col('totalCapacity'),
              },
              attributes: [['id', 'fid']],
            },
            { transaction: t },
          );

          if (floor) {
            data.fId = floor.dataValues.fid;
            const car = await Car.create(data, { transaction: t });
            const billData = {
              parkingLotId: data.pid,
              numberPlate: car.carNumberPlate,
            };
            const bill = await Billing.create(billData, { transaction: t });
            console.log('Creating bill  : ', bill);
          } else {
            return response.status(CODES.SOMETHING_WENT_WRONG).send({
              success: true,
              message: 'Floor Capacity is Full',
            });
          }
        } else {
          return response.status(CODES.SOMETHING_WENT_WRONG).send({
            success: false,
            message: 'Block Capacity is Full',
          });
        }
      } else {
        return response.status(CODES.SOMETHING_WENT_WRONG).send({
          success: false,
          message: 'Parking Lot is Full',
        });
      }
      return response.status(CODES.CREATED).send({
        success: true,
        message: MESSAGES.CAR.SUCCESS,
      });
    });
  } catch (error) {
    console.log(error);
    errorHandler(error, response);
  }
}
