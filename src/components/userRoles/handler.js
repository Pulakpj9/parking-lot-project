import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { User_Role, User, Role } from '../../../models/index';

export async function listen(request, response) {
  try {
    return response.status(CODES.SUCCESS).send({
      success: true,
      data: 'Listening',
      message: MESSAGES.USER_ROLEs.SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function addUserRole(request, response) {
  try {
    const newUserRole = request.body;
    const data = await User_Role.create(newUserRole);
    return response.status(CODES.CREATED).send({
      success: true,
      data: data,
      message: MESSAGES.USER_ROLEs.SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function listAllUserRoles(request, response) {
  try {
    const data = await Role.findAll({
      include: [
        {
          model: User,
          exclude: [{ model: User_Role }],
        },
      ],
    });
    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.USER_ROLEs.ALL_LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function listUserWithRole(request, response) {
  try {
    const id = request.user.id;
    const data = await User_Role.findAll({
      include: [
        {
          model: User,
        },
      ],
      where: {
        userId: id,
      },
    });
    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.USER_ROLEs.LIST_SUCCESS,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function updateUserRoleById(request, response) {
  try {
    const id = request.user.id;
    const data = request.body;
    console.log({ id, data });

    const updatedUserRole = await User_Role.update(data, {
      where: {
        id: id,
      },
    });

    return response.status(CODES.SUCCESS).send({
      success: true,
      message: MESSAGES.USER_ROLEs.UPDATE_SUCCESS,
      data: updatedUserRole,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}
