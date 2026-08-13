const express = require("express");
const router = express.Router();
const { University } = require("../models");

router.get("/", async (req, res) => {
  const universities = await University.findAll({ order: [["name", "ASC"]] });
  res.json({ universities });
});

module.exports = router;
