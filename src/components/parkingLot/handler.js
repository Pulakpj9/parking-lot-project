import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { ParkingLot } from '../../../models/index';

export async function addNewParkingLot(request, response) {
  try {
    const newParkingLotData = request.body;

    const data = await ParkingLot.create(newParkingLotData);

    return response.status(CODES.CREATED).send({
      success: true,
      data: data,
      message: MESSAGES.PARKING_LOT.SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getAllParkingLot(request, response) {
  try {
    const data = await ParkingLot.findAll({});

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.PARKING_LOT.ALL_LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getParkingLotByName(request, response) {
  try {
    const incomingData = request.body;

    const data = await ParkingLot.findOne({
      where: {
        owner: incomingData.name,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.PARKING_LOT.LIST_SUCCESS,
    });
  } catch (error) {
    return errorHandler(error, response);
  }
}

export async function updateParkingLot(request, response) {
  try {
    const idToBeUpdated = request.params.id;
    const newData = request.body;

    const data = await ParkingLot.update(newData, {
      where: {
        id: idToBeUpdated,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.PARKING_LOT.UPDATE_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}
