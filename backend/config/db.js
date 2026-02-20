const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "buddy_user",
  password: "StrongPass123!",
  database: "ai_study_buddy"
});

db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("MySQL connected");
});

module.exports = db;
