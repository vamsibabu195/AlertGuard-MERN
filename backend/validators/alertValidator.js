
const { body, validationResult } = require("express-validator");

const validateAlert = [
    body("service")
        .trim()
        .notEmpty()
        .withMessage("Service is required"),

    body("error")
        .trim()
        .notEmpty()
        .withMessage("Error message is required"),

    body("severity")
        .isIn(["Low", "Medium", "High", "Critical", "Warning"])
        .withMessage("Invalid severity value"),

    body("environment")
        .isIn(["Development", "Testing", "Production"])
        .withMessage("Invalid environment value"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = { validateAlert };
