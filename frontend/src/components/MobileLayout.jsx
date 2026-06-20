

export default function MobileLayout({ children, withNav = true }) {
  return (
    <div className="min-h-screen bg-brand-bg flex justify-center">
      <div
        className={`w-full max-w-md bg-brand-bg min-h-screen relative ${
          withNav ? 'pb-20' : ''
        }`}
      >
        {children}
      </div>
    </div>
  );
}
