const Patient = require('../models/Patient');
const Prescription = require('../models/Prescription');

// @desc  Get patients assigned to the logged-in doctor
// @route GET /api/doctor/patients
const getAssignedPatients = async (req, res) => {
  try {
    const patients = await Patient.find({ assignedDoctor: req.user._id });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get a single patient's details + their prescriptions (doctor must be assigned)
// @route GET /api/doctor/patients/:id
const getPatientDetails = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      _id: req.params.id,
      assignedDoctor: req.user._id,
    });
    if (!patient) return res.status(404).json({ message: 'Patient not found or not assigned to you' });

    const prescriptions = await Prescription.find({ patient: req.params.id })
      .populate('doctor', 'name')
      .sort({ createdAt: -1 });

    res.json({ patient, prescriptions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Add a prescription for an assigned patient
// @route POST /api/doctor/patients/:id/prescriptions
const addPrescription = async (req, res) => {
  const { medicines, notes } = req.body;
  try {
    // Ensure the patient is assigned to this doctor
    const patient = await Patient.findOne({
      _id: req.params.id,
      assignedDoctor: req.user._id,
    });
    if (!patient) return res.status(403).json({ message: 'Not authorized for this patient' });

    const prescription = await Prescription.create({
      patient: req.params.id,
      doctor: req.user._id,
      medicines,
      notes,
    });

    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAssignedPatients, getPatientDetails, addPrescription };
