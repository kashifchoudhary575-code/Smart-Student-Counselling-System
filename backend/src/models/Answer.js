const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Answer = sequelize.define(
  "Answer",
  {
    answer_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    question_id: { type: DataTypes.UUID, allowNull: false },
    ai_response: { type: DataTypes.TEXT, allowNull: false },
    source: { type: DataTypes.STRING, defaultValue: "gemini" },
  },
  { tableName: "answers", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false }
);

module.exports = Answer;
