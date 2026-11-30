import userModel from "../models/user.model.js";

const allowedRoles = ["student", "admin", "team"];

// Escape special regex characters
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getAllUsersController = async (req, res) => {
  const { search = "", role, page = "1", limit = "10" } = req.query;

  // Validate pagination
  if (!/^\d+$/.test(page) || !/^\d+$/.test(limit)) {
    return res.status(400).json({
      message: "Page and limit must be valid positive numbers",
    });
  }

  const currentPage = Number(page);
  const pageSize = Number(limit);

  if (currentPage < 1 || pageSize < 1 || pageSize > 50) {
    return res.status(400).json({
      message: "Page must be >= 1 and limit must be between 1 and 50",
    });
  }

  // Validate role
  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      message: "Invalid role filter",
    });
  }

  // Validate search
  if (typeof search !== "string") {
    return res.status(400).json({
      message: "Search must be a string",
    });
  }

  const filter = {};

  if (search.trim()) {
    const safeSearch = escapeRegex(search.trim());

    filter.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { email: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (role) {
    filter.role = role;
  }

  const skip = (currentPage - 1) * pageSize;

  const [users, totalUsers] = await Promise.all([
    userModel
      .find(filter)
      .select("name email role createdAt updatedAt")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize)
      .lean(),

    userModel.countDocuments(filter),
  ]);

  res.status(200).json({
    message: "Users fetched successfully",
    data: {
      users,
      pagination: {
        totalUsers,
        currentPage,
        totalPages: Math.ceil(totalUsers / pageSize),
        pageSize,
      },
    },
  });
};