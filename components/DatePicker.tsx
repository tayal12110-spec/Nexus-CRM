
import React, { useState, useEffect } from 'react';
import { 
  Calendar, Sun, CalendarDays, Armchair, Ban, 
  ChevronLeft, ChevronRight, Clock, Repeat, Circle
} from 'lucide-react';

interface DatePickerProps {
  selectedDate?: Date;
  onSelect: (date: Date | undefined) => void;
  onClose: () => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onSelect, onClose }) => {
  // Calendar View State
  const [viewDate, setViewDate] = useState(selectedDate || new Date());
  
  // Helper to format dates
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getDayName = (date: Date) => {
    return date.toLocaleDateString('en-GB', { weekday: 'short' });
  };

  const getFullDayName = (date: Date) => {
    return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  // Shortcut Calculations
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + (1 + 7 - today.getDay()) % 7); // Next Monday
  if (nextWeek <= today) nextWeek.setDate(nextWeek.getDate() + 7);

  const nextWeekend = new Date(today);
  nextWeekend.setDate(today.getDate() + (6 + 7 - today.getDay()) % 7); // Next Saturday
  if (nextWeekend <= today) nextWeekend.setDate(nextWeekend.getDate() + 7);

  // Calendar Grid Generation
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => {
      const day = new Date(year, month, 1).getDay();
      return day === 0 ? 6 : day - 1; // Mon=0, Sun=6
  };

  const generateCalendar = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    const days = [];
    // Padding for prev month
    for (let i = 0; i < firstDay; i++) {
        days.push(null);
    }
    // Days
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(new Date(year, month, i));
    }
    return days;
  };

  const calendarDays = generateCalendar();

  // Handlers
  const handlePrevMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  const handleNextMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  const handleTodayClick = () => setViewDate(new Date());

  const isSameDate = (d1: Date, d2?: Date) => {
      if (!d2) return false;
      return d1.getDate() === d2.getDate() && 
             d1.getMonth() === d2.getMonth() && 
             d1.getFullYear() === d2.getFullYear();
  };

  // Close on outside click is handled by parent or overlay usually, 
  // but for this component we assume it's mounted in a popover.

  return (
    <div className="w-[280px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden font-sans text-sm animate-in fade-in zoom-in-95 duration-100 origin-top-left z-50">
        {/* Input Header */}
        <div className="p-3 border-b border-slate-100">
            <input 
                type="text" 
                value={selectedDate ? formatDate(selectedDate) : ''}
                readOnly
                placeholder="Date"
                className="w-full bg-slate-100 border-none rounded px-2 py-1 text-slate-700 font-medium focus:ring-0 outline-none text-sm"
            />
        </div>

        {/* Shortcuts */}
        <div className="py-2 border-b border-slate-100">
            <button onClick={() => onSelect(today)} className="w-full flex items-center justify-between px-4 py-1.5 hover:bg-slate-50 group">
                <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-green-600" />
                    <span className="text-slate-700 font-medium">Today</span>
                </div>
                <span className="text-xs text-slate-400">{getDayName(today)}</span>
            </button>
            <button onClick={() => onSelect(tomorrow)} className="w-full flex items-center justify-between px-4 py-1.5 hover:bg-slate-50 group">
                <div className="flex items-center gap-3">
                    <Sun className="h-4 w-4 text-orange-500" />
                    <span className="text-slate-700 font-medium">Tomorrow</span>
                </div>
                <span className="text-xs text-slate-400">{getDayName(tomorrow)}</span>
            </button>
            <button onClick={() => onSelect(nextWeek)} className="w-full flex items-center justify-between px-4 py-1.5 hover:bg-slate-50 group">
                <div className="flex items-center gap-3">
                    <CalendarDays className="h-4 w-4 text-purple-600" />
                    <span className="text-slate-700 font-medium">Next week</span>
                </div>
                <span className="text-xs text-slate-400">{getFullDayName(nextWeek)}</span>
            </button>
            <button onClick={() => onSelect(nextWeekend)} className="w-full flex items-center justify-between px-4 py-1.5 hover:bg-slate-50 group">
                <div className="flex items-center gap-3">
                    <Armchair className="h-4 w-4 text-blue-500" />
                    <span className="text-slate-700 font-medium">Next weekend</span>
                </div>
                <span className="text-xs text-slate-400">{getFullDayName(nextWeekend)}</span>
            </button>
            <button onClick={() => onSelect(undefined)} className="w-full flex items-center gap-3 px-4 py-1.5 hover:bg-slate-50 group text-slate-500">
                <Ban className="h-4 w-4" />
                <span className="font-medium">No Date</span>
            </button>
        </div>

        {/* Calendar */}
        <div className="p-4 border-b border-slate-100">
            <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-slate-800">
                    {viewDate.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
                </span>
                <div className="flex items-center gap-1">
                    <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600"><ChevronLeft className="h-4 w-4" /></button>
                    <button onClick={handleTodayClick} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 flex items-center justify-center w-6 h-6 rounded-full border border-transparent hover:border-slate-200 text-[10px]">●</button>
                    <button onClick={handleNextMonth} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600"><ChevronRight className="h-4 w-4" /></button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2 text-center">
                {['M','T','W','T','F','S','S'].map((d, i) => (
                    <span key={i} className="text-[10px] text-slate-400 font-medium">{d}</span>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((date, idx) => {
                    if (!date) return <div key={idx} />;
                    const isToday = isSameDate(date, today);
                    const isSelected = isSameDate(date, selectedDate);
                    
                    return (
                        <button 
                            key={idx}
                            onClick={() => onSelect(date)}
                            className={`
                                h-8 w-8 rounded-full flex items-center justify-center text-xs transition-colors
                                ${isSelected ? 'bg-transparent text-[#de4c4a] font-bold border border-[#de4c4a]' : ''}
                                ${isToday && !isSelected ? 'font-bold text-slate-900' : ''}
                                ${!isSelected && !isToday ? 'text-slate-600 hover:bg-slate-100' : ''}
                            `}
                        >
                            {date.getDate()}
                        </button>
                    );
                })}
            </div>
        </div>

        {/* Footer Buttons */}
        <div className="p-2 space-y-1">
            <button className="w-full py-2 border border-slate-200 rounded text-slate-600 font-medium hover:bg-slate-50 flex items-center justify-center gap-2 text-xs">
                <Clock className="h-3.5 w-3.5" /> Time
            </button>
            <button className="w-full py-2 border border-slate-200 rounded text-slate-600 font-medium hover:bg-slate-50 flex items-center justify-center gap-2 text-xs">
                <Repeat className="h-3.5 w-3.5" /> Repeat
            </button>
        </div>
    </div>
  );
};
