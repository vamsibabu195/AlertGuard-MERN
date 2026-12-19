
const Alert = require("../models/Alert");
const Incident = require("../models/Incident");

// GET DASHBOARD STATISTICS
const getDashboardStats = async (req, res, next) => {
    try {

        // 1. Get total counts
        const totalAlerts = await Alert.countDocuments();

        const totalIncidents = await Incident.countDocuments();

        // 2. Get incident status counts
        const openIncidents = await Incident.countDocuments({
            status: "OPEN"
        });

        const inProgressIncidents = await Incident.countDocuments({
            status: "IN_PROGRESS"
        });

        const resolvedIncidents = await Incident.countDocuments({
            status: "RESOLVED"
        });

        // 3. Alert severity distribution
        const alertSeverityDistribution = await Alert.aggregate([
            {
                $group: {
                    _id: "$severity",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            },
            {
                $project: {
                    _id: 0,
                    severity: "$_id",
                    count: 1
                }
            }
        ]);

        // 4. Incident severity distribution
        const incidentSeverityDistribution = await Incident.aggregate([
            {
                $group: {
                    _id: "$severity",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            },
            {
                $project: {
                    _id: 0,
                    severity: "$_id",
                    count: 1
                }
            }
        ]);

        // 5. Send dashboard response
        return res.status(200).json({
            success: true,
            message: "Dashboard statistics fetched successfully",

            data: {
                totalAlerts,
                totalIncidents,

                incidents: {
                    open: openIncidents,
                    inProgress: inProgressIncidents,
                    resolved: resolvedIncidents
                },

                alertSeverityDistribution,
                incidentSeverityDistribution
            }
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getDashboardStats
};
