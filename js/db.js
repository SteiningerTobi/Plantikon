
// TODO: Add SDKs for Firebase products that you want to use
import {getFirestore,collection,addDoc,onSnapshot,deleteDoc, doc, enableIndexedDbPersistence} from  "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";

// https://firebase.google.com/docs/web/setup#available-libraries


// Import the functions you need from the SDKs you need

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

const firebaseConfig = {

    apiKey: "AIzaSyAHhVq2wbofMFT-uWunKSL1RY3-Q3psnjo",

    authDomain: "plantikon-f765d.firebaseapp.com",

    projectId: "plantikon-f765d",

    storageBucket: "plantikon-f765d.firebasestorage.app",

    messagingSenderId: "26803146583",

    appId: "1:26803146583:web:fdca6f483abb8934e53812"

};


// Initialize Firebase

const app = await initializeApp(firebaseConfig);
const db = await getFirestore(app);
enableIndexedDbPersistence(db).catch((err) => {
    if (err.code == 'failed-precondition') {
        // Multiple tabs open, persistence can only be enabled
        // in one tab at a a time.
        // ...
        console.log("Multiple tabs open");
    } else if (err.code == 'unimplemented') {
        // The current browser does not support all of the
        // features required to enable persistence
        // ...
        console.error("browser does not support required features");
    }
});



