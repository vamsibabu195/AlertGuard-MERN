
const crypto = require("crypto");

const generateFingerprint = (service, error, environment) => {

    const normalizedService = service.trim().toLowerCase();
    const normalizedError = error.trim().toLowerCase();
    const normalizedEnvironment = environment.trim().toLowerCase();

    const fingerprintData = `${normalizedService}-${normalizedError}-${normalizedEnvironment}`;

    const fingerprint = crypto
        .createHash("sha256")
        .update(fingerprintData)
        .digest("hex");

    return fingerprint;
};

module.exports = generateFingerprint;
