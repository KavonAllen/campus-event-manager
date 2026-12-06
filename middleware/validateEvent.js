
const validateEvent = (req, res, next) => {
    const { title, description, location, date, organizer } = req.body;

    const missingFields = [];

    // Check that all required text fields are valid strings
    const requiredTextFields = {
        title,
        description,
        location,
        organizer
    };

    for (const [field, value] of Object.entries(requiredTextFields)) {
        if (typeof value !== 'string' || !value.trim()) {
            missingFields.push(field);
        }
    }

    // Check that a date was provided
    if (!date) {
        missingFields.push('date');
    }

    // Return an error if required fields are missing or invalid
    if (missingFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Please provide all required event fields.',
            missingFields
        });
    }

    // Check that the date is valid
    if (typeof date !== 'string' || isNaN(Date.parse(date))) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid event date.'
        });
    }

    next();
};

module.exports = validateEvent;
