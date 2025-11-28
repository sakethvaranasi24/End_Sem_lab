import React, { useState } from 'react';

const styles = {
  container: { maxWidth: 680, margin: '2.5rem auto', fontFamily: 'Segoe UI, Arial, sans-serif' },
  title: { textAlign: 'center', fontSize: 22, marginBottom: 12 },
  formRow: { display: 'flex', gap: 20, alignItems: 'flex-start' },
  formCol: { flex: 1 },
  label: { display: 'block', marginBottom: 6, fontSize: 16 },
  input: { display: 'block', width: '100%', padding: '14px 12px', marginTop: 6, boxSizing: 'border-box', fontSize: 16, borderRadius: 6, border: '1px solid #ccc' },
  errorText: { color: '#c0392b', fontSize: 14, marginTop: 6 },
  summaryBox: { background: 'transparent', padding: 18, borderRadius: 8, minWidth: 240, border: 'none' },
  summaryTitle: { margin: 0, marginBottom: 8, fontSize: 18 },
  summaryRow: { fontSize: 16, margin: '6px 0' },
  actionsRow: { display: 'flex', justifyContent: 'space-between', marginTop: 18 },
  button: { padding: '10px 14px', cursor: 'pointer', borderRadius: 6, border: 'none', background: '#2563eb', color: '#fff', fontSize: 15 },
  secondaryButton: { padding: '10px 14px', cursor: 'pointer', borderRadius: 6, border: '1px solid #ccc', background: '#fff', fontSize: 15 },
  disabledButton: { padding: '10px 14px', opacity: 0.5, cursor: 'not-allowed', borderRadius: 6 },
  secondaryNoBg: { padding: '10px 14px', cursor: 'pointer', borderRadius: 6, border: 'none', background: 'transparent', fontSize: 15, color: '#111' }
};

const StudentRegistration = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validateStep1 = () => {
    const nextErrors = { name: '', email: '' };
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    const emailRegex = /\S+@\S+\.\S+/;
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    else if (!emailRegex.test(form.email)) nextErrors.email = 'Enter a valid email';
    setErrors(nextErrors);
    return !nextErrors.name && !nextErrors.email;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
    }
    setStep((s) => Math.min(2, s + 1));
  };

  const handleBack = () => setStep((s) => Math.max(1, s - 1));

  // removed submit handling - component no longer posts/submits form

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Student Registration</h2>

  <div>
        <div style={styles.formRow}>
          {step === 1 && (
          <div style={styles.formCol}>
            <label style={styles.label}>Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full name"
              style={styles.input}
            />
            {errors.name && <div style={styles.errorText}>{errors.name}</div>}

            <label style={{ ...styles.label, marginTop: 12 }}>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              style={styles.input}
              type="email"
            />
            {errors.email && <div style={styles.errorText}>{errors.email}</div>}

            <div style={styles.actionsRow}>
              <div>
                <button type="button" onClick={handleBack} disabled={step === 1} style={step === 1 ? styles.disabledButton : styles.secondaryNoBg}>
                  Back
                </button>
              </div>

              <div>
                {step < 2 ? (
                  <button type="button" onClick={handleNext} style={styles.button}>
                    Next
                  </button>
                ) : null}
              </div>
            </div>
            {/* submit button removed; no saved indicator */}
          </div>
          )}

          {step === 2 && (
            <div style={styles.summaryBox} aria-live="polite">
              <h4 style={styles.summaryTitle}>Summary</h4>
              <div style={styles.summaryRow}><strong>Name:</strong> {form.name || '-'}</div>
              <div style={styles.summaryRow}><strong>Email:</strong> {form.email || '-'}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;
