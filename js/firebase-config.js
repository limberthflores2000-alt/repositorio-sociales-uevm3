// js/firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyDipR8035DQWQAIO_uyEnfvN1ar05I_09w",
  authDomain: "repositorio-sociales-uevm3.firebaseapp.com",
  databaseURL: "https://repositorio-sociales-uevm3-default-rtdb.firebaseio.com",
  projectId: "repositorio-sociales-uevm3",
  storageBucket: "repositorio-sociales-uevm3.firebasestorage.app",
  messagingSenderId: "876910050891",
  appId: "1:876910050891:web:10c9506fad0788871a97ce"
};

// Inicializar Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Exportar referencias globales para js/app.js
window.db = firebase.database();
window.auth = firebase.auth();