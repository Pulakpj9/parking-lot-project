import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { ParkingLot, Block, Floor, Car } from '../../../models/index';

export async function createNewFloor(request, response) {
  try {
    const newFloorData = request.body;

    const data = await Floor.create(newFloorData);

    const blockRecord = await Block.findOne({
      where: {
        id: data.bId,
      },
    });

    const parkingRecord = await ParkingLot.findOne({
      where: {
        id: blockRecord.pId,
      },
    });

    const updatedCapacityBlock =
      blockRecord.dataValues.totalCapacity + newFloorData.totalCapacity;

    blockRecord.update({ totalCapacity: updatedCapacityBlock });

    const updatedCapacityParking =
      parkingRecord.dataValues.totalCapacity + newFloorData.totalCapacity;

    parkingRecord.update({ totalCapacity: updatedCapacityParking });

    await blockRecord.reload();
    await parkingRecord.reload();

    return response.status(CODES.CREATED).send({
      success: true,
      data: data,
      message: MESSAGES.FLOOR.SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getAllFloors(request, response) {
  try {
    const data = await Floor.findAll({
      include: [
        {
          model: Car,
        },
      ],
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.FLOOR.ALL_LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getFloorById(request, response) {
  try {
    const idToBeUpdated = request.params.id;

    const data = await Floor.findOne({
      where: {
        id: idToBeUpdated,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.FLOOR.LIST_SUCCESS,
    });
  } catch (error) {
    return errorHandler(error, response);
  }
}

export async function updateFloor(request, response) {
  try {
    const idToBeUpdated = request.params.id;
    const newData = request.body;

    const data = await Floor.update(newData, {
      where: {
        id: idToBeUpdated,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.FLOOR.UPDATE_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}
