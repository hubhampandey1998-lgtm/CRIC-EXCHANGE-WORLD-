
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyANaKcjVORhhKjloeH3T3tpbkQQC_3sMhoU",
  authDomain: "cric-exchange-9e455.firebaseapp.com",
  projectId: "cric-exchange-9e455",
  storageBucket: "cric-exchange-9e455.firebasestorage.app",
  messagingSenderId: "978172022782",
  appId: "1:978172022782:web:0cbc28d95d0f2642713aaf"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "CRIC EXCHANGE WORLD";
  const options = {
    body: payload.notification?.body || "You have a new notification!",
    icon: "/icon.png",
    data: {
      url: "/"
    }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(
      event.notification.data?.url || "/"
    )
  );
});
