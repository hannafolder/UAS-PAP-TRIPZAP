import React, { useState } from 'react';

const initialValues = { name: '', email: '', phone: '', message: '' };

function validate(values) {
    const errors = {};

    // Full Name: wajib, hanya huruf & spasi
    if (!values.name.trim()) {
        errors.name = 'Full name is required.';
    } else if (!/^[A-Za-z\s.'-]{3,}$/.test(values.name.trim())) {
        errors.name = 'Name must contain letters only (min. 3 characters).';
    }

    // Email: wajib, format email valid
    if (!values.email.trim()) {
        errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
        errors.email = 'Enter a valid email, e.g. name@example.com.';
    }

    // Phone: wajib, hanya angka (boleh diawali +), 9-15 digit
    if (!values.phone.trim()) {
        errors.phone = 'Phone number is required.';
    } else if (!/^\+?[0-9]{9,15}$/.test(values.phone.trim())) {
        errors.phone = 'Phone must contain digits only (9-15 digits).';
    }

    // Message: wajib, minimal 10 karakter
    if (!values.message.trim()) {
        errors.message = 'Message is required.';
    } else if (values.message.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters.';
    }

    return errors;
}

// Simulasi pengiriman ke server (1.2 detik).
// Jika simulateError = true -> gagal (untuk demo alert gagal).
function sendMessage(data, simulateError) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (simulateError) reject(new Error('Server error'));
            else resolve({ ok: true, data });
        }, 1200);
    });
}

function GoogleMaps() {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [status, setStatus] = useState(null); // 'success' | 'fail' | null
    const [loading, setLoading] = useState(false);
    const [simulateError, setSimulateError] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        const next = { ...values, [name]: value };
        setValues(next);
        if (touched[name]) setErrors(validate(next));
    }

    function handleBlur(e) {
        const { name } = e.target;
        setTouched((t) => ({ ...t, [name]: true }));
        setErrors(validate(values));
    }

    // Blok karakter non-angka pada input telepon
    function handlePhoneKeyDown(e) {
        const allowed = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
        if (allowed.includes(e.key) || e.ctrlKey || e.metaKey) return;
        if (!/^[0-9+]$/.test(e.key)) e.preventDefault();
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setStatus(null);

        const found = validate(values);
        setErrors(found);
        setTouched({ name: true, email: true, phone: true, message: true });
        if (Object.keys(found).length > 0) return;

        setLoading(true);
        try {
            await sendMessage(values, simulateError);
            setStatus('success');
            setValues(initialValues);
            setTouched({});
            setErrors({});
        } catch (err) {
            setStatus('fail');
        } finally {
            setLoading(false);
        }
    }

    function fieldClass(name) {
        if (!touched[name]) return 'form-control gm-input';
        return `form-control gm-input ${errors[name] ? 'is-invalid' : 'is-valid'}`;
    }

    return (
        <section className="py-5 location-section gm-section">
            <div className="container">

                <div className="text-center mb-5">
                    <div className="script-label">Find Us</div>
                    <h2 className="location-title mb-2">Our Location</h2>
                    <p className="gm-subtitle">
                        Visit our marina or drop us a message — we usually reply within 24 hours.
                    </p>
                </div>

                <div className="card gm-card border-0">
                    <div className="row g-0">

                        {/* ===== KIRI: GOOGLE MAP ===== */}
                        <div className="col-lg-6">
                            <div className="gm-map-side">

                                <div className="gm-map-header">
                                    <span className="gm-pin"><i className="bi bi-geo-alt-fill" /></span>
                                    <div>
                                        <h5 className="gm-place mb-0">Las Vegas Marina</h5>
                                        <small>Boulder City, Nevada, USA</small>
                                    </div>
                                </div>

                                <div className="gm-map-frame">
                                    <iframe
                                        src="https://maps.google.com/maps?q=Las%20Vegas%20Marina&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                        allowFullScreen
                                        title="Our Location"
                                    />
                                </div>

                                <ul className="gm-info list-unstyled mb-0">
                                    <li><i className="bi bi-clock" /> Open daily · 07:00 – 20:00</li>
                                    <li><i className="bi bi-telephone" /> +1 702 555 0123</li>
                                    <li><i className="bi bi-envelope" /> hello@tripzap.com</li>
                                </ul>

                            </div>
                        </div>

                        {/* ===== KANAN: FORM ===== */}
                        <div className="col-lg-6">
                            <div className="gm-form-side">

                                <h5 className="location-heading mb-1">Send us a message</h5>
                                <p className="gm-form-hint">All fields are required.</p>

                                {/* BOOTSTRAP ALERT */}
                                {status === 'success' && (
                                    <div className="alert alert-success alert-dismissible fade show gm-alert" role="alert">
                                        <i className="bi bi-check-circle-fill me-2" />
                                        <strong>Message sent!</strong> Thank you, we will get back to you soon.
                                        <button
                                            type="button"
                                            className="btn-close"
                                            aria-label="Close"
                                            onClick={() => setStatus(null)}
                                        />
                                    </div>
                                )}

                                {status === 'fail' && (
                                    <div className="alert alert-danger alert-dismissible fade show gm-alert" role="alert">
                                        <i className="bi bi-exclamation-triangle-fill me-2" />
                                        <strong>Failed to send.</strong> Your message was not delivered, please try again.
                                        <button
                                            type="button"
                                            className="btn-close"
                                            aria-label="Close"
                                            onClick={() => setStatus(null)}
                                        />
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} noValidate>

                                    <div className="mb-3">
                                        <label className="form-label" htmlFor="gm-name">Full Name</label>
                                        <div className="input-group gm-group">
                                            <span className="input-group-text"><i className="bi bi-person" /></span>
                                            <input
                                                id="gm-name"
                                                type="text"
                                                name="name"
                                                className={fieldClass('name')}
                                                placeholder="Enter your full name"
                                                value={values.name}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />
                                            <div className="invalid-feedback">{errors.name}</div>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label" htmlFor="gm-email">Email Address</label>
                                        <div className="input-group gm-group">
                                            <span className="input-group-text"><i className="bi bi-envelope" /></span>
                                            <input
                                                id="gm-email"
                                                type="email"
                                                name="email"
                                                className={fieldClass('email')}
                                                placeholder="Enter your email address"
                                                value={values.email}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />
                                            <div className="invalid-feedback">{errors.email}</div>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label" htmlFor="gm-phone">Phone Number</label>
                                        <div className="input-group gm-group">
                                            <span className="input-group-text"><i className="bi bi-telephone" /></span>
                                            <input
                                                id="gm-phone"
                                                type="tel"
                                                name="phone"
                                                inputMode="numeric"
                                                className={fieldClass('phone')}
                                                placeholder="e.g. 081234567890"
                                                value={values.phone}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                onKeyDown={handlePhoneKeyDown}
                                            />
                                            <div className="invalid-feedback">{errors.phone}</div>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label" htmlFor="gm-message">Message</label>
                                        <textarea
                                            id="gm-message"
                                            name="message"
                                            rows="4"
                                            className={fieldClass('message')}
                                            placeholder="Enter your message"
                                            value={values.message}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />
                                        <div className="invalid-feedback">{errors.message}</div>
                                    </div>

                                    {/* Switch demo untuk menampilkan alert gagal */}
                                    <div className="form-check form-switch mb-3 gm-demo">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id="gm-sim"
                                            checked={simulateError}
                                            onChange={(e) => setSimulateError(e.target.checked)}
                                        />
                                        <label className="form-check-label" htmlFor="gm-sim">
                                            Simulate server error (demo)
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn gm-submit w-100"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message <i className="bi bi-send ms-2" />
                                            </>
                                        )}
                                    </button>

                                </form>

                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

export default GoogleMaps;