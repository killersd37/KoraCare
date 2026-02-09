const { Beneficiary, AidRecord } = require('../models');
const { validationResult } = require('express-validator');
const { logAction } = require('../utils/logger');

exports.createBeneficiary = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const beneficiary = await Beneficiary.create(req.body);
        await logAction(req.user.id, 'CREATE_BENEFICIARY', { beneficiaryId: beneficiary.id }, req.ip);
        res.status(201).json(beneficiary);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getBeneficiaries = async (req, res) => {
    try {
        const beneficiaries = await Beneficiary.findAll();
        res.json(beneficiaries);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getBeneficiaryById = async (req, res) => {
    try {
        const beneficiary = await Beneficiary.findByPk(req.params.id, {
            include: [{ model: AidRecord, as: 'aidRecords' }]
        });

        if (!beneficiary) {
            return res.status(404).json({ message: 'Beneficiary not found' });
        }

        res.json(beneficiary);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateBeneficiary = async (req, res) => {
    try {
        const beneficiary = await Beneficiary.findByPk(req.params.id);

        if (!beneficiary) {
            return res.status(404).json({ message: 'Beneficiary not found' });
        }

        await beneficiary.update(req.body);
        await logAction(req.user.id, 'UPDATE_BENEFICIARY', { beneficiaryId: beneficiary.id, updates: req.body }, req.ip);
        res.json(beneficiary);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.deleteBeneficiary = async (req, res) => {
    try {
        const beneficiary = await Beneficiary.findByPk(req.params.id);

        if (!beneficiary) {
            return res.status(404).json({ message: 'Beneficiary not found' });
        }

        await beneficiary.destroy();
        await logAction(req.user.id, 'DELETE_BENEFICIARY', { beneficiaryId: req.params.id }, req.ip);
        res.json({ message: 'Beneficiary removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
