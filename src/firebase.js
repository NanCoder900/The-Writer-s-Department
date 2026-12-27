// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
   apiKey: "AIzaSyD_SKesLTEfQ7vZT0g939VqdxBc4aIbsYs",
   authDomain: "the-writers-department.firebaseapp.com",
   projectId: "the-writers-department",
   storageBucket: "the-writers-department.appspot.com",
   messagingSenderId: "919997705385",
   appId: "1:919997705385:web:f7ee563cca479525708db8",
   measurementId: "G-GZVQ9EQY6V",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const messaging = getMessaging(app);
export const requestForToken = async (swRegistration) => {
   try {
      const currentToken = await getToken(messaging, {
         vapidKey: import.meta.env.VITE_VAPID_KEY,
         serviceWorkerRegistration: swRegistration,
      });

      if (currentToken) {
         return currentToken;
      } else {
         console.log("No registration token available. Request permission.");
         return null;
      }
   } catch (err) {
      console.error("An error occurred while retrieving token.", err);
      return null;
   }
};

export { auth, db, messaging };
