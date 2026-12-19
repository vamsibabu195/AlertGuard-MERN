const generateFingerprint = require("./utils/fingerprint");

const fingerprint1 = generateFingerprint(
    "Payment Service",
    "Payment API Failed",
    "Production"
);

const fingerprint2 = generateFingerprint(
    "Payment Service",
    "Payment API Failed",
    "Production"
);

const fingerprint3 = generateFingerprint(
    "Payment Service",
    "Database Connection Failed",
    "Production"
);

console.log("Fingerprint 1:", fingerprint1);
console.log("Fingerprint 2:", fingerprint2);
console.log("Fingerprint 3:", fingerprint3);

console.log("Same alerts:", fingerprint1 === fingerprint2);
console.log("Different alerts:", fingerprint1 !== fingerprint3);
