import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { User } from '../../../models/index';

export async function addUser(request, response) {
  try {
    const newUser = request.body;
    const data = await User.create(newUser);

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.USER.SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function listByIdUser(request, response) {
  try {
    const idToBeFetched = request.user.id;
    const data = await User.findAll({
      where: {
        id: idToBeFetched,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.USER.LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function listAllUser(request, response) {
  try {
    const data = await User.findAll({});

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.USER.ALL_LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function updateUser(request, response) {
  try {
    const idToBeUpdated = request.user.id;

    const updateData = request.body;

    const data = await User.update(updateData, {
      where: {
        id: idToBeUpdated,
      },
      individualHooks: true,
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.USER.UPDATE_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}
