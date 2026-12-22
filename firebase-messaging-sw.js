importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBAZ6p3lhpWNJ3d-2ahBbsuOgJNm6w0v2A",
  authDomain: "zinpay-f45b0.firebaseapp.com",
  projectId: "zinpay-f45b0",
  storageBucket: "zinpay-f45b0.firebasestorage.app",
  messagingSenderId: "483594484710",
  appId: "1:483594484710:web:c9a084068457491342b427"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload && payload.notification && payload.notification.title) || "ZinPay";
  const body = (payload && payload.notification && payload.notification.body) || "Nova atualização disponível.";
  self.registration.showNotification(title, {
    body,
    data: (payload && payload.data) || {}
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/");
    })
  );
});
