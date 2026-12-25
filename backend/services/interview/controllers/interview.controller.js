import redis from "../../../shared/redis/redis.js";
import graph from "../graph/graph.js";
import Interview from "../models/interview.model.js";

export const startInterview = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { type, role, useResume = false, resume = {} } = req.body;

    if (!type && role) {
      return res.status(400).json({
        success: false,
        message: "Interview type and role are required",
      });
    }

    const result = await graph.invoke({
      action: "start",
      role,
      type,
      useResume,
      resume,
    });

    const questions = result.questions;

    if (!questions || questions.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate interview questions",
      });
    }

    const interview = await InterviewState.create({
      userId,
      type,
      role,
      useResume,
      questions,
      currentQuestion: 0,
      status: "in-progress",
    });

    await redis.del(`interviews:${userId}`)

    return res.status(200).json({
      success: true,
      interviewId: interview._id,
      currentQuestion: 0,
      totalQuestion: interview.questions.length,
      question: interview.questions[0],
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const submitAnswer = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { interviewId, answer } = req.body;

    if (!interviewId && !answer) {
      return res.status(400).json({
        success: false,
        message: "Interview Id and Answer are required",
      });
    }

    const interview = await Interview.findOne({
      _id: interviewId,
      userId,
    });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    if (interview.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Interview already completed",
      });
    }

    const index = interview.currentQuestion;
    const currentQuestion = interview.questions[index];

    if (!currentQuestion) {
      return res.status(400).json({
        success: false,
        message: "Invalid question index",
      });
    }

    currentQuestion.userAnswer = answer;

    const completed =
      interview.currentQuestion + 1 >= interview.questions.length;

    const result = await graph.invoke({
      action: "feedback",
      question: currentQuestion.question,
      answer,
      difficulty: currentQuestion.difficulty,
      completed,
      role: interview.role,
      type: interview.type,
      questions: interview.questions,
    });

    currentQuestion.feedback = result.feedback;

    interview.currentQuestion++;

    if (completed) {
      interview.status = "completed";
      interview.overallScore = result.report.overallScore;
      interview.summary = result.report.summary;
      interview.strengths = result.report.strengths;
      interview.weaknesses = result.report.weaknesses;
      interview.recommendations = result.report.recommendations;

      await interview.save();

      await redis.del(`interviews:${userId}`)

      return res.status(200).json({
        success: true,
        completed: true,
        interview,
      });
    }

    await interview.save();

    return res.status(200).json({
      success: true,
      completed: false,

      currentQuestion: interview.currentQuestion,

      question: interview.questions[interview.currentQuestion],

      feedback: result.feedback,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getInterview = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { id } = req.params;

    const interview = await Interview.findOne({
      _id: id,
      userId,
    });
    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    return res.status(200).json({
      success: true,
      interview,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllInterviews = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    const cache = await redis.get(`interview:${userId}`);

    if (cache) {
      console.log("Data served from Redis");
      return res.status(200).json(JSON.parse(cache));
    }

    // Fetch interviews in descending order
    const interviews = await Interview.find({ userId }).sort({
      createdAt: -1,
    });

    const completed = interviews.filter(
      (item) => item.status === "completed"
    );

    const totalQuestions = interviews.reduce(
      (sum, item) => sum + (item.questions?.length || 0),
      0
    );

    const averageScore =
      completed.length > 0
        ? Number(
            (
              completed.reduce(
                (sum, item) => sum + (item.overallScore || 0),
                0
              ) / completed.length
            ).toFixed(1)
          )
        : 0;

    const stats = {
      totalInterviews: interviews.length,
      totalQuestions,
      completed: completed.length,
      averageScore,
    };

    // Calculate average skill scores
    const getAverageData = (list) => {
      const total = {
        correctness: 0,
        clarity: 0,
        relevance: 0,
        detail: 0,
        efficiency: 0,
        communication: 0,
        problemSolving: 0,
        creativity: 0,
      };

      if (!list.length) {
        return Object.keys(total).map((key) => ({
          skills: key,
          score: 0,
        }));
      }

      list.forEach((interview) => {
        interview.questions.forEach((q) => {
          const feedback = q.feedback || {};

          total.correctness += feedback.correctness || 0;
          total.clarity += feedback.clarity || 0;
          total.relevance += feedback.relevance || 0;
          total.detail += feedback.detail || 0;
          total.efficiency += feedback.efficiency || 0;
          total.communication += feedback.communication || 0;
          total.problemSolving += feedback.problemSolving || 0;
          total.creativity += feedback.creativity || 0;
        });
      });

      const count = list.reduce(
        (sum, item) => sum + item.questions.length,
        0
      );

      if (count === 0) {
        return Object.keys(total).map((key) => ({
          skills: key,
          score: 0,
        }));
      }

      return [
        { skills: "Correctness", score: Math.round(total.correctness / count) },
        { skills: "Clarity", score: Math.round(total.clarity / count) },
        { skills: "Relevance", score: Math.round(total.relevance / count) },
        { skills: "Detail", score: Math.round(total.detail / count) },
        { skills: "Efficiency", score: Math.round(total.efficiency / count) },
        {
          skills: "Communication",
          score: Math.round(total.communication / count),
        },
        {
          skills: "Problem solving",
          score: Math.round(total.problemSolving / count),
        },
        { skills: "Creativity", score: Math.round(total.creativity / count) },
      ];
    };

    // Separate technical and HR interviews
    const technicalInterviews = completed.filter(
      (item) => item.type === "technical"
    );

    const hrInterviews = completed.filter(
      (item) => item.type === "hr"
    );

    const technicalData = getAverageData(technicalInterviews);
    const hrData = getAverageData(hrInterviews);

    const technicalCount = technicalInterviews.length;
    const hrCount = hrInterviews.length;

    const payload = {
      success: true,
      stats,
      technicalData,
      hrData,
      technicalCount,
      hrCount,
    };

    // Cache response for 10 minutes
    await redis.set(
      `interview:${userId}`,JSON.stringify(payload),"EX",600
    );

    return res.status(200).json(payload);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};