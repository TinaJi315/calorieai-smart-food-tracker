
import React, { useState, useRef } from 'react';
import { UserStats } from '../types';

interface ProfileViewProps {
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
}

type ModalType = 'none' | 'goal' | 'prefs' | 'notifs';

const ProfileView: React.FC<ProfileViewProps> = ({ stats, onUpdateStats }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [editForm, setEditForm] = useState(stats);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    onUpdateStats(editForm);
    setIsEditing(false);
    setActiveModal('none');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, avatarUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderModal = () => {
    if (activeModal === 'none') return null;

    let content = null;
    let title = "";

    switch (activeModal) {
      case 'goal':
        title = "Edit Daily Goal";
        content = (
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-text-sub uppercase tracking-widest">Calorie Goal (kcal)</label>
              <input 
                type="number" 
                value={editForm.dailyGoal}
                onChange={(e) => setEditForm({...editForm, dailyGoal: parseInt(e.target.value) || 0})}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-lg font-bold"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-text-sub uppercase tracking-widest">Activity Level</label>
              <div className="grid grid-cols-1 gap-2">
                {['Sedentary', 'Moderate', 'Active'].map((level) => (
                  <button 
                    key={level}
                    onClick={() => setEditForm({...editForm, activityLevel: level as any})}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${editForm.activityLevel === level ? 'border-primary bg-primary/5 text-primary' : 'border-gray-50 bg-gray-50 text-text-sub'}`}
                  >
                    <span className="font-bold">{level}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
        break;
      case 'prefs':
        title = "Preferences";
        content = (
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-text-sub uppercase tracking-widest">Dietary Preference</label>
              <div className="grid grid-cols-2 gap-2">
                {['None', 'Vegan', 'Vegetarian', 'Keto', 'Paleo', 'Gluten Free'].map((pref) => (
                  <button 
                    key={pref}
                    onClick={() => setEditForm({...editForm, dietaryPreference: pref})}
                    className={`p-3 rounded-2xl border-2 text-center transition-all ${editForm.dietaryPreference === pref ? 'border-primary bg-primary/5 text-primary' : 'border-gray-50 bg-gray-50 text-text-sub'}`}
                  >
                    <span className="text-sm font-bold">{pref}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
        break;
      case 'notifs':
        title = "Notifications";
        content = (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900">Enable Reminders</span>
                <span className="text-xs text-text-sub">Stay on track with daily pings</span>
              </div>
              <button 
                onClick={() => setEditForm({...editForm, notificationsEnabled: !editForm.notificationsEnabled})}
                className={`w-12 h-6 rounded-full transition-colors relative ${editForm.notificationsEnabled ? 'bg-primary' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${editForm.notificationsEnabled ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            {editForm.notificationsEnabled && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-text-sub uppercase tracking-widest">Reminder Time</label>
                <input 
                  type="time" 
                  value={editForm.reminderTime}
                  onChange={(e) => setEditForm({...editForm, reminderTime: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-lg font-bold"
                />
              </div>
            )}
          </div>
        );
        break;
    }

    return (
      <div className="fixed inset-0 z-[60] flex items-end justify-center">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setActiveModal('none')}></div>
        <div className="relative w-full max-w-md bg-white rounded-t-[2.5rem] p-8 animate-in slide-in-from-bottom duration-300 shadow-floating">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
          <header className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-extrabold text-text-main">{title}</h3>
            <button onClick={() => setActiveModal('none')} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="material-symbols-outlined">close</span>
            </button>
          </header>
          {content}
          <button 
            onClick={handleSave}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg mt-8 shadow-lg shadow-primary/20 hover:bg-primary-dark active:scale-[0.98] transition-all"
          >
            Apply Changes
          </button>
        </div>
      </div>
    );
  };

  if (isEditing) {
    return (
      <div className="px-5 pt-10 pb-10 animate-in slide-in-from-right duration-300">
        <header className="flex items-center justify-between mb-8">
          <button onClick={() => setIsEditing(false)} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="material-symbols-outlined">close</span>
          </button>
          <h2 className="text-xl font-bold">Account Settings</h2>
          <button onClick={handleSave} className="text-primary font-bold">Save</button>
        </header>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div 
                className="w-24 h-24 rounded-full bg-gray-200 bg-center bg-cover border-4 border-white shadow-lg"
                style={{ backgroundImage: `url("${editForm.avatarUrl}")` }}
              ></div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white">photo_camera</span>
              </div>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
          </div>

          <div className="space-y-4">
            <InputField label="Name" value={editForm.name} onChange={(v) => setEditForm({...editForm, name: v})} />
            <InputField label="Age" type="number" value={editForm.age.toString()} onChange={(v) => setEditForm({...editForm, age: parseInt(v) || 0})} />
            
            <div className="pt-4 border-t border-gray-100 mt-4">
              <ToggleRow 
                label="Private Profile" 
                subLabel="Only you can see your food diary" 
                isActive={editForm.isPrivate} 
                onToggle={() => setEditForm({...editForm, isPrivate: !editForm.isPrivate})} 
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 pt-10 animate-in fade-in duration-500">
      <header className="flex items-center justify-between mb-8 px-1">
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-text-main">Profile</h2>
        <button 
          onClick={() => {
            setEditForm(stats);
            setIsEditing(true);
          }} 
          className="w-11 h-11 rounded-2xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all text-text-main"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span>
        </button>
      </header>

      <div className="bg-white rounded-[2rem] shadow-soft p-6 flex flex-col gap-8 border border-gray-100 mb-6">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <div 
              className="w-32 h-32 rounded-full bg-gray-100 bg-center bg-cover border-[8px] border-white shadow-xl"
              style={{ backgroundImage: `url("${stats.avatarUrl}")` }}
            ></div>
            <div className={`absolute bottom-1 right-1 ${stats.isPrivate ? 'bg-slate-800' : 'bg-primary'} text-white border-[4px] border-white rounded-full p-2 shadow-lg`}>
              <span className="material-symbols-outlined block" style={{ fontSize: '20px' }}>{stats.isPrivate ? 'lock' : 'check_circle'}</span>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{stats.name}, {stats.age}</h1>
            <div className="flex items-center justify-center gap-2 mt-1">
               <span className="text-[10px] font-bold uppercase tracking-widest text-primary px-2 py-0.5 bg-primary/10 rounded-lg">Pro Member</span>
               <span className="w-1 h-1 rounded-full bg-gray-300"></span>
               <span className="text-text-sub text-xs font-medium">Joined Oct 2023</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <StatBox icon="local_fire_department" value="12" label="Streak" iconColor="text-orange-500" />
          <StatBox icon="center_focus_weak" value="145" label="Scans" iconColor="text-primary" />
          <StatBox icon="bolt" value="1.8k" label="Avg kcal" iconColor="text-blue-500" />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-soft p-2 flex flex-col gap-1 border border-gray-100 mb-10">
        <MenuItem 
          icon="flag" 
          label="My Goal" 
          subLabel={`${stats.dailyGoal} kcal • ${stats.activityLevel}`} 
          color="bg-primary/10 text-primary"
          onClick={() => { setEditForm(stats); setActiveModal('goal'); }}
        />
        <MenuItem 
          icon="restaurant_menu" 
          label="Preferences" 
          subLabel={stats.dietaryPreference} 
          color="bg-accent-yellow/30 text-yellow-800"
          onClick={() => { setEditForm(stats); setActiveModal('prefs'); }}
        />
        <MenuItem 
          icon="notifications" 
          label="Notifications" 
          subLabel={stats.notificationsEnabled ? `Daily at ${stats.reminderTime}` : 'Disabled'} 
          color="bg-gray-100 text-gray-600"
          onClick={() => { setEditForm(stats); setActiveModal('notifs'); }}
        />
      </div>

      {renderModal()}
    </div>
  );
};

const StatBox = ({ icon, value, label, iconColor }: any) => (
  <div className="flex flex-col items-center justify-center p-4 rounded-3xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
    <div className={`w-9 h-9 rounded-full bg-white flex items-center justify-center ${iconColor} mb-2 shadow-sm`}>
      <span className="material-symbols-outlined text-[18px]">{icon}</span>
    </div>
    <span className="text-lg font-extrabold text-gray-900">{value}</span>
    <span className="text-[9px] uppercase tracking-widest font-bold text-text-sub">{label}</span>
  </div>
);

const MenuItem = ({ icon, label, subLabel, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-all w-full text-left group"
  >
    <div className="flex items-center gap-4">
      <div className={`${color} w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-active:scale-90`}>
        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{icon}</span>
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-base text-text-main leading-tight">{label}</span>
        <span className="text-xs text-text-sub font-medium mt-0.5">{subLabel}</span>
      </div>
    </div>
    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-primary transition-all shadow-sm">
      <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_right</span>
    </div>
  </button>
);

const InputField = ({ label, value, onChange, type = "text" }: any) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-bold text-text-sub uppercase tracking-[0.2em] ml-2">{label}</label>
    <input 
      type={type} 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-bold text-text-main"
    />
  </div>
);

const ToggleRow = ({ label, subLabel, isActive, onToggle }: any) => (
  <div className="flex items-center justify-between p-5 bg-gray-50 rounded-[2rem] border border-gray-100/50">
    <div className="flex flex-col">
      <span className="text-sm font-bold text-gray-900">{label}</span>
      <span className="text-xs text-text-sub font-medium mt-0.5">{subLabel}</span>
    </div>
    <button 
      onClick={onToggle}
      className={`w-12 h-6 rounded-full transition-all relative ${isActive ? 'bg-primary' : 'bg-gray-300'}`}
    >
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${isActive ? 'left-7' : 'left-1'}`}></div>
    </button>
  </div>
);

export default ProfileView;
