const ROLES = {
  Admin: "ROLE_ADMIN",
  Customer: "ROLE_CUSTOMER",
  Merchant: "ROLE_MERCHANT",
  SuperAdmin: "ROLE_SUPER_ADMIN",
};

const checkRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).send("your are Unauthorized");
  }

  const hasRole = roles.find((role) => req.user.role === role);
  if (!hasRole) {
    return res.status(403).send("You are not allowed to do this.");
  }

  return next();
};

const role = { ROLES, checkRole };

module.exports = role;
