import { create } from 'zustand';
import { Notification } from '@/types';

interface AppState {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'date' | 'read'>) => void;
  markAsRead: (id: string) => void;
  clearNotifications: () => void;
}

export const useStore = create<AppState>((set) => ({
  notifications: [
    {
      id: '1',
      title: 'System Update',
      message: 'System maintenance scheduled for tonight.',
      date: '2023-10-27',
      read: false,
    },
    {
      id: '2',
      title: 'New User',
      message: 'John Doe registered a new account.',
      date: '2023-10-26',
      read: true,
    },
  ],
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        { ...notification, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString().split('T')[0], read: false },
        ...state.notifications,
      ],
    })),
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  clearNotifications: () => set({ notifications: [] }),
}));