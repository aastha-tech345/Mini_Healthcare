import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL });

// Attach token to every request if available
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// Auth
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const getProfile = () => API.get('/auth/profile');
export const updateProfile = (data) => API.put('/auth/profile', data);
export const changePassword = (data) => API.put('/auth/change-password', data);

// Patients
export const getPatients = () => API.get('/patients');
export const getPatient = (id) => API.get(`/patients/${id}`);
export const createPatient = (data) => API.post('/patients', data);
export const updatePatient = (id, data) => API.put(`/patients/${id}`, data);
export const deletePatient = (id) => API.delete(`/patients/${id}`);

// Admin
export const adminGetDoctors = () => API.get('/admin/doctors');
export const adminRegisterDoctor = (data) => API.post('/admin/doctors', data);
export const adminGetPatients = () => API.get('/admin/patients');
export const adminRegisterPatient = (data) => API.post('/admin/patients', data);
export const adminAssignPatient = (patientId, doctorId) =>
  API.put(`/admin/patients/${patientId}/assign`, { doctorId });

// Doctor
export const doctorGetPatients = () => API.get('/doctor/patients');
export const doctorGetPatientDetails = (id) => API.get(`/doctor/patients/${id}`);
export const doctorAddPrescription = (patientId, data) =>
  API.post(`/doctor/patients/${patientId}/prescriptions`, data);

// Invoices
export const generateInvoice = (data) => API.post('/invoices', data);
export const getInvoice = (id) => API.get(`/invoices/${id}`);
export const getPatientInvoices = (patientId) => API.get(`/invoices/patient/${patientId}`);
