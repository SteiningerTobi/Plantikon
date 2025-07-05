/*
// db.js
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
// Import the functions you need from the SDKs you need


// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


const firebaseConfig = {

    apiKey: "AIzaSyAHhVq2wbofMFT-uWunKSL1RY3-Q3psnjo",

    authDomain: "plantikon-f765d.firebaseapp.com",

    databaseURL: "https://plantikon-f765d-default-rtdb.europe-west1.firebasedatabase.app",

    projectId: "plantikon-f765d",

    storageBucket: "plantikon-f765d.firebasestorage.app",

    messagingSenderId: "26803146583",

    appId: "1:26803146583:web:fdca6f483abb8934e53812"

};
// Initialize Firebase

const app = initializeApp(firebaseConfig);

const db = getFirestore(app); //wenn dabei geht nicht, wenn nicht dabei dann zeile 37 geht nicht

export async function savePlantToFirestore(plant) {
    try {
        const docRef = await addDoc(collection(db, "plants"), plant);
        console.log("Pflanze gespeichert mit ID:", docRef.id);
    } catch (e) {
        console.error("Fehler beim Speichern in Firestore:", e);
    }
}
*/

// db.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, setDoc, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

import Plant from '../classes/Plant.js';

const firebaseConfig = {
    apiKey: "AIzaSyAHhVq2wbofMFT-uWunKSL1RY3-Q3psnjo",
    authDomain: "plantikon-f765d.firebaseapp.com",
    databaseURL: "https://plantikon-f765d-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "plantikon-f765d",
    storageBucket: "plantikon-f765d.appspot.com", // angepasst
    messagingSenderId: "26803146583",
    appId: "1:26803146583:web:fdca6f483abb8934e53812"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export async function savePlantToFirebase(plant) {
    try {
        const docRef = await addDoc(collection(db, "plants"), plant);
        console.log("DB: Pflanze gespeichert mit ID:", docRef.id);
    } catch (e) {
        console.error("DB: Fehler beim Speichern in Firestore:", e);
    }
}


export async function loadPlantsFromFirebase() {
    const querySnapshot = await getDocs(collection(db, "plants"));
    const plants = [];
    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        data.id = docSnap.id;
        plants.push(Plant.fromJSON(data));
    });
    return plants;
}

export async function updatePlantInFirebase(plant) {
    if (!plant.id) {
        console.error("DB: Kein Plant-ID vorhanden – Update nicht möglich");
        return;
    }

    try {
        const docRef = doc(db, "plants", plant.id);
        await setDoc(docRef, plant.toJSON());
        console.log("DB: Pflanze aktualisiert in Firestore");
    } catch (error) {
        console.error("DB: Fehler beim Aktualisieren:", error);
    }
}

export async function deletePlantFromFirebase(plantId) {
    if (!plantId) {
        console.error("DB: Kein Plant-ID vorhanden – Löschen nicht möglich");
        return;
    }

    try {
        const docRef = doc(db, "plants", plantId);
        await deleteDoc(docRef);
        console.log("DB: Pflanze erfolgreich aus Firestore gelöscht");
    } catch (error) {
        console.error("DB: Fehler beim Löschen aus Firestore:", error);
    }
}
