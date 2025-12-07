export function roleAccessManager(accessRole) {
  return (req, res, next) => {
    const userRoles = req.user.roles;
    try {
      const isAuthorized = userRoles.some((currentRole) =>
        accessRole.includes(currentRole),
      );

      if (isAuthorized) {
        next();
      } else {
        res.status(404).send({
          message: 'Unauthorized',
        });
      }
    } catch (error) {
      errorHandler(error, response);
    }
  };
}
