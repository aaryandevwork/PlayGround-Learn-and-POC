import mongoose from "mongoose";
import Question from "../../models/question.model.js";
import Counter from "../../models/counter.model.js";
import dotenv from "dotenv";

dotenv.config();

const migrateQuestionNumbers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Fetch questions that do not have a question number
    const questions = await Question.find({
      questionNumber: { $exists: false },
    }).sort({ createdAt: 1, _id: 1 });

    console.log(`Questions to migrate: ${questions.length}`);

    // Find the current counter value
    const counter = await Counter.findById("question");
    let sequence = counter?.seq || 0;

    for (const question of questions) {
      sequence++;

      await Question.collection.updateOne(
        { _id: question._id },
        { $set: { questionNumber: sequence } },
      );

      console.log(`${question.title} → Q-${String(sequence).padStart(4, "0")}`);
    }

    // Update counter after migration
    await Counter.findOneAndUpdate(
      { _id: "question" },
      { $max: { seq: sequence } },
      { upsert: true, new: true },
    );

    console.log("Migration completed successfully");
  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    await mongoose.disconnect();
  }
};

migrateQuestionNumbers();
