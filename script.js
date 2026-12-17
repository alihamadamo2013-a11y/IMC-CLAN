// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCCMIhq4M63imoLHrIZCfdAFSN70kECE4A",
  authDomain: "clan-imc.firebaseapp.com",
  projectId: "clan-imc",
  storageBucket: "clan-imc.firebasestorage.app",
  messagingSenderId: "517937446509",
  appId: "1:517937446509:web:42e5cf2f337f111a6d0964",
  measurementId: "G-ZSEZNF1V53",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "رسالة جديدة - clan IMC";
  const body = payload.notification?.body || "وصلك إشعار جديد داخل الكلان.";

  self.registration.showNotification(title, {
    body: body,
    icon: "https://cdn-icons-png.flaticon.com/512/1827/1827370.png",
    dir: "rtl",
    lang: "ar",
  });
});
