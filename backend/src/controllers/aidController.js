const { AidRecord, Beneficiary } = require('../models');
const { validationResult } = require('express-validator');
const { logAction } = require('../utils/logger');

exports.addAid = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { beneficiaryId } = req.body;
        const beneficiary = await Beneficiary.findByPk(beneficiaryId);

        if (!beneficiary) {
            return res.status(404).json({ message: 'Beneficiary not found' });
        }

        const aid = await AidRecord.create(req.body);
        await logAction(req.user.id, 'DISTRIBUTE_AID', { aidId: aid.id, beneficiaryId, amount: req.body.amount }, req.ip);
        res.status(201).json(aid);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getAidByBeneficiary = async (req, res) => {
    try {
        const aidRecords = await AidRecord.findAll({
            where: { beneficiaryId: req.params.beneficiaryId },
            include: [{ model: Beneficiary, as: 'beneficiary', attributes: ['firstName', 'lastName', 'uniqueId'] }]
        });
        res.json(aidRecords);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getAllAid = async (req, res) => {
    try {
        const aidRecords = await AidRecord.findAll({
            include: [{ model: Beneficiary, as: 'beneficiary', attributes: ['firstName', 'lastName', 'uniqueId'] }]
        });
        res.json(aidRecords);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
