import Question from "../models/question.model.js";


export const createQuestions = async (req, res) => {
  try {
    const question = await Question.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: question,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// export const getQuestions = async (req, res) => {
//   try {
//     const questions = await Question.find()
//       .select("-testCases -setupSql")
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       count: questions.length,
//       data: questions,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch questions",
//     });
//   }
// };


export const getQuestions = async (req, res) => {
  try {
    const {
      type,
      difficulty,
      page = 1,
      limit = 10,
    } = req.query;

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(
      50,
      Math.max(1, Number(limit) || 10)
    );

    const filter = {};

    if (type) {
      filter.type = type;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    const [questions, totalQuestions] = await Promise.all([
      Question.find(filter)
        .select("-testCases -setupSql")
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize),

      Question.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: questions.length,
      totalQuestions,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalQuestions / pageSize),
      data: questions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch questions",
    });
  }
};
