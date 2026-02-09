const { Beneficiary, AidRecord, User } = require('../models');

exports.getStats = async (req, res) => {
    try {
        const totalBeneficiaries = await Beneficiary.count();
        const totalAidRecords = await AidRecord.count();
        const totalUsers = await User.count();

        const aidByType = await AidRecord.findAll({
            attributes: ['type', [sequelize.fn('COUNT', sequelize.col('type')), 'count']],
            group: ['type']
        });

        // Basic aggregation for total amount (this might need to be cast depending on DB)
        const totalAidAmount = await AidRecord.sum('amount');

        res.json({
            beneficiaries: totalBeneficiaries,
            aidRecords: totalAidRecords,
            users: totalUsers,
            totalAidAmount: totalAidAmount || 0,
            aidByType
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
