
const express = require("express");
const router = express.Router();

const { validateAlert } = require("../validators/alertValidator");
const validateObjectId = require("../middlewares/validateObjectId");

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    createAlert,
    getAlerts,
    updateAlert,
    deleteAlert
} = require("../controllers/alertController");


// CREATE
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Developer", "Admin"),
    validateAlert,
    createAlert
);

// READ
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Developer", "Admin", "Viewer"),
    getAlerts
);

// UPDATE
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Developer", "Admin"),
    validateObjectId,
    validateAlert,
    updateAlert
);

// DELETE
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Developer", "Admin"),
    validateObjectId,
    deleteAlert
);





module.exports = router;
