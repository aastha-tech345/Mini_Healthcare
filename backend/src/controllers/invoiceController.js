const Invoice = require('../models/Invoice');
const Patient = require('../models/Patient');

// @desc  Generate an invoice for a patient
// @route POST /api/invoices
const generateInvoice = async (req, res) => {
  const { patientId, medicines, consultationFee } = req.body;
  try {
    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });

    const medicineTotal = (medicines || []).reduce((sum, m) => sum + (m.price || 0), 0);
    const totalAmount = medicineTotal + (consultationFee || 0);

    const invoice = await Invoice.create({
      patient: patientId,
      doctor: req.user._id,
      medicines: medicines || [],
      consultationFee: consultationFee || 0,
      totalAmount,
    });

    const populated = await invoice.populate([
      { path: 'patient', select: 'name age gender contact diagnosis' },
      { path: 'doctor', select: 'name specialization' },
    ]);

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get a single invoice by ID
// @route GET /api/invoices/:id
const getInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('patient', 'name age gender contact diagnosis')
      .populate('doctor', 'name specialization');

    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get all invoices for a patient
// @route GET /api/invoices/patient/:patientId
const getPatientInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ patient: req.params.patientId })
      .populate('doctor', 'name specialization')
      .sort({ createdAt: -1 });
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateInvoice, getInvoice, getPatientInvoices };
