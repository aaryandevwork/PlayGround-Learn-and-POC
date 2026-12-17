
import mongoose from "mongoose";
import Submission from "../../models/submission.model.js";
import Counter from "../../models/counter.model.js";
import dotenv from "dotenv";

dotenv.config();

const migrateSubmissionNumbers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Fetch submissions that do not have a submission number
    const submissions = await Submission.find({
      submissionNumber: { $exists: false },
    }).sort({ createdAt: 1, _id: 1 });

    console.log(`Submissions to migrate: ${submissions.length}`);

    // Find current counter value
    const counter = await Counter.findById("submission");

    // Find the highest number already assigned
    const highestSubmission = await Submission.findOne({
      submissionNumber: { $exists: true },
    })
      .sort({ submissionNumber: -1 })
      .select("submissionNumber")
      .lean();

    let sequence = Math.max(
      counter?.seq || 0,
      highestSubmission?.submissionNumber || 0,
    );

    for (const submission of submissions) {
      sequence++;

      await Submission.collection.updateOne(
        {
          _id: submission._id,
          submissionNumber: { $exists: false },
        },
        {
          $set: { submissionNumber: sequence },
        },
      );

      // Update counter after each assignment
      await Counter.findOneAndUpdate(
        { _id: "submission" },
        { $max: { seq: sequence } },
        { upsert: true },
      );

      console.log(
        `${submission._id} → SUB-${String(sequence).padStart(6, "0")}`,
      );
    }

    console.log("Migration completed successfully");
    console.log(`Final submission counter: ${sequence}`);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

migrateSubmissionNumbers();
