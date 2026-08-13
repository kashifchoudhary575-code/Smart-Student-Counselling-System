const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const KnowledgeBase = sequelize.define(
  "KnowledgeBase",
  {
    kb_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    topic: { type: DataTypes.STRING, allowNull: false },
    keywords: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
    guidance: { type: DataTypes.TEXT, allowNull: false },
  },
  { tableName: "ai_knowledge_base", underscored: true, timestamps: true, createdAt: "created_at", updatedAt: false }
);

module.exports = KnowledgeBase;
