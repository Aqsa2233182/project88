export default function Services() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-green-700 to-emerald-500 text-white text-center px-6">
      <h1 className="text-5xl font-extrabold mb-6">Our Services</h1>
      <ul className="text-lg max-w-3xl space-y-4">
        <li className="border-b border-white/40 pb-2">🌐 Custom Web Development</li>
        <li className="border-b border-white/40 pb-2">📱 Mobile-Friendly Design</li>
        <li className="border-b border-white/40 pb-2">☁️ Cloud & API Integrations</li>
        <li>🛡️ Security & Maintenance</li>
      </ul>
    </div>
  );
}
