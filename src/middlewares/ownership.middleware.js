// middlewares/ownership.middleware.js

// User ownership: user can access/edit their own profile, admin can access anyone
export const checkUserOwnership = (req, res, next) => {
  try {
    const { id } = req.params;

    // Admin can access any user
    if (req.user.role === "ADMIN") {
      return next();
    }

    // User can access only their own profile
    if (parseInt(req.user.id) === parseInt(id)) {
      return next();
    }

    return res.status(403).json({ message: "Forbidden: You cannot access this user" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
