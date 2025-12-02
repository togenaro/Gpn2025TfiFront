import { useState, useEffect } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, startOfWeek, endOfWeek } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

export function Calendar({ onDateSelect, selectedDate }) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [days, setDays] = useState([]);

    useEffect(() => {
        const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 0 });
        const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 0 });

        setDays(eachDayOfInterval({ start, end }));
    }, [currentMonth]);

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const handleDateClick = (day) => {
        if (onDateSelect) {
            onDateSelect(format(day, 'yyyy-MM-dd'));
        }
    };

    return (
        <div className="w-full max-w-sm bg-white rounded-[16px] shadow-sm border border-matsa-gray-border p-4">
            <div className="flex justify-between items-center mb-4">
                <button onClick={prevMonth} type="button" className="p-1 hover:bg-gray-100 rounded-full text-gray-600">
                    <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <h2 className="font-bold text-gray-800 capitalize">
                    {format(currentMonth, 'MMMM yyyy', { locale: es })}
                </h2>
                <button onClick={nextMonth} type="button" className="p-1 hover:bg-gray-100 rounded-full text-gray-600">
                    <ChevronRightIcon className="w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
                {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(day => (
                    <div key={day} className="text-center text-xs font-medium text-gray-400">
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {days.map((day) => {
                    const isSelected = selectedDate && isSameDay(day, new Date(selectedDate + 'T00:00:00'));
                    const isCurrentMonth = isSameMonth(day, currentMonth);

                    return (
                        <button
                            key={day.toString()}
                            type="button"
                            onClick={() => handleDateClick(day)}
                            className={`
                                h-9 w-9 rounded-full flex items-center justify-center text-sm transition-all
                                ${!isCurrentMonth ? "text-gray-300" : ""}
                                ${isCurrentMonth && !isSelected ? "text-gray-700 hover:bg-blue-50 hover:text-matsa-blue" : ""}
                                ${isSelected ? "bg-matsa-blue text-white font-bold shadow-md" : ""}
                                ${isToday(day) && !isSelected ? "border border-matsa-blue text-matsa-blue font-semibold" : ""}
                            `}
                        >
                            {format(day, 'd')}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
