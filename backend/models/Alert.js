
const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
    {
        service: {
            type: String,
            required: true
        },

        error: {
            type: String,
            required: true
        },

        environment: {
            type: String,
            required: true,
            enum: ["Development", "Testing", "Production"]
        },

        severity: {
            type: String,
            enum: ["Low", "Medium", "High", "Critical", "Warning"],
            required: true
        },

        fingerprint: {
            type: String,
            required: true
        },

        // Alert owner
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Duplicate alert tracking
        occurrenceCount: {
            type: Number,
            default: 1
        },

        firstSeen: {
            type: Date,
            default: Date.now
        },

        lastSeen: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate fingerprint documents
alertSchema.index(
    { fingerprint: 1 },
    { unique: true }
);

const Alert = mongoose.model("Alert", alertSchema);

module.exports = Alert;
