const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
    createBeneficiary,
    getBeneficiaries,
    getBeneficiaryById,
    updateBeneficiary,
    deleteBeneficiary
} = require('../controllers/beneficiaryController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .post(protect, authorize('Admin', 'Agent', 'Supervisor'), [
        check('firstName', 'First name is required').not().isEmpty(),
        check('lastName', 'Last name is required').not().isEmpty(),
        // Add more validations as needed
    ], createBeneficiary)
    .get(protect, getBeneficiaries);

router.route('/:id')
    .get(protect, getBeneficiaryById)
    .put(protect, authorize('Admin', 'Agent', 'Supervisor'), updateBeneficiary)
    .delete(protect, authorize('Admin'), deleteBeneficiary);

module.exports = router;
