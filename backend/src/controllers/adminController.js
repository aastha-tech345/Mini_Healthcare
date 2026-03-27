const User = require('../models/User');
const Patient = require('../models/Patient');

// @desc  Register a doctor (admin only)
// @route POST /api/admin/doctors
const registerDoctor = async (req, res) => {
  const { name, email, password, specialization } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });

    const doctor = await User.create({ name, email, password, role: 'doctor', specialization });
    res.status(201).json({
      _id: doctor._id,
      name: doctor.name,
      email: doctor.email,
      role: doctor.role,
      specialization: doctor.specialization,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get all doctors
// @route GET /api/admin/doctors
const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Register a patient (admin only)
// @route POST /api/admin/patients
const registerPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get all patients (admin view with doctor info)
// @route GET /api/admin/patients
const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find().populate('assignedDoctor', 'name email specialization');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Assign a patient to a doctor
// @route PUT /api/admin/patients/:id/assign
const assignPatient = async (req, res) => {
  const { doctorId } = req.body;
  try {
    const doctor = await User.findOne({ _id: doctorId, role: 'doctor' });
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { assignedDoctor: doctorId },
      { new: true }
    ).populate('assignedDoctor', 'name email');

    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerDoctor, getDoctors, registerPatient, getAllPatients, assignPatient };
