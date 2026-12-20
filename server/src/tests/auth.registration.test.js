import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../models/user.model.js", () => ({
  default: {
    findOne: vi.fn(),
    create: vi.fn(),
  },
}));

vi.mock("bcryptjs", () => ({
  default: {
    hash: vi.fn(),
  },
}));

import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { registerUserController } from "../controllers/auth.controller.js";
import { registerValidator } from "../validators/auth.validator.js";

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

const createRegistrationRequest = () => ({
  body: {
    name: "Student User",
    email: "student@example.com",
    studentId: "STU-1001",
    academicSection: "Class 10 - A",
    password: "student-password",
    confirmPassword: "student-password",
  },
});

describe("user registration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("requires a student ID and academic section", async () => {
    const req = createRegistrationRequest();
    delete req.body.studentId;
    delete req.body.academicSection;
    const res = createResponse();

    await runValidators(registerValidator, req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "studentId" }),
        expect.objectContaining({ field: "academicSection" }),
      ]),
    );
  });

  it("saves the student ID and academic section with the user", async () => {
    const req = createRegistrationRequest();
    const res = createResponse();
    const createdUser = {
      _id: "507f1f77bcf86cd799439011",
      name: "Student User",
      email: "student@example.com",
      studentId: "STU-1001",
      academicSection: "Class 10 - A",
    };

    await runValidators(registerValidator, req, res);
    userModel.findOne.mockResolvedValue(null);
    bcrypt.hash.mockResolvedValue("hashed-password");
    userModel.create.mockResolvedValue(createdUser);

    await registerUserController(req, res);

    expect(userModel.create).toHaveBeenCalledWith({
      name: "Student User",
      email: "student@example.com",
      studentId: "STU-1001",
      academicSection: "Class 10 - A",
      passwordHash: "hashed-password",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.user).toMatchObject({
      studentId: "STU-1001",
      academicSection: "Class 10 - A",
    });
  });

  it("rejects a student ID that is already registered", async () => {
    const req = createRegistrationRequest();
    const res = createResponse();

    await runValidators(registerValidator, req, res);
    userModel.findOne.mockResolvedValue({
      email: "another@example.com",
      studentId: "STU-1001",
    });

    await registerUserController(req, res);

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toEqual([
      expect.objectContaining({ field: "studentId" }),
    ]);
    expect(userModel.create).not.toHaveBeenCalled();
  });
});
