const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/submit", async (req, res) => {
  const answers = req.body.answers;

  await db.query(
    "CALL insert_feedback(?)",
    [JSON.stringify(answers)]
  );

  res.json({ message: "Feedback inserted" });
});

router.get("/all", async (req, res) => {
  const [rows] = await db.query("call view_all_feedback()");
  res.json(rows[0]);
});
// routes/feedbackRoutes.js
// router.get("/all", async (req, res) => {
//   const [rows] = await db.query("CALL view_all_feedback()");
//   res.json(rows[0]);
// });


module.exports = router;
