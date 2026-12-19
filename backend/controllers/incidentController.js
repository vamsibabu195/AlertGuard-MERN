
const Incident = require("../models/Incident");
const Alert = require("../models/Alert");

// CREATE INCIDENT
const createIncident = async (req, res, next) => {
    try {
        const { title, description, severity, alerts } = req.body;

        if (!title || !severity) {
            return res.status(400).json({
                success: false,
                message: "Title and severity are required"
            });
        }

        if (alerts !== undefined && !Array.isArray(alerts)) {
            return res.status(400).json({
                success: false,
                message: "Alerts must be an array"
            });
        }

        if (alerts?.length) {
            const existingAlerts = await Alert.find({
                _id: { $in: alerts }
            });

            if (existingAlerts.length !== new Set(alerts).size) {
                return res.status(400).json({
                    success: false,
                    message: "One or more alert IDs are invalid"
                });
            }
        }

        const incident = await Incident.create({
            title,
            description,
            severity,
            alerts: alerts || [],
            status: "OPEN",
            firstSeen: new Date(),
            lastSeen: new Date()
        });

        return res.status(201).json({
            success: true,
            message: "Incident created successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL INCIDENTS
const getAllIncidents = async (req, res, next) => {
    try {
        const incidents = await Incident.find()
            .populate("alerts")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: incidents.length,
            data: incidents
        });

    } catch (error) {
        next(error);
    }
};


// GET INCIDENT BY ID
const getIncidentById = async (req, res, next) => {
    try {
        const incident = await Incident.findById(req.params.id)
            .populate("alerts");

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE INCIDENT STATUS
const updateIncidentStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        incident.status = status;

        if (status === "RESOLVED") {
            incident.resolvedAt = new Date();
        } else {
            incident.resolvedAt = null;
        }

        await incident.save();
        await incident.populate("alerts");

        return res.status(200).json({
            success: true,
            message: "Incident status updated successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE INCIDENT DETAILS
const updateIncident = async (req, res, next) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "severity",
            "alerts"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided for update"
            });
        }

        if (updateData.alerts !== undefined) {
            if (!Array.isArray(updateData.alerts)) {
                return res.status(400).json({
                    success: false,
                    message: "Alerts must be an array"
                });
            }

            const existingAlerts = await Alert.find({
                _id: { $in: updateData.alerts }
            });

            if (existingAlerts.length !== new Set(updateData.alerts).size) {
                return res.status(400).json({
                    success: false,
                    message: "One or more alert IDs are invalid"
                });
            }
        }

        const incident = await Incident.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate("alerts");

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Incident updated successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// RESOLVE INCIDENT
const resolveIncident = async (req, res, next) => {
    try {
        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        if (incident.status === "RESOLVED") {
            await incident.populate("alerts");

            return res.status(200).json({
                success: true,
                message: "Incident is already resolved",
                data: incident
            });
        }

        incident.status = "RESOLVED";
        incident.resolvedAt = new Date();

        await incident.save();
        await incident.populate("alerts");

        return res.status(200).json({
            success: true,
            message: "Incident resolved successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// DELETE INCIDENT
const deleteIncident = async (req, res, next) => {
    try {
        const incident = await Incident.findByIdAndDelete(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Incident deleted successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// EXPORT
module.exports = {
    createIncident,
    getAllIncidents,
    getIncidentById,
    updateIncidentStatus,
    updateIncident,
    resolveIncident,
    deleteIncident
};
