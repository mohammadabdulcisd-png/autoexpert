import { useBooking } from '../hooks/useBooking';

const SERVICES = [
  'Brake Repair', 'Oil Change', 'Engine Diagnostics',
  'Battery Replacement', 'AC & Cooling', 'Tire Services',
  'Car Inspection', 'Other',
];

export default function BookingModal({ isOpen, onClose, defaultService = '' }) {
  const { form, loading, success, error, handleChange, handleSubmit } = useBooking();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <i className="fas fa-times" />
        </button>

        <div className="modal-title">Book a <span>Service</span></div>

        {success && (
          <div className="alert-success-custom mb-3">
            <i className="fas fa-check-circle" /> {success}
          </div>
        )}
        {error && (
          <div className="alert-error-custom mb-3">
            <i className="fas fa-exclamation-circle" /> {error}
          </div>
        )}

        {!success && (
          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              {/* Name */}
              <div className="col-12">
                <label className="form-label">Full Name *</label>
                <input
                  type="text" name="name" className="form-control"
                  placeholder="e.g. Ahmed Khan"
                  value={form.name} onChange={handleChange} required
                />
              </div>

              {/* Phone */}
              <div className="col-sm-6">
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel" name="phone" className="form-control"
                  placeholder="+92 300 1234567"
                  value={form.phone} onChange={handleChange} required
                />
              </div>

              {/* Email */}
              <div className="col-sm-6">
                <label className="form-label">Email (optional)</label>
                <input
                  type="email" name="email" className="form-control"
                  placeholder="you@example.com"
                  value={form.email} onChange={handleChange}
                />
              </div>

              {/* Service */}
              <div className="col-sm-6">
                <label className="form-label">Service Required *</label>
                <select
                  name="service" className="form-select"
                  value={form.service || defaultService}
                  onChange={handleChange} required
                >
                  <option value="">Select a service…</option>
                  {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Car Model */}
              <div className="col-sm-6">
                <label className="form-label">Car Model</label>
                <input
                  type="text" name="carModel" className="form-control"
                  placeholder="e.g. Toyota Corolla 2019"
                  value={form.carModel} onChange={handleChange}
                />
              </div>

              {/* Address */}
              <div className="col-12">
                <label className="form-label">Your Address / Location</label>
                <input
                  type="text" name="address" className="form-control"
                  placeholder="e.g. DHA Phase 5, Karachi"
                  value={form.address} onChange={handleChange}
                />
              </div>

              {/* Preferred Date */}
              <div className="col-sm-6">
                <label className="form-label">Preferred Date</label>
                <input
                  type="date" name="preferredDate" className="form-control"
                  value={form.preferredDate} onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Message */}
              <div className="col-12">
                <label className="form-label">Additional Notes</label>
                <textarea
                  name="message" className="form-control" rows={3}
                  placeholder="Describe the issue or any special instructions…"
                  value={form.message} onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading
                    ? <><i className="fas fa-spinner fa-spin me-2" />Submitting…</>
                    : <><i className="fas fa-calendar-check me-2" />Confirm Booking</>}
                </button>
              </div>
            </div>
          </form>
        )}

        {success && (
          <button className="btn-submit mt-3" onClick={onClose}>
            <i className="fas fa-times me-2" />Close
          </button>
        )}
      </div>
    </div>
  );
}
