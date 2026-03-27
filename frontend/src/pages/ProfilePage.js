import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, changePassword } from '../services/api';

// Returns an error string if invalid, or null if valid
const validateProfileForm = ({ name, email }) => {
  if (!name || name.trim().length < 2) return 'Name must be at least 2 characters';
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return 'Please enter a valid email';
  return null;
};

const validatePasswordForm = ({ currentPassword, newPassword, confirmPassword }) => {
  if (!currentPassword) return 'Current password is required';
  if (!newPassword || newPassword.length < 6) return 'New password must be at least 6 characters';
  if (newPassword !== confirmPassword) return 'New passwords do not match';
  return null;
};

const ProfilePage = () => {
  const { user, updateUser } = useAuth();

  // Profile form
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    specialization: user?.specialization || '',
  });
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);

  // Password form
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleProfileChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    const error = validateProfileForm(profile);
    if (error) return setProfileError(error);

    setProfileLoading(true);
    try {
      const { data } = await updateProfile(profile);
      updateUser(data); // sync name/email in navbar and localStorage
      setProfileSuccess('Profile updated successfully.');
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = (e) =>
    setPasswords({ ...passwords, [e.target.name]: e.target.value });

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    const error = validatePasswordForm(passwords);
    if (error) return setPasswordError(error);

    setPasswordLoading(true);
    try {
      const { data } = await changePassword(passwords);
      setPasswordSuccess(data.message);
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  // Simple password strength label
  const getPasswordStrength = (password) => {
    if (!password) return null;
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    const colors = ['', '#d93025', '#f29900', '#1a73e8', '#0f9d58', '#0f9d58'];
    return <span style={{ color: colors[score], fontSize: '0.8rem' }}>{labels[score]}</span>;
  };

  return (
    <div style={styles.page}>
      <h2>My Profile</h2>
      <p style={styles.subtitle}>
        <span style={styles.roleBadge}>{user?.role}</span> {user?.email}
      </p>

      <div style={styles.grid}>
        {/* Edit Profile */}
        <section style={styles.card}>
          <h3 style={styles.cardTitle}>Edit Profile</h3>

          {profileSuccess && <p style={styles.success}>{profileSuccess}</p>}
          {profileError && <p style={styles.error}>{profileError}</p>}

          <form onSubmit={handleProfileSubmit} noValidate>
            <FormField label="Full Name">
              <input style={styles.input} name="name" value={profile.name}
                onChange={handleProfileChange} placeholder="Full name" required />
            </FormField>

            <FormField label="Email">
              <input style={styles.input} name="email" type="email" value={profile.email}
                onChange={handleProfileChange} placeholder="Email address" required />
            </FormField>

            {user?.role === 'doctor' && (
              <FormField label="Specialization">
                <input style={styles.input} name="specialization" value={profile.specialization}
                  onChange={handleProfileChange} placeholder="e.g. Cardiology" />
              </FormField>
            )}

            <button style={styles.btn} type="submit" disabled={profileLoading}>
              {profileLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </section>

        {/* Change Password */}
        <section style={styles.card}>
          <h3 style={styles.cardTitle}>Change Password</h3>

          {passwordSuccess && <p style={styles.success}>{passwordSuccess}</p>}
          {passwordError && <p style={styles.error}>{passwordError}</p>}

          <form onSubmit={handlePasswordSubmit} noValidate>
            <FormField label="Current Password">
              <input style={styles.input} name="currentPassword" type="password"
                value={passwords.currentPassword} onChange={handlePasswordChange}
                placeholder="Enter current password" required />
            </FormField>

            <FormField label="New Password">
              <input style={styles.input} name="newPassword" type="password"
                value={passwords.newPassword} onChange={handlePasswordChange}
                placeholder="Min. 6 characters" required />
              {getPasswordStrength(passwords.newPassword)}
            </FormField>

            <FormField label="Confirm New Password">
              <input style={styles.input} name="confirmPassword" type="password"
                value={passwords.confirmPassword} onChange={handlePasswordChange}
                placeholder="Repeat new password" required />
              {passwords.confirmPassword && (
                <p style={passwords.newPassword === passwords.confirmPassword ? styles.match : styles.noMatch}>
                  {passwords.newPassword === passwords.confirmPassword
                    ? '✓ Passwords match'
                    : '✗ Passwords do not match'}
                </p>
              )}
            </FormField>

            <button style={styles.btn} type="submit" disabled={passwordLoading}>
              {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

// Wraps a label + input together
const FormField = ({ label, children }) => (
  <div style={styles.field}>
    <label style={styles.label}>{label}</label>
    {children}
  </div>
);

const styles = {
  page: { padding: '32px', maxWidth: '900px', margin: '0 auto' },
  subtitle: { color: '#888', margin: '6px 0 28px', display: 'flex', alignItems: 'center', gap: '8px' },
  roleBadge: {
    background: '#e8f0fe', color: '#1a73e8', padding: '2px 10px',
    borderRadius: '12px', fontSize: '0.75rem', textTransform: 'uppercase',
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' },
  card: { background: '#fff', padding: '28px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardTitle: { margin: '0 0 20px', fontSize: '1.05rem' },
  field: { marginBottom: '16px' },
  label: {
    display: 'block', fontSize: '0.8rem', color: '#555',
    textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.04em',
  },
  input: {
    width: '100%', padding: '10px 12px', borderRadius: '4px',
    border: '1px solid #ddd', fontSize: '0.95rem', boxSizing: 'border-box',
  },
  btn: {
    marginTop: '8px', padding: '10px 24px', background: '#1a73e8', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem',
  },
  success: { color: '#0f9d58', marginBottom: '12px', fontSize: '0.9rem' },
  error: { color: '#d93025', marginBottom: '12px', fontSize: '0.9rem' },
  match: { color: '#0f9d58', fontSize: '0.8rem', marginTop: '4px' },
  noMatch: { color: '#d93025', fontSize: '0.8rem', marginTop: '4px' },
};

export default ProfilePage;
