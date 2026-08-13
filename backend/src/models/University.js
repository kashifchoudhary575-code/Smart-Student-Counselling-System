const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const University = sequelize.define(
  "University",
  {
    university_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    city: { type: DataTypes.STRING },
    merit: { type: DataTypes.STRING },
    programs: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
    website: { type: DataTypes.TEXT },
  },
  { tableName: "universities", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false }
);

module.exports = University;
