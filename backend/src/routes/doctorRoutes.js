const express = require('express');
const router = express.Router();
const { getAssignedPatients, getPatientDetails, addPrescription } = require('../controllers/doctorController');
const { protect, doctorOnly } = require('../middleware/authMiddleware');

router.use(protect, doctorOnly);

router.get('/patients', getAssignedPatients);
router.get('/patients/:id', getPatientDetails);
router.post('/patients/:id/prescriptions', addPrescription);

module.exports = router;
