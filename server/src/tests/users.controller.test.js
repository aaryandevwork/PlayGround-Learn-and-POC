import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../models/user.model.js", () => ({
  default: {
    findById: vi.fn(),
    findByIdAndUpdate: vi.fn(),
    findByIdAndDelete: vi.fn(),
  },
}));

vi.mock("bcryptjs", () => ({
  default: {
    hash: vi.fn(),
  },
}));

import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  changeUserPasswordController,
  deleteUserController,
  updateUserController,
} from "../controllers/users.controller.js";
import {
  changeUserPasswordValidator,
  updateUserValidator,
} from "../validators/user.validator.js";

const userId = "507f1f77bcf86cd799439011";

const createResponse = () => ({
  statusCode: 200,
  body: null,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

const runValidators = async (validators, req, res) => {
  for (const validator of validators.slice(0, -1)) {
    await new Promise((resolve, reject) => {
      validator(req, res, (error) => {
        if (error) {
          reject(error);
          return;
        }
        resolve();
      });
    });
  }

  validators[validators.length - 1](req, res, () => {});
};

const createUpdateRequest = (overrides = {}) => ({
  params: { id: userId },
  body: {
    name: "Updated User",
    email: "updated@example.com",
    studentId: "STU-1001",
    academicSection: "Class 10 - A",
    role: "admin",
  },
  user: { userId: "507f1f77bcf86cd799439012", role: "admin" },
  ...overrides,
});

const createQuery = (result) => ({
  select: vi.fn().mockResolvedValue(result),
});

describe("admin user controllers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("updates validated user fields and invalidates refresh tokens on role change", async () => {
    const req = createUpdateRequest();
    const res = createResponse();
    const updatedUser = {
      _id: userId,
      name: "Updated User",
      email: "updated@example.com",
      studentId: "STU-1001",
      academicSection: "Class 10 - A",
      role: "admin",
    };

    await runValidators(updateUserValidator, req, res);
    userModel.findById.mockReturnValue(createQuery({ role: "student" }));
    userModel.findByIdAndUpdate.mockReturnValue(createQuery(updatedUser));

    await updateUserController(req, res);

    expect(userModel.findByIdAndUpdate).toHaveBeenCalledWith(
      userId,
      {
        $set: {
          name: "Updated User",
          email: "updated@example.com",
          studentId: "STU-1001",
          academicSection: "Class 10 - A",
          role: "admin",
        },
        $unset: { refreshToken: 1 },
      },
      { new: true, runValidators: true },
    );
    expect(res.statusCode).toBe(200);
    expect(res.body.data.user).toEqual(updatedUser);
  });

  it("rejects an invalid role before updating the user", async () => {
    const req = createUpdateRequest({
      body: {
        name: "Updated User",
        email: "updated@example.com",
        studentId: "STU-1001",
        academicSection: "Class 10 - A",
        role: "owner",
      },
    });
    const res = createResponse();

    await runValidators(updateUserValidator, req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "role" }),
      ]),
    );
    expect(userModel.findByIdAndUpdate).not.toHaveBeenCalled();
  });

  it("requires a student ID and academic section when updating a user", async () => {
    const req = createUpdateRequest({
      body: {
        name: "Updated User",
        email: "updated@example.com",
        role: "student",
      },
    });
    const res = createResponse();

    await runValidators(updateUserValidator, req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "studentId" }),
        expect.objectContaining({ field: "academicSection" }),
      ]),
    );
    expect(userModel.findByIdAndUpdate).not.toHaveBeenCalled();
  });

  it("prevents an admin from deleting their own account", async () => {
    const req = {
      params: { id: userId },
      user: { userId, role: "admin" },
    };
    const res = createResponse();

    await deleteUserController(req, res);

    expect(res.statusCode).toBe(403);
    expect(res.body.message).toBe("You cannot delete your own account");
    expect(userModel.findByIdAndDelete).not.toHaveBeenCalled();
  });

  it("hashes another user's new password and invalidates their refresh token", async () => {
    const req = {
      params: { id: userId },
      body: { password: "new-password-123" },
      user: { userId: "507f1f77bcf86cd799439012", role: "admin" },
    };
    const res = createResponse();

    await runValidators(changeUserPasswordValidator, req, res);
    userModel.findById.mockReturnValue(createQuery({ _id: userId }));
    bcrypt.hash.mockResolvedValue("hashed-password");
    userModel.findByIdAndUpdate.mockResolvedValue({ _id: userId });

    await changeUserPasswordController(req, res);

    expect(bcrypt.hash).toHaveBeenCalledWith("new-password-123", 12);
    expect(userModel.findByIdAndUpdate).toHaveBeenCalledWith(
      userId,
      {
        $set: { passwordHash: "hashed-password" },
        $unset: { refreshToken: 1 },
      },
      { runValidators: true },
    );
    expect(res.statusCode).toBe(200);
  });

  it("rejects passwords that are shorter than the minimum length", async () => {
    const req = {
      params: { id: userId },
      body: { password: "short" },
    };
    const res = createResponse();

    await runValidators(changeUserPasswordValidator, req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "password" }),
      ]),
    );
    expect(userModel.findByIdAndUpdate).not.toHaveBeenCalled();
  });

  it("does not allow an admin to change their own password through this endpoint", async () => {
    const req = {
      params: { id: userId },
      user: { userId, role: "admin" },
    };
    const res = createResponse();

    await changeUserPasswordController(req, res);

    expect(res.statusCode).toBe(403);
    expect(res.body.message).toBe(
      "You can only change another user's password",
    );
    expect(userModel.findByIdAndUpdate).not.toHaveBeenCalled();
  });
});
