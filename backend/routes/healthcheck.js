const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verbose();
const os = require("os");

// Database setup
const dbPath = process.env.DB_PATH || "./database.db";
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database", err.message);
  } else {
    console.log("Connected to the SQLite database.");
    db.run(`CREATE TABLE IF NOT EXISTS health_checks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT NOT NULL,
      message TEXT
    )`);
  }
});

router.get("/", (req, res) => {
  const uptime = os.uptime();
  const uptimeHours = Math.floor(uptime / 3600);
  const uptimeMinutes = Math.floor((uptime % 3600) / 60);
  const uptimeSeconds = Math.floor(uptime % 60);

  const memoryUsage = process.memoryUsage();

  db.get("SELECT COUNT(*) as count FROM items", (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const healthStatus = {
      status: "healthy",
      timestamp: new Date().toISOString(),
      database: "connected",
      uptime: `${uptimeHours}h ${uptimeMinutes}m ${uptimeSeconds}s`,
      memory: {
        used: `${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
        free: `${(os.freemem() / 1024 / 1024).toFixed(2)} MB`,
      },
      itemsCount: row.count,
    };

    db.run(
      "INSERT INTO health_checks (status, message) VALUES (?, ?)",
      ["healthy", "OK"],
      (err) => {
        if (err) {
          console.error("Error logging health check", err.message);
          healthStatus.database = "error";
          res
            .status(500)
            .json({
              ...healthStatus,
              database: "error",
              message: "Failed to log health check",
            });
        } else {
          res.json(healthStatus);
        }
      }
    );
  });
});

router.get("/summary", (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const offset = (page - 1) * limit;

  db.get("SELECT COUNT(*) as count FROM health_checks", (err, countRow) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const totalItems = countRow.count;
    const totalPages = Math.ceil(totalItems / limit);

    db.all(
      "SELECT * FROM health_checks ORDER BY timestamp DESC LIMIT ? OFFSET ?",
      [limit, offset],
      (err, rows) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json({
          rows,
          pagination: {
            page,
            limit,
            totalItems,
            totalPages,
          },
        });
      }
    );
  });
});

module.exports = router;
