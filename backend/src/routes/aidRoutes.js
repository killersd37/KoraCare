const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { addAid, getAidByBeneficiary, getAllAid } = require('../controllers/aidController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/', protect, authorize('Admin', 'Agent', 'Supervisor'), [
    check('beneficiaryId', 'Beneficiary ID is required').not().isEmpty(),
    check('type', 'Type of aid is required').not().isEmpty(),
    check('amount', 'Amount is required').isNumeric()
], addAid);

router.get('/beneficiary/:beneficiaryId', protect, getAidByBeneficiary);
router.get('/', protect, authorize('Admin', 'Supervisor'), getAllAid);

module.exports = router;
