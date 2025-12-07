import { MESSAGES, CODES } from '../../utils/constants';
import { errorHandler } from '../../utils/errorHandler';
import { User, Address } from '../../../models/index';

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

export async function addUser(request, response) {
  try {
    const newUser = request.body;

    const data = await Address.create(newUser);

    return response.status(CODES.SUCCESS).send({
      success: true,
      data: data,
      message: MESSAGES.HEALTH,
    });
  } catch (error) {
    errorHandler(error, response);
  }
}

export async function updateUser(request, response) {
  try {
    const idToBeUpdated = request.user.id;

    const updateData = request.body;

    const data = await Address.update(updateData, {
      where: {
        userId: idToBeUpdated,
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

export async function listUser(request, response) {
  try {
    const data = await Address.findAll({
      include: [
        {
          model: User,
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

export async function userDetails(request, response) {
  try {
    const idToBeFetched = request.user.id;
    const data = await User.findAll({
      where: {
        id: idToBeFetched,
      },
      include: [{ model: Address }],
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
