import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera } from 'lucide-react';
import MobileLayout from '../components/MobileLayout';
import BackHeader from '../components/BackHeader';
import BottomNav from '../components/BottomNav';
import FormInput from '../components/FormInput';
import Toast from '../components/Toast';
import useToast from '../hooks/useToast';
import * as propertyService from '../services/propertyService';

// the property types match the dropdown options needed for the backend enum
const propertyTypes = ['House', 'Apartment', 'Studio', 'Land'];

export default function AddProperty() {
  const navigate = useNavigate();
  const { toast, showToast, hideToast } = useToast();

  const [form, setForm] = useState({
    title: '',
    type: '',
    city: '',
    country: '',
    price: '',
    description: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    imageUrl: '', // keeping image upload simple - just a url field for now
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.type) newErrors.type = 'Please select a property type';
    if (!form.city.trim()) newErrors.city = 'Location is required';
    if (!form.price) newErrors.price = 'Price is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await propertyService.createProperty({
        title: form.title,
        type: form.type,
        city: form.city,
        country: form.country,
        price: Number(form.price),
        description: form.description,
        bedrooms: Number(form.bedrooms) || 0,
        bathrooms: Number(form.bathrooms) || 0,
        area: Number(form.area) || 0,
        images: form.imageUrl ? [form.imageUrl] : [],
      });
      showToast('Property published successfully!');
      setTimeout(() => navigate('/my-properties'), 1200);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not publish property', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MobileLayout>
      <BackHeader title="Add New Property" />
      <Toast message={toast.message} type={toast.type} onClose={hideToast} />

      <form onSubmit={handleSubmit} className="px-5 py-4">
        {/* photo upload placeholder - keeping this simple with a url input below */}
        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photos</label>
        <div className="border-2 border-dashed border-brand-purple-light rounded-2xl py-8 flex flex-col items-center justify-center mb-2 bg-brand-purple-light/30">
          <Camera className="w-7 h-7 text-brand-purple mb-2" />
          <p className="text-brand-purple text-sm font-medium">Tap to upload photos</p>
        </div>
        <FormInput
          placeholder="Or paste an image URL"
          value={form.imageUrl}
          onChange={handleChange('imageUrl')}
        />

        <FormInput
          label="Title"
          placeholder="Enter property title"
          value={form.title}
          onChange={handleChange('title')}
          error={errors.title}
        />

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={form.type}
            onChange={handleChange('type')}
            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none bg-gray-50 focus:bg-white
              ${errors.type ? 'border-red-400' : 'border-gray-200 focus:border-brand-purple'}`}
          >
            <option value="">Select property type</option>
            {propertyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
        </div>

        <FormInput
          label="Location"
          placeholder="City, Country"
          value={form.city}
          onChange={handleChange('city')}
          error={errors.city}
        />

        <div className="relative">
          <FormInput
            label="Price"
            type="number"
            placeholder="Enter price"
            value={form.price}
            onChange={handleChange('price')}
            error={errors.price}
          />
          <span className="absolute right-4 top-9 text-gray-400 text-xs">FCFA</span>
        </div>

        {/* extra fields not shown in the mockup but needed for a real listing */}
        <div className="grid grid-cols-3 gap-3">
          <FormInput
            label="Beds"
            type="number"
            placeholder="0"
            value={form.bedrooms}
            onChange={handleChange('bedrooms')}
          />
          <FormInput
            label="Baths"
            type="number"
            placeholder="0"
            value={form.bathrooms}
            onChange={handleChange('bathrooms')}
          />
          <FormInput
            label="Area (m²)"
            type="number"
            placeholder="0"
            value={form.area}
            onChange={handleChange('area')}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={4}
            placeholder="Describe your property..."
            value={form.description}
            onChange={handleChange('description')}
            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none bg-gray-50 focus:bg-white resize-none
              ${errors.description ? 'border-red-400' : 'border-gray-200 focus:border-brand-purple'}`}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl disabled:opacity-60"
        >
          {submitting ? 'Publishing...' : 'Publish Property'}
        </button>
      </form>
      <BottomNav />
    </MobileLayout>
  );
}
