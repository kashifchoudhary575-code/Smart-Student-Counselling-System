const Student = require("./Student");
const Admin = require("./Admin");
const University = require("./University");
const Scholarship = require("./Scholarship");
const Question = require("./Question");
const Answer = require("./Answer");
const KnowledgeBase = require("./KnowledgeBase");

// Associations
Student.hasMany(Question, { foreignKey: "student_id" });
Question.belongsTo(Student, { foreignKey: "student_id" });

Question.hasOne(Answer, { foreignKey: "question_id" });
Answer.belongsTo(Question, { foreignKey: "question_id" });

module.exports = { Student, Admin, University, Scholarship, Question, Answer, KnowledgeBase };
