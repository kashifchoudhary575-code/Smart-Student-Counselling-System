const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Student = sequelize.define(
  "Student",
  {
    student_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    google_id: { type: DataTypes.STRING, unique: true, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    gmail: { type: DataTypes.STRING, unique: true, allowNull: false },
    avatar_url: { type: DataTypes.TEXT },
    education_level: { type: DataTypes.STRING },
    interest: { type: DataTypes.STRING },
    city: { type: DataTypes.STRING },
  },
  { tableName: "students", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: "updated_at" }
);

module.exports = Student;
