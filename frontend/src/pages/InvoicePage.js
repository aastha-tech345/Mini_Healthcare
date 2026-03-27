import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getInvoice } from '../services/api';

const InvoicePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getInvoice(id)
      .then(({ data }) => setInvoice(data))
      .catch(() => setError('Failed to load invoice'));
  }, [id]);

  if (error) return <div style={{ padding: '32px', color: 'red' }}>{error}</div>;
  if (!invoice) return <div style={{ padding: '32px' }}>Loading...</div>;

  const { patient, doctor, medicines, consultationFee, totalAmount, date } = invoice;

  return (
    <div style={styles.wrapper}>
      {/* Action bar — hidden on print */}
      <div style={styles.actionBar} className="no-print">
        <button onClick={() => navigate(-1)} style={styles.backBtn}>← Back</button>
        <button onClick={() => window.print()} style={styles.printBtn}>🖨 Print / Save PDF</button>
      </div>

      {/* Invoice document */}
      <div style={styles.invoice} id="invoice">
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h2 style={styles.hospitalName}>City Hospital</h2>
            <p style={styles.hospitalSub}>Patient Management System</p>
          </div>
          <div style={styles.invoiceMeta}>
            <p style={styles.invoiceTitle}>INVOICE</p>
            <p style={styles.metaLine}>Date: {new Date(date).toLocaleDateString()}</p>
            <p style={styles.metaLine}>Invoice #: {invoice._id.slice(-8).toUpperCase()}</p>
          </div>
        </div>

        <hr style={styles.divider} />

        {/* Patient & Doctor info */}
        <div style={styles.infoRow}>
          <div style={styles.infoBlock}>
            <p style={styles.infoLabel}>BILLED TO</p>
            <p style={styles.infoName}>{patient.name}</p>
            <p style={styles.infoDetail}>Age: {patient.age} · {patient.gender}</p>
            <p style={styles.infoDetail}>Contact: {patient.contact}</p>
            {patient.diagnosis && <p style={styles.infoDetail}>Diagnosis: {patient.diagnosis}</p>}
          </div>
          <div style={styles.infoBlock}>
            <p style={styles.infoLabel}>DOCTOR</p>
            <p style={styles.infoName}>Dr. {doctor.name}</p>
            {doctor.specialization && <p style={styles.infoDetail}>{doctor.specialization}</p>}
          </div>
        </div>

        <hr style={styles.divider} />

        {/* Line items */}
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Description</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Consultation Fee</td>
              <td style={{ ...styles.td, textAlign: 'right' }}>₹{consultationFee.toFixed(2)}</td>
            </tr>
            {medicines.map((m, i) => (
              <tr key={i}>
                <td style={styles.td}>Medicine — {m.name}</td>
                <td style={{ ...styles.td, textAlign: 'right' }}>₹{m.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Total */}
        <div style={styles.totalRow}>
          <span style={styles.totalLabel}>Total Amount</span>
          <span style={styles.totalValue}>₹{totalAmount.toFixed(2)}</span>
        </div>

        <hr style={styles.divider} />
        <p style={styles.footer}>Thank you for choosing City Hospital. Get well soon.</p>
      </div>

      {/* Print styles injected inline */}
      <style>{`@media print { .no-print { display: none !important; } body { background: white; } }`}</style>
    </div>
  );
};

const styles = {
  wrapper: { padding: '24px', maxWidth: '760px', margin: '0 auto' },
  actionBar: { display: 'flex', justifyContent: 'space-between', marginBottom: '16px' },
  backBtn: { padding: '8px 16px', background: '#fff', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' },
  printBtn: { padding: '8px 20px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  invoice: { background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  hospitalName: { margin: 0, fontSize: '1.5rem', color: '#1a73e8' },
  hospitalSub: { margin: '4px 0 0', color: '#888', fontSize: '0.85rem' },
  invoiceMeta: { textAlign: 'right' },
  invoiceTitle: { fontSize: '1.4rem', fontWeight: '700', color: '#333', margin: 0 },
  metaLine: { margin: '4px 0 0', color: '#555', fontSize: '0.85rem' },
  divider: { border: 'none', borderTop: '1px solid #e0e0e0', margin: '20px 0' },
  infoRow: { display: 'flex', justifyContent: 'space-between', gap: '24px' },
  infoBlock: { flex: 1 },
  infoLabel: { fontSize: '0.7rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 6px' },
  infoName: { fontWeight: '600', fontSize: '1rem', margin: '0 0 4px' },
  infoDetail: { color: '#555', fontSize: '0.85rem', margin: '2px 0' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '8px' },
  thead: { background: '#f8f9fa' },
  th: { padding: '10px 12px', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', color: '#555', borderBottom: '2px solid #e0e0e0' },
  td: { padding: '10px 12px', borderBottom: '1px solid #f0f0f0', fontSize: '0.9rem', color: '#333' },
  totalRow: { display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '32px', marginTop: '16px', padding: '12px 0' },
  totalLabel: { fontSize: '1rem', fontWeight: '600', color: '#333' },
  totalValue: { fontSize: '1.3rem', fontWeight: '700', color: '#1a73e8' },
  footer: { textAlign: 'center', color: '#aaa', fontSize: '0.8rem', marginTop: '8px' },
};

export default InvoicePage;
