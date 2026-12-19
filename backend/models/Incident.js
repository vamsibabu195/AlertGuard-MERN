
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        status: {
    type: String,
    enum: ["OPEN", "IN_PROGRESS", "RESOLVED"],
    default: "OPEN"
},

        severity: {
            type: String,
            enum: ["Low", "Medium", "High", "Critical", "Warning"],
            default: "Medium"
        },

        alerts: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Alert"
            }
        ],

        firstSeen: {
            type: Date,
            default: Date.now
        },

        lastSeen: {
            type: Date,
            default: Date.now
        },

        resolvedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Incident = mongoose.model("Incident", incidentSchema);

module.exports = Incident;
