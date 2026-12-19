const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const validateObjectId = require("../middlewares/validateObjectId");

const {
    createIncident,
    getAllIncidents,
    getIncidentById,
    updateIncidentStatus,
    updateIncident,
    resolveIncident,
    deleteIncident
} = require("../controllers/incidentController");

// Every incident endpoint requires a valid JWT.
router.use(authMiddleware);

// Read access is available to all authenticated application roles.
router.get("/", roleMiddleware("Admin", "Developer", "Viewer"), getAllIncidents);
router.get("/:id", roleMiddleware("Admin", "Developer", "Viewer"), validateObjectId, getIncidentById);

// Only Admins and Developers can modify incidents.
router.post("/", roleMiddleware("Admin", "Developer"), createIncident);
router.patch("/:id/status", roleMiddleware("Admin", "Developer"), validateObjectId, updateIncidentStatus);
router.put("/:id", roleMiddleware("Admin", "Developer"), validateObjectId, updateIncident);
router.patch("/:id/resolve", roleMiddleware("Admin", "Developer"), validateObjectId, resolveIncident);
router.delete("/:id", roleMiddleware("Admin", "Developer"), validateObjectId, deleteIncident);

module.exports = router;
