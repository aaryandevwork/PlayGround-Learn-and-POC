
import Counter from "../models/counter.model.js";

export const getNextQuestionNumber = async () => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "question" },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    },
  );

  return counter.seq;
};

export const getNextSubmissionNumber = async () => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "submission" },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    },
  );

  return counter.seq;
};