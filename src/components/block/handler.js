import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { ParkingLot, Block, Floor, Car } from '../../../models/index';

export async function createNewBlock(request, response) {
  try {
    const newParkingLotData = request.body;

    const data = await Block.create(newParkingLotData);

    const parkingRecord = await ParkingLot.findOne({
      where: {
        id: data.pId,
      },
    });

    const updatedCapacityParking =
      parkingRecord.dataValues.totalCapacity + data.totalCapacity;

    parkingRecord.update({ totalCapacity: updatedCapacityParking });
    await parkingRecord.reload();

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.HEALTH,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getAllBlocks(request, response) {
  try {
    const data = await Block.findAll({
      include: [
        {
          model: Floor,
          include: [
            {
              model: Car,
            },
          ],
        },
      ],
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.HEALTH,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function getBlockByName(request, response) {
  try {
    const incomingData = request.body;

    const data = await Block.findOne({
      where: {
        blockName: incomingData.name,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.HEALTH,
    });
  } catch (error) {
    return errorHandler(error, response);
  }
}

export async function updateBlock(request, response) {
  try {
    const idToBeUpdated = request.params.id;
    const newData = request.body;

    const data = await Block.update(newData, {
      where: {
        id: idToBeUpdated,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.HEALTH,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}
