const express = require("express");
const router = express.Router();
const { Scholarship } = require("../models");

router.get("/", async (req, res) => {
  const scholarships = await Scholarship.findAll({ order: [["created_at", "DESC"]] });
  res.json({ scholarships });
});

module.exports = router;
