import React, { useState } from 'react';
import { User, Building2, Droplet, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    companyName: user?.companyName || '',
    fuelConsumption: user?.fuelConsumption || 8.0
  });
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedSuccess(false);

    try {
      await updateProfile({
        name: formData.name,
        companyName: formData.companyName,
        fuelConsumption: parseFloat(formData.fuelConsumption)
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto w-full">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <User size={24} className="text-accent-primary" />
        My Profile
      </h2>

      <div className="glass-panel p-6 flex flex-col">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary font-bold text-2xl uppercase border-2 border-accent-primary">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="text-xl font-bold">{user?.name}</h3>
            <p className="text-sm text-slate-400">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <User size={18} />
              </span>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Fleet / Company</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Building2 size={18} />
              </span>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all"
              />
            </div>
          </div>

          <div className="border-t border-border-light pt-6 mt-6">
            <h4 className="font-bold mb-4 text-lg">Vehicle Settings</h4>
            <p className="text-sm text-slate-400 mb-4">Set your fleet's average fuel consumption to get accurate fuel cost estimates during routing.</p>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Fuel Consumption (Liters / 100km)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-accent-primary">
                  <Droplet size={18} />
                </span>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  required
                  value={formData.fuelConsumption}
                  onChange={(e) => setFormData({ ...formData, fuelConsumption: e.target.value })}
                  className="w-full bg-bg-solid border border-border-light rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className={`w-full font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none ${
              savedSuccess 
                ? 'bg-accent-primary text-white shadow-glow' 
                : 'bg-bg-solid border border-border-light text-white hover:border-accent-primary'
            }`}
          >
            {isSaving ? 'Saving...' : savedSuccess ? (
              <><CheckCircle2 size={18} /> Changes Saved!</>
            ) : (
              <><Save size={18} /> Save Preferences</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
