
const Alert = require("../models/Alert");
const crypto = require("crypto");

// Generate Fingerprint (per user)
const generateFingerprint = (service, error, environment, userId) => {
    const rawData = `${service}-${error}-${environment}-${userId}`;

    return crypto
        .createHash("sha256")
        .update(rawData)
        .digest("hex");
};

// CREATE ALERT
const createAlert = async (req, res) => {
    try {
        const { service, error, severity, environment } = req.body;
        const userId = req.user.id;

        if (!service || !error || !severity || !environment) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const fingerprint = generateFingerprint(
            service,
            error,
            environment,
            userId
        );

        // Check duplicate alert belonging to this user
        const existingAlert = await Alert.findOne({
            fingerprint,
            user: userId
        });

        if (existingAlert) {
            existingAlert.occurrenceCount += 1;
            existingAlert.lastSeen = new Date();

            await existingAlert.save();

            return res.status(200).json({
                success: true,
                message: "Duplicate alert detected. Occurrence count updated.",
                data: existingAlert
            });
        }

        // Create new alert with owner
        const newAlert = await Alert.create({
            service,
            error,
            severity,
            environment,
            fingerprint,
            user: userId,
            occurrenceCount: 1,
            firstSeen: new Date(),
            lastSeen: new Date()
        });

        return res.status(201).json({
            success: true,
            message: "Alert created successfully",
            data: newAlert
        });

    } catch (error) {
        console.error("CREATE ALERT ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALERTS
const getAlerts = async (req, res) => {
    try {
        const {
            severity,
            environment,
            page = 1,
            limit = 10,
            sort = "desc"
        } = req.query;

        const filter = {};

        // Developers see only their own alerts
        if (req.user.role !== "Admin") {
            filter.user = req.user.id;
        }

        if (severity) {
            filter.severity = severity;
        }

        if (environment) {
            filter.environment = environment;
        }

        const currentPage = Math.max(1, parseInt(page, 10) || 1);

        const pageSize = Math.min(
            100,
            Math.max(1, parseInt(limit, 10) || 10)
        );

        const skip = (currentPage - 1) * pageSize;

        const sortOrder = sort === "asc" ? 1 : -1;

        const alerts = await Alert.find(filter)
            .sort({ createdAt: sortOrder })
            .skip(skip)
            .limit(pageSize);

        const totalAlerts = await Alert.countDocuments(filter);

        return res.status(200).json({
            success: true,
            totalAlerts,
            currentPage,
            totalPages: Math.ceil(totalAlerts / pageSize),
            limit: pageSize,
            data: alerts
        });

    } catch (error) {
        console.error("GET ALERTS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE ALERT
const updateAlert = async (req, res) => {
    try {
        const { id } = req.params;
        const { service, error, severity, environment } = req.body;

        // Developers can find only their own alerts
        const filter = { _id: id };

        if (req.user.role !== "Admin") {
            filter.user = req.user.id;
        }

        const alert = await Alert.findOne(filter);

        if (!alert) {
            return res.status(404).json({
                success: false,
                message: "Alert not found"
            });
        }

        if (service !== undefined) alert.service = service;
        if (error !== undefined) alert.error = error;
        if (severity !== undefined) alert.severity = severity;
        if (environment !== undefined) alert.environment = environment;

        // Assign legacy unowned alerts to Admin if Admin updates them
        if (!alert.user && req.user.role === "Admin") {
            alert.user = req.user.id;
        }

        // Regenerate fingerprint using the owner ID
        alert.fingerprint = generateFingerprint(
            alert.service,
            alert.error,
            alert.environment,
            alert.user.toString()
        );

        await alert.save();

        return res.status(200).json({
            success: true,
            message: "Alert updated successfully",
            data: alert
        });

    } catch (error) {
        console.error("UPDATE ALERT ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE ALERT
const deleteAlert = async (req, res) => {
    try {
        const { id } = req.params;

        const filter = { _id: id };

        // Developers can delete only their own alerts
        if (req.user.role !== "Admin") {
            filter.user = req.user.id;
        }

        const deletedAlert = await Alert.findOneAndDelete(filter);

        if (!deletedAlert) {
            return res.status(404).json({
                success: false,
                message: "Alert not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Alert deleted successfully",
            data: deletedAlert
        });

    } catch (error) {
        console.error("DELETE ALERT ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// EXPORT CONTROLLERS
module.exports = {
    createAlert,
    getAlerts,
    updateAlert,
    deleteAlert
};
