importScripts(
   "https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js",
);
importScripts(
   "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js",
);

firebase.initializeApp({
   apiKey: "AIzaSyD_SKesLTEfQ7vZT0g939VqdxBc4aIbsYs",
   authDomain: "the-writers-department.firebaseapp.com",
   projectId: "the-writers-department",
   storageBucket: "the-writers-department.appspot.com",
   messagingSenderId: "919997705385",
   appId: "1:919997705385:web:f7ee563cca479525708db8",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
   const title =
      payload.data?._title || payload.notification?.title || "New Notification";
   const body = payload.data?._body || payload.notification?.body || "";

   self.registration.showNotification(title, {
      body,
      icon: "/icons/icon-192x192.png",
      data: payload.data,
   });
});

self.addEventListener("notificationclick", (event) => {
   const data = event.notification.data;
   const urlToOpen = data?.postId ? `/view-post/${data.postId}` : "/app";

   event.notification.close();

   event.waitUntil(
      clients
         .matchAll({ type: "window", includeUncontrolled: true })
         .then((clientList) => {
            for (const client of clientList) {
               if ("focus" in client) {
                  client.navigate(urlToOpen);
                  return client.focus();
               }
            }
            if (clients.openWindow) return clients.openWindow(urlToOpen);
         }),
   );
});
