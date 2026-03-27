import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  doctorGetPatientDetails,
  doctorAddPrescription,
  generateInvoice,
  getPatientInvoices,
} from '../../services/api';
import { styles } from './doctorStyles';

const emptyMedicine = { name: '', dosage: '', frequency: '', duration: '' };

const PatientDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Prescription form
  const [medicines, setMedicines] = useState([{ ...emptyMedicine }]);
  const [notes, setNotes] = useState('');
  const [rxSuccess, setRxSuccess] = useState('');
  const [rxError, setRxError] = useState('');

  // Invoice form
  const [invoiceMeds, setInvoiceMeds] = useState([{ name: '', price: '' }]);
  const [consultationFee, setConsultationFee] = useState('');
  const [invoiceError, setInvoiceError] = useState('');
  const [pastInvoices, setPastInvoices] = useState([]);

  useEffect(() => {
    doctorGetPatientDetails(id)
      .then(({ data }) => {
        setPatient(data.patient);
        setPrescriptions(data.prescriptions);
      })
      .catch(() => setError('Failed to load patient details'))
      .finally(() => setLoading(false));

    getPatientInvoices(id)
      .then(({ data }) => setPastInvoices(data))
      .catch(() => {});
  }, [id]);

  // Prescription handlers
  const updateMedicine = (index, field, value) => {
    setMedicines(medicines.map((m, i) => (i === index ? { ...m, [field]: value } : m)));
  };

  const addMedicineRow = () => setMedicines([...medicines, { ...emptyMedicine }]);

  const removeMedicineRow = (index) => {
    if (medicines.length === 1) return;
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const handleSavePrescription = async (e) => {
    e.preventDefault();
    setRxError('');
    setRxSuccess('');
    try {
      const { data } = await doctorAddPrescription(id, { medicines, notes });
      setPrescriptions([data, ...prescriptions]);
      setMedicines([{ ...emptyMedicine }]);
      setNotes('');
      setRxSuccess('Prescription saved successfully.');
    } catch (err) {
      setRxError(err.response?.data?.message || 'Failed to save prescription');
    }
  };

  // Invoice handlers
  const updateInvoiceMed = (index, field, value) => {
    setInvoiceMeds(invoiceMeds.map((m, i) => (i === index ? { ...m, [field]: value } : m)));
  };

  const handleGenerateInvoice = async (e) => {
    e.preventDefault();
    setInvoiceError('');
    try {
      const payload = {
        patientId: id,
        consultationFee: parseFloat(consultationFee) || 0,
        medicines: invoiceMeds
          .filter((m) => m.name.trim())
          .map((m) => ({ name: m.name, price: parseFloat(m.price) || 0 })),
      };
      const { data } = await generateInvoice(payload);
      setPastInvoices([data, ...pastInvoices]);
      setInvoiceMeds([{ name: '', price: '' }]);
      setConsultationFee('');
      navigate(`/invoice/${data._id}`);
    } catch (err) {
      setInvoiceError(err.response?.data?.message || 'Failed to generate invoice');
    }
  };

  if (loading) return <div style={{ padding: '32px' }}>Loading...</div>;
  if (!patient) return <div style={{ padding: '32px', color: 'red' }}>{error || 'Patient not found'}</div>;

  return (
    <div style={{ padding: '28px', maxWidth: '900px', margin: '0 auto' }}>
      <button onClick={() => navigate('/doctor')} style={{ ...styles.secondaryBtn, marginBottom: '20px' }}>
        ← Back to Dashboard
      </button>

      {/* Patient Info */}
      <div style={styles.card}>
        <p style={styles.sectionTitle}>Patient Information</p>
        <div style={localStyles.infoGrid}>
          <InfoRow label="Name" value={patient.name} />
          <InfoRow label="Age" value={patient.age} />
          <InfoRow label="Gender" value={patient.gender} />
          <InfoRow label="Contact" value={patient.contact} />
          <InfoRow label="Address" value={patient.address || '—'} />
          <InfoRow label="Diagnosis" value={patient.diagnosis || '—'} />
          <InfoRow label="Status" value={<span style={styles.statusBadge(patient.status)}>{patient.status}</span>} />
        </div>
      </div>

      {/* Add Prescription */}
      <div style={styles.card}>
        <p style={styles.sectionTitle}>Add Prescription</p>
        {rxSuccess && <p style={styles.success}>{rxSuccess}</p>}
        {rxError && <p style={styles.error}>{rxError}</p>}
        <form onSubmit={handleSavePrescription}>
          {medicines.map((med, i) => (
            <div key={i} style={localStyles.medRow}>
              <input style={{ ...styles.input, flex: 2 }} placeholder="Medicine name" value={med.name}
                onChange={(e) => updateMedicine(i, 'name', e.target.value)} required />
              <input style={{ ...styles.input, flex: 1 }} placeholder="Dosage" value={med.dosage}
                onChange={(e) => updateMedicine(i, 'dosage', e.target.value)} />
              <input style={{ ...styles.input, flex: 1 }} placeholder="Frequency" value={med.frequency}
                onChange={(e) => updateMedicine(i, 'frequency', e.target.value)} />
              <input style={{ ...styles.input, flex: 1 }} placeholder="Duration" value={med.duration}
                onChange={(e) => updateMedicine(i, 'duration', e.target.value)} />
              <button type="button" style={{ ...styles.dangerBtn, marginBottom: '12px' }}
                onClick={() => removeMedicineRow(i)}>✕</button>
            </div>
          ))}
          <button type="button" style={{ ...styles.secondaryBtn, marginBottom: '12px' }} onClick={addMedicineRow}>
            + Add Medicine
          </button>
          <textarea style={styles.textarea} placeholder="Notes / instructions..." value={notes}
            onChange={(e) => setNotes(e.target.value)} />
          <button style={styles.btn} type="submit">Save Prescription</button>
        </form>
      </div>

      {/* Prescription History */}
      <div style={styles.card}>
        <p style={styles.sectionTitle}>Prescription History</p>
        {prescriptions.length === 0 ? (
          <p style={styles.empty}>No prescriptions yet.</p>
        ) : (
          prescriptions.map((rx) => (
            <div key={rx._id} style={localStyles.rxCard}>
              <div style={localStyles.rxHeader}>
                <span style={localStyles.rxDate}>{new Date(rx.createdAt).toLocaleDateString()}</span>
                <span style={localStyles.rxDoctor}>Dr. {rx.doctor?.name}</span>
              </div>
              <table style={{ ...styles.table, marginTop: '8px' }}>
                <thead>
                  <tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th></tr>
                </thead>
                <tbody>
                  {rx.medicines.map((m, i) => (
                    <tr key={i}>
                      <td>{m.name}</td>
                      <td>{m.dosage || '—'}</td>
                      <td>{m.frequency || '—'}</td>
                      <td>{m.duration || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {rx.notes && <p style={localStyles.rxNotes}>Notes: {rx.notes}</p>}
            </div>
          ))
        )}
      </div>

      {/* Generate Invoice */}
      <div style={styles.card}>
        <p style={styles.sectionTitle}>Generate Invoice</p>
        {invoiceError && <p style={styles.error}>{invoiceError}</p>}
        <form onSubmit={handleGenerateInvoice} style={styles.form}>
          <label style={localStyles.fieldLabel}>Consultation Fee (₹)</label>
          <input style={styles.input} type="number" min="0" placeholder="e.g. 500"
            value={consultationFee} onChange={(e) => setConsultationFee(e.target.value)} required />

          <label style={{ ...localStyles.fieldLabel, marginBottom: '8px' }}>Medicines &amp; Prices</label>
          {invoiceMeds.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input style={{ ...styles.input, marginBottom: 0, flex: 2 }} placeholder="Medicine name"
                value={m.name} onChange={(e) => updateInvoiceMed(i, 'name', e.target.value)} />
              <input style={{ ...styles.input, marginBottom: 0, flex: 1 }} type="number" min="0" placeholder="Price (₹)"
                value={m.price} onChange={(e) => updateInvoiceMed(i, 'price', e.target.value)} />
              <button type="button" style={{ ...styles.dangerBtn, alignSelf: 'center' }}
                onClick={() => setInvoiceMeds(invoiceMeds.filter((_, idx) => idx !== i))}>✕</button>
            </div>
          ))}
          <button type="button" style={{ ...styles.secondaryBtn, marginBottom: '16px' }}
            onClick={() => setInvoiceMeds([...invoiceMeds, { name: '', price: '' }])}>
            + Add Medicine
          </button>
          <button style={styles.btn} type="submit">Generate &amp; View Invoice</button>
        </form>
      </div>

      {/* Past Invoices */}
      {pastInvoices.length > 0 && (
        <div style={styles.card}>
          <p style={styles.sectionTitle}>Past Invoices</p>
          <table style={styles.table}>
            <thead><tr><th>Date</th><th>Total (₹)</th><th>Action</th></tr></thead>
            <tbody>
              {pastInvoices.map((inv) => (
                <tr key={inv._id}>
                  <td>{new Date(inv.date).toLocaleDateString()}</td>
                  <td>₹{inv.totalAmount.toFixed(2)}</td>
                  <td>
                    <button style={styles.secondaryBtn} onClick={() => navigate(`/invoice/${inv._id}`)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Small helper to display a label + value pair
const InfoRow = ({ label, value }) => (
  <div style={localStyles.infoRow}>
    <span style={localStyles.fieldLabel}>{label}</span>
    <span>{value}</span>
  </div>
);

// Styles specific to this page (shared styles come from doctorStyles.js)
const localStyles = {
  infoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' },
  infoRow: { display: 'flex', flexDirection: 'column', marginBottom: '4px' },
  fieldLabel: { fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', marginBottom: '2px' },
  medRow: { display: 'flex', gap: '8px', alignItems: 'flex-start', flexWrap: 'wrap' },
  rxCard: { borderLeft: '3px solid #0f9d58', paddingLeft: '12px', marginBottom: '20px' },
  rxHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '4px' },
  rxDate: { fontWeight: '600', fontSize: '0.9rem' },
  rxDoctor: { color: '#888', fontSize: '0.85rem' },
  rxNotes: { marginTop: '8px', color: '#555', fontSize: '0.9rem', fontStyle: 'italic' },
};

export default PatientDetailPage;
