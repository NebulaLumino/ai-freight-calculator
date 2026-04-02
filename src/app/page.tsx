'use client';
import { useState } from 'react';

export default function FreightCalculatorPage() {
  const [form, setForm] = useState({
    origin: '',
    destination: '',
    cargoWeight: '',
    cargoDimensions: '',
    freightType: '',
    serviceLevel: '',
    accessorials: '',
  });
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setReport('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setReport(data.report || '');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-teal-600 bg-clip-text text-transparent mb-3">
            🚛 AI Shipping & Freight Quote Calculator
          </h1>
          <p className="text-gray-400 text-lg">Get instant freight estimates and shipping guidance</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Origin (City, State)</label>
              <input
                type="text"
                placeholder="e.g., Los Angeles, CA"
                value={form.origin}
                onChange={e => setForm({ ...form, origin: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Destination (City, State)</label>
              <input
                type="text"
                placeholder="e.g., Chicago, IL"
                value={form.destination}
                onChange={e => setForm({ ...form, destination: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Cargo Weight</label>
              <input
                type="text"
                placeholder="e.g., 2,500 lbs or 5 skids @ 500 lbs each"
                value={form.cargoWeight}
                onChange={e => setForm({ ...form, cargoWeight: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Cargo Dimensions</label>
              <input
                type="text"
                placeholder="e.g., 48x40x60 in, 5 pallets"
                value={form.cargoDimensions}
                onChange={e => setForm({ ...form, cargoDimensions: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Freight Type</label>
              <select
                value={form.freightType}
                onChange={e => setForm({ ...form, freightType: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                required
              >
                <option value="">Select freight type...</option>
                <option>Pallets / Pallets (LTL)</option>
                <option>Full Truckload (FTL)</option>
                <option>Parcel / Package</option>
                <option>Intermodal (Rail)</option>
                <option>Flatbed</option>
                <option>Refrigerated (Reefer)</option>
                <option>Hazmat / Dangerous Goods</option>
                <option>Oversized / Overweight</option>
                <option>Mixed / FAK</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Service Level</label>
              <select
                value={form.serviceLevel}
                onChange={e => setForm({ ...form, serviceLevel: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-teal-500 focus:outline-none"
                required
              >
                <option value="">Select service level...</option>
                <option>Ground / Standard (3-7 days)</option>
                <option>Expedited / Fast Lane (1-3 days)</option>
                <option>Air Freight (1-2 days)</option>
                <option>Next Day Air</option>
                <option>Same-Day / Hot Shot</option>
                <option>Economy (7-14 days)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Accessorials / Special Services</label>
            <input
              type="text"
              placeholder="e.g., Liftgate, Inside pickup, Notify before delivery, Residential"
              value={form.accessorials}
              onChange={e => setForm({ ...form, accessorials: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-teal-600 to-teal-800 hover:from-teal-500 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-teal-900/40"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Calculating Quote...
              </span>
            ) : '🚛 Generate Freight Quote'}
          </button>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </form>

        {report && (
          <div className="bg-gray-900/60 border border-teal-900/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-teal-400 mb-6">📋 Freight Quote Report</h2>
            <div className="prose prose-invert prose-teal max-w-none text-gray-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </main>
  );
}
