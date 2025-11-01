import { format, isToday, isTomorrow, isPast, differenceInDays } from 'date-fns'

export function formatDate(date: string): string {
  const dateObj = new Date(date);
  
  if (isToday(dateObj)) {
    return 'Today';
  }
  
  if (isTomorrow(dateObj)) {
    return 'Tomorrow';
  }
  
  return format(dateObj, 'MMM d, yyyy');
}

export function getDateUrgency(dueDate: string): 'overdue' | 'today' | 'soon' | 'normal' {
  const date = new Date(dueDate);
  
  if (isPast(date) && !isToday(date)) {
    return 'overdue';
  }
  
  if (isToday(date)) {
    return 'today';
  }
  
  const daysUntilDue = differenceInDays(date, new Date());
  
  if (daysUntilDue <= 3) {
    return 'soon';
  }
  
  return 'normal';
}

export function getUrgencyColor(urgency: 'overdue' | 'today' | 'soon' | 'normal'): string {
  switch (urgency) {
    case 'overdue':
      return 'text-red-600';
    case 'today':
      return 'text-orange-600';
    case 'soon':
      return 'text-yellow-600';
    default:
      return 'text-gray-600';
  }
}

export function getUrgencyBadge(urgency: 'overdue' | 'today' | 'soon' | 'normal'): string {
  switch (urgency) {
    case 'overdue':
      return 'bg-red-100 text-red-800';
    case 'today':
      return 'bg-orange-100 text-orange-800';
    case 'soon':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}