import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import FormInput from '../components/FormInput';
import Toast from '../components/Toast';
import { Loader, ErrorMessage } from '../components/States';
import useToast from '../hooks/useToast';
import * as propertyService from '../services/propertyService';

const propertyTypes = ['House', 'Apartment', 'Studio', 'Land'];

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast, showToast, hideToast } = useToast();

  const [form, setForm] = useState(null); // null until we've loaded the property
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function loadProperty() {
    setLoading(true);
    setLoadError('');
    try {
      const data = await propertyService.getPropertyById(id);
      setForm({
        title: data.title,
        type: data.type,
        city: data.city,
        country: data.country || '',
        price: data.price,
        description: data.description,
        status: data.status,
      });
    } catch {
      setLoadError('Could not load this property.');
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.city.trim()) newErrors.city = 'Location is required';
    if (!form.price) newErrors.price = 'Price is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await propertyService.updateProperty(id, {
        ...form,
        price: Number(form.price),
      });
      showToast('Property updated successfully!');
      setTimeout(() => navigate('/my-properties'), 1200);
    } catch (err) {
      // 403 means they tried to edit something that isn't theirs
      showToast(err.response?.data?.message || 'Could not update property', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this property?');
    if (!confirmed) return;

    try {
      await propertyService.deleteProperty(id);
      showToast('Property deleted');
      setTimeout(() => navigate('/my-properties'), 1000);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not delete property', 'error');
    }
  };

  if (loading) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="Edit Property" />
        <Loader text="Loading property..." />
      </MobileLayout>
    );
  }

  if (loadError || !form) {
    return (
      <MobileLayout withNav={false}>
        <BackHeader title="Edit Property" />
        <ErrorMessage message={loadError} onRetry={loadProperty} />
      </MobileLayout>
    );
  }

  return (
    <MobileLayout withNav={false}>
      <BackHeader title="Edit Property" />
      <Toast message={toast.message} type={toast.type} onClose={hideToast} />

      <form onSubmit={handleUpdate} className="px-5 py-4">
        <FormInput
          label="Title"
          value={form.title}
          onChange={handleChange('title')}
          error={errors.title}
        />

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={form.type}
            onChange={handleChange('type')}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 focus:bg-white focus:border-brand-purple"
          >
            {propertyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <FormInput
          label="Location"
          value={form.city}
          onChange={handleChange('city')}
          error={errors.city}
        />

        <div className="relative">
          <FormInput
            label="Price"
            type="number"
            value={form.price}
            onChange={handleChange('price')}
            error={errors.price}
          />
          <span className="absolute right-4 top-9 text-gray-400 text-xs">FCFA</span>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={handleChange('description')}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 focus:bg-white focus:border-brand-purple resize-none"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={form.status}
            onChange={handleChange('status')}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none bg-gray-50 focus:bg-white focus:border-brand-purple"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl disabled:opacity-60"
        >
          {submitting ? 'Updating...' : 'Update Property'}
        </button>

        <button
          type="button"
          onClick={handleDelete}
          className="w-full text-red-500 font-semibold py-3 mt-2 text-sm"
        >
          Delete Property
        </button>
      </form>
    </MobileLayout>
  );
}
