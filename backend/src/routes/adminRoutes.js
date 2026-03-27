const express = require('express');
const router = express.Router();
const {
  registerDoctor,
  getDoctors,
  registerPatient,
  getAllPatients,
  assignPatient,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// All admin routes require auth + admin role
router.use(protect, adminOnly);

router.route('/doctors').get(getDoctors).post(registerDoctor);
router.route('/patients').get(getAllPatients).post(registerPatient);
router.put('/patients/:id/assign', assignPatient);

module.exports = router;
