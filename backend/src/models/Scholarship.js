const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Scholarship = sequelize.define(
  "Scholarship",
  {
    scholarship_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    eligibility: { type: DataTypes.TEXT },
    deadline: { type: DataTypes.DATEONLY },
    provider: { type: DataTypes.STRING },
    link: { type: DataTypes.TEXT },
  },
  { tableName: "scholarships", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false }
);

module.exports = Scholarship;
