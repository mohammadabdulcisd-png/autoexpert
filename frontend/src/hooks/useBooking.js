import { useState } from 'react';
import api from '../api';

const INITIAL = {
  name: '', phone: '', email: '',
  service: '', carModel: '', address: '',
  preferredDate: '', message: '',
};

export function useBooking() {
  const [form,    setForm]    = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error,   setError]   = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const { data } = await api.post('/bookings', form);
      setSuccess(data.message);
      setForm(INITIAL);
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return { form, loading, success, error, handleChange, handleSubmit };
}
