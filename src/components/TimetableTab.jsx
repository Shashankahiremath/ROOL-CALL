import React, { useState } from 'react';
import { Calendar, Check, X, Clock, Plus, Trash2 } from 'lucide-react';
import { calculateAttendance, getSubjectTarget } from '../utils/calculator';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function TimetableTab({ 
  subjects, 
  timetable, 
  onUpdateTimetable, 
  onMarkPresent, 
  onMarkAbsent,
  targetPercentage 
}) {
  const currentDayIndex = new Date().getDay();
  const todayName = (currentDayIndex >= 1 && currentDayIndex <= 6) ? DAYS[currentDayIndex - 1] : 'Monday';
  
  const [selectedDay, setSelectedDay] = useState(todayName);
  const [selectedSubjectToAdd, setSelectedSubjectToAdd] = useState('');

  const scheduledCodes = timetable[selectedDay] || [];
  
  const scheduledSubjects = scheduledCodes.map(item => {
    return subjects.find(s => s.code === item || s.id === item || s.name === item);
  }).filter(Boolean);

  const handleAddClassToDay = () => {
    if (!selectedSubjectToAdd) return;
    const currentList = timetable[selectedDay] || [];
    onUpdateTimetable({
      ...timetable,
      [selectedDay]: [...currentList, selectedSubjectToAdd]
    });
    setSelectedSubjectToAdd('');
  };

  const handleRemoveClassFromDay = (indexToRemove) => {
    const currentList = timetable[selectedDay] || [];
    const updated = currentList.filter((_, idx) => idx !== indexToRemove);
    onUpdateTimetable({
      ...timetable,
      [selectedDay]: updated
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Day Selector Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        {DAYS.map(day => {
          const isToday = day === todayName;
          const isSelected = day === selectedDay;
          const count = (timetable[day] || []).length;

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 flex-shrink-0 ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] border border-indigo-400/50'
                  : 'galaxy-card text-slate-300 hover:text-white hover:border-indigo-500/40'
              }`}
            >
              <span>{day}</span>
              {isToday && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-indigo-950 text-cyan-300 border border-indigo-500/40'
                }`}>
                  Today
                </span>
              )}
              <span className={`text-[10px] rounded-full px-1.5 py-0.2 ${
                isSelected ? 'bg-indigo-950 text-cyan-300' : 'bg-slate-800 text-slate-400'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Schedule Container */}
      <div className="galaxy-card rounded-3xl p-6 shadow-sm">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-4 border-b border-indigo-500/20 gap-3">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              {selectedDay}'s Classes
            </h3>
            <p className="text-xs text-indigo-200/70">
              Quickly mark attendance for today's periods without leaving the timetable
            </p>
          </div>

          {/* Add Subject to Day */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={selectedSubjectToAdd}
              onChange={(e) => setSelectedSubjectToAdd(e.target.value)}
              className="text-xs px-3.5 py-2 rounded-xl border border-indigo-500/30 bg-[#090b1c] text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 flex-1 sm:flex-none"
            >
              <option value="" className="bg-[#0f1124] text-slate-400">+ Add course to {selectedDay}</option>
              {subjects.map(s => (
                <option key={s.id} value={s.code || s.id} className="bg-[#0f1124] text-white">
                  {s.name} {s.code ? `(${s.code})` : ''}
                </option>
              ))}
            </select>
            {selectedSubjectToAdd && (
              <button
                onClick={handleAddClassToDay}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-[0_0_10px_rgba(99,102,241,0.4)]"
              >
                Add
              </button>
            )}
          </div>
        </div>

        {/* Classes List */}
        {scheduledSubjects.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs">
            <Calendar className="w-10 h-10 mx-auto mb-2 opacity-40 text-indigo-400" />
            <p className="font-bold text-slate-200">No classes scheduled on {selectedDay}</p>
            <p className="mt-1 text-slate-400">Add courses above or relax on your off day!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {scheduledSubjects.map((sub, idx) => {
              const metrics = calculateAttendance(sub.attended, sub.total, getSubjectTarget(sub, targetPercentage));
              const isShortage = metrics.status === 'shortage';

              return (
                <div 
                  key={`${sub.id}-${idx}`}
                  className="p-4 rounded-2xl border border-indigo-500/20 bg-[#0a0c1e]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:bg-indigo-950/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-indigo-950 text-cyan-300 border border-indigo-500/30 font-bold text-xs flex items-center justify-center">
                      P{idx + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">
                          {sub.name}
                        </span>
                        {sub.code && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-500/30">
                            {sub.code}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                        <span className={`font-bold ${isShortage ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {metrics.formattedPercentage}%
                        </span>
                        <span>•</span>
                        <span>{sub.attended}/{sub.total} attended</span>
                        <span>•</span>
                        <span className="text-[11px] text-slate-400">{sub.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => onMarkPresent(sub.id)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-transform active:scale-95"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Present
                    </button>
                    <button
                      onClick={() => onMarkAbsent(sub.id)}
                      className="px-3 py-1.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 hover:bg-rose-900/60 text-xs font-bold flex items-center gap-1.5 transition-transform active:scale-95"
                    >
                      <X className="w-3.5 h-3.5" />
                      Absent
                    </button>
                    <button
                      onClick={() => handleRemoveClassFromDay(idx)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                      title="Remove from this day"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
