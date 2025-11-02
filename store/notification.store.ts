// store/notification.store.ts
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { create } from "zustand";

interface NotificationStore {
  fcmToken: string;
  channels: Notifications.NotificationChannel[];
  notification: Notifications.Notification | undefined;

  setFcmToken: (token: string) => void;
  setChannels: (channels: Notifications.NotificationChannel[]) => void;
  setNotification: (
    notification: Notifications.Notification | undefined
  ) => void;
  initNotifications: () => Promise<void>;
  cleanup: () => void;
}

let notificationListener: Notifications.EventSubscription | undefined;
let responseListener: Notifications.EventSubscription | undefined;

export const useNotificationStore = create<NotificationStore>((set) => ({
  fcmToken: "",
  channels: [],
  notification: undefined,

  setFcmToken: (token) => set({ fcmToken: token }),
  setChannels: (channels) => set({ channels }),
  setNotification: (notification) => set({ notification }),

  initNotifications: async () => {
    try {
      // Request permissions
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== "granted") {
        console.log("❌ Notification permission not granted");
        return;
      }

      if (Platform.OS === "android" && Device.isDevice) {
        const token = await Notifications.getExpoPushTokenAsync();
        console.log("token: ", token);
        set({ fcmToken: token.data });
      }

      if (Platform.OS === "android") {
        const channels = await Notifications.getNotificationChannelsAsync();
        set({ channels: channels ?? [] });
      }

      notificationListener = Notifications.addNotificationReceivedListener(
        (notification) => {
          console.log("🔔 Notification Received:", notification);
          set({ notification });
        }
      );

      responseListener = Notifications.addNotificationResponseReceivedListener(
        (response) => {
          console.log("🔔 Notification Response:", response);
        }
      );
    } catch (error) {
      console.error("❌ Error initializing notifications:", error);
    }
  },

  cleanup: () => {
    if (notificationListener) {
      notificationListener.remove();
      notificationListener = undefined;
    }
    if (responseListener) {
      responseListener.remove();
      responseListener = undefined;
    }
  },
}));

// Helper function để schedule notification
export async function schedulePushNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "You've got mail! 📬",
      body: "Here is the notification body",
      data: { data: "goes here", test: { test1: "more data" } },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 2,
      repeats: false,
    },
  });
}
