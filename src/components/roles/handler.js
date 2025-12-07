import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { Role } from '../../../models/index';

export async function listen(request, response) {
  try {
    return response.status(CODES.SUCCESS).send({
      success: true,
      message: MESSAGES.HEALTH,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function addRole(request, response) {
  try {
    const newRole = request.body;
    const data = await Role.create(newRole);

    return response.status(CODES.CREATED).send({
      success: true,
      data: data,
      message: MESSAGES.ROLE.SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function listAllRoles(request, response) {
  try {
    const data = await Role.findAll({});

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.ROLE.ALL_LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function listByIdRole(request, response) {
  try {
    const idToBeFetched = request.user.id;
    const data = await Role.findAll({
      where: {
        id: idToBeFetched,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.ROLE.LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function updateRole(request, response) {
  try {
    const idToBeUpdated = request.user.id;

    const updateData = request.body;

    const data = await Role.update(updateData, {
      where: {
        id: idToBeUpdated,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.ROLE.UPDATE_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}
