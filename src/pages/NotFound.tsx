import SplitButton from '@/src/components/SplitButton';

export default function NotFound() {
  return (
    <div className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">Page not found.</h1>
        <p className="text-xl text-neutral-400 mb-12">This page doesn't exist or has moved.</p>
        <SplitButton text="Back to home" to="/" size="lg" className="w-fit" />
      </div>
    </div>
  );
}
