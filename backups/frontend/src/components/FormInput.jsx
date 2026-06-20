// simple reusable input used across login/signup/add property forms
// keeps the styling consistent without copy pasting the same classes everywhere
export default function FormInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  name,
  ...rest
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition
          ${error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-brand-purple'}
          bg-gray-50 focus:bg-white`}
        {...rest}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
