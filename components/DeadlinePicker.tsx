
import React, { useState } from 'react';
import { 
  Calendar, RotateCcw, CalendarDays, CalendarRange, Ban, 
  ChevronLeft, ChevronRight, ArrowRight
} from 'lucide-react';

interface DeadlinePickerProps {
  baseDate?: Date; // The "Date" field value to calculate "after date" from
  selectedDate?: Date;
  onSelect: (date: Date | undefined) => void;
  onClose: () => void;
}

export const DeadlinePicker: React.FC<DeadlinePickerProps> = ({ baseDate = new Date(), selectedDate, onSelect, onClose }) => {
  // Calendar View State
  const [viewDate, setViewDate] = useState(selectedDate || new Date());
  
  // Helper to format dates
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getShortDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };

  // Shortcut Calculations
  // Ensure we operate on date objects without time influence for calculations
  const getBase = () => {
      const d = new Date(baseDate);
      d.setHours(0,0,0,0);
      return d;
  }

  const threeDaysAfter = new Date(getBase());
  threeDaysAfter.setDate(threeDaysAfter.getDate() + 3);

  const oneWeekAfter = new Date(getBase());
  oneWeekAfter.setDate(oneWeekAfter.getDate() + 7);

  const oneMonthAfter = new Date(getBase());
  oneMonthAfter.setMonth(oneMonthAfter.getMonth() + 1);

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
  const today = new Date();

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

  return (
    <div className="w-[280px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden font-sans text-sm animate-in fade-in zoom-in-95 duration-100 origin-top-left z-[60]">
        {/* Input Header */}
        <div className="p-3 border-b border-slate-100 bg-white">
            <div className="flex items-center gap-2 bg-slate-100 rounded px-2 py-1.5">
                <RotateCcw className="h-4 w-4 text-slate-500" />
                <input 
                    type="text" 
                    value={selectedDate ? formatDate(selectedDate) : ''}
                    readOnly
                    placeholder="Set deadline"
                    className="w-full bg-transparent border-none text-slate-700 font-medium focus:ring-0 outline-none text-sm p-0"
                />
            </div>
        </div>

        {/* Shortcuts */}
        <div className="py-2 border-b border-slate-100">
            <button onClick={() => onSelect(threeDaysAfter)} className="w-full flex items-center justify-between px-4 py-2 hover:bg-slate-50 group transition-colors">
                <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-purple-700" />
                    <span className="text-slate-700 font-medium">3 days after date</span>
                </div>
                <span className="text-xs text-slate-400">{selectedDate && isSameDate(threeDaysAfter, selectedDate) ? '' : getShortDate(threeDaysAfter)}</span>
            </button>
            <button onClick={() => onSelect(oneWeekAfter)} className="w-full flex items-center justify-between px-4 py-2 hover:bg-slate-50 group transition-colors">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Calendar className="h-4 w-4 text-purple-700" />
                        <ArrowRight className="h-2.5 w-2.5 text-purple-700 absolute -bottom-0.5 -right-1 bg-white rounded-full" />
                    </div>
                    <span className="text-slate-700 font-medium">1 week after date</span>
                </div>
                <span className="text-xs text-slate-400">{getShortDate(oneWeekAfter)}</span>
            </button>
            <button onClick={() => onSelect(oneMonthAfter)} className="w-full flex items-center justify-between px-4 py-2 hover:bg-slate-50 group transition-colors">
                <div className="flex items-center gap-3">
                    <CalendarRange className="h-4 w-4 text-purple-700" />
                    <span className="text-slate-700 font-medium">1 month after date</span>
                </div>
                <span className="text-xs text-slate-400">{getShortDate(oneMonthAfter)}</span>
            </button>
            <button onClick={() => onSelect(undefined)} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 group text-slate-500 transition-colors">
                <Ban className="h-4 w-4" />
                <span className="font-medium">No Deadline</span>
            </button>
        </div>

        {/* Calendar */}
        <div className="p-4">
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
    </div>
  );
};
