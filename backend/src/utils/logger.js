const { AuditLog } = require('../models');

const logAction = async (userId, action, details, ipAddress) => {
    try {
        await AuditLog.create({
            userId,
            action,
            details: JSON.stringify(details),
            ipAddress
        });
    } catch (error) {
        console.error('Audit Log Error:', error);
    }
};

module.exports = { logAction };
