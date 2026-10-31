
import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
      unique: true,
    },

    schemaName: {
      type: String,
      required: true,
      unique: true,
    },

    dbUsername: {
      type: String,
      required: true,
      unique: true,
    },

    encryptedPassword: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  { timestamps: true }
);

const Workspace = mongoose.model("Workspaces", workspaceSchema);

export default Workspace;
