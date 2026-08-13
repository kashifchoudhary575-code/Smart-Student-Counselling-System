// Run with: npm run db:migrate
// Creates all tables (via Sequelize sync) and seeds an initial admin account.
require("dotenv").config();
const bcrypt = require("bcryptjs");
const { sequelize, connectDB } = require("./db");
const { Admin, University, Scholarship, KnowledgeBase } = require("../models");

(async () => {
  await connectDB();
  await sequelize.sync({ alter: true });
  console.log("✅ Tables synced");

  const adminEmail = process.env.ADMIN_EMAIL || "admin@ssc.pk";
  const existing = await Admin.findOne({ where: { email: adminEmail } });
  if (!existing) {
    const password_hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin@123", 10);
    await Admin.create({ name: "Super Admin", email: adminEmail, password_hash, role: "super-admin" });
    console.log(`✅ Seed admin created: ${adminEmail}`);
  }

  const uniCount = await University.count();
  if (uniCount === 0) {
    await University.bulkCreate([
      { name: "University of the Punjab (PU)", city: "Lahore", merit: "80%", programs: ["BS Computer Science", "MBBS", "BBA"], website: "https://pu.edu.pk" },
      { name: "Islamia University of Bahawalpur (IUB)", city: "Bahawalpur", merit: "65%", programs: ["BS Computer Science", "BS IT", "BBA"], website: "https://iub.edu.pk" },
      { name: "UET Lahore", city: "Lahore", merit: "85%", programs: ["BSc Electrical Engineering", "BSc Civil Engineering"], website: "https://uet.edu.pk" },
      { name: "COMSATS University", city: "Islamabad", merit: "70%", programs: ["BS Computer Science", "BS Software Engineering"], website: "https://comsats.edu.pk" },
      { name: "FAST NUCES", city: "Multiple Cities", merit: "75%", programs: ["BS Computer Science", "BS AI"], website: "https://nu.edu.pk" },
    ]);
    console.log("✅ Universities seeded");
  }

  const schCount = await Scholarship.count();
  if (schCount === 0) {
    await Scholarship.bulkCreate([
      { name: "HEC Need-Based Scholarship", eligibility: "Family income below threshold, 60%+ marks", provider: "HEC", link: "https://hec.gov.pk" },
      { name: "Ehsaas Undergraduate Scholarship", eligibility: "Financially deserving students", provider: "Government of Pakistan", link: "https://ehsaas.gov.pk" },
      { name: "PEEF Scholarship", eligibility: "Punjab domicile, merit + need based", provider: "PEEF", link: "https://peef.org.pk" },
    ]);
    console.log("✅ Scholarships seeded");
  }

  const kbCount = await KnowledgeBase.count();
  if (kbCount === 0) {
    await KnowledgeBase.bulkCreate([
      { topic: "Matric ke baad kya karun", keywords: ["matric", "after matric", "field selection"], guidance: "Matric ke baad apne interest ke mutabiq field choose karein: Computer se interest hai to ICS ya FSc Pre-Engineering, Doctor banna hai to FSc Pre-Medical, Business mein interest hai to ICom." },
      { topic: "ICS ya FSc", keywords: ["ics", "fsc", "pre-engineering"], guidance: "Computer Science/IT mein interest hai to ICS behtar hai. Engineering (Mechanical, Civil, Electrical) mein jana hai to FSc Pre-Engineering behtar hai." },
      { topic: "Scholarship kaise milegi", keywords: ["scholarship", "financial aid"], guidance: "HEC, Ehsaas aur PEEF scholarships available hain. Respective websites par form submit karein aur required documents attach karein." },
    ]);
    console.log("✅ Knowledge base seeded");
  }

  console.log("🎉 Migration complete");
  process.exit(0);
})().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
