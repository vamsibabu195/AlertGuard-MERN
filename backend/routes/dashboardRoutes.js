const express = require("express");
const router = express.Router();

const { getDashboardStats } = require("../controllers/dashboardController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

router.get(
    "/stats",
    authMiddleware,
    roleMiddleware("Admin", "Developer", "Viewer"),
    getDashboardStats
);

module.exports = router;
