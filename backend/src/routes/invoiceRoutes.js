const express = require('express');
const router = express.Router();
const { generateInvoice, getInvoice, getPatientInvoices } = require('../controllers/invoiceController');
const { protect, doctorOnly } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', doctorOnly, generateInvoice);
router.get('/:id', getInvoice);
router.get('/patient/:patientId', getPatientInvoices);

module.exports = router;
