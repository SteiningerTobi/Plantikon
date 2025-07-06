'use strict';
import myPlantikon from "./classes/MyPlantikon.js";
import {loadPlantsFromFirebase} from "./js/db.js";

/**
 * Plantikon App Entry Point
 * Handles initialization and routing
 */
window.plantikon = new myPlantikon();

loadPlantsFromFirebase().then(firebasePlants => {
    for (const plant of firebasePlants){
        window.plantikon.addPlant(plant);
    }

    const container = document.getElementById("plantikonJS");
    if (container) {
        container.innerHTML = "";
        myRouter.changeView();
    }
}).catch(err => {
    console.error("Fehler beim Laden aus Firestore:", err);
});

import MyPlantsComponent from "/components/myplants.js";
import WateringComponent from "/components/watering.js";
import ScanningComponent from "/components/scanning.js";
import NotFoundComponent from "/components/notFound.js";

import Plantikon_Router from '/core/plantikon_router.js';
import Plantikon_Route from "/core/plantikon_route.js";

const myRouter = new Plantikon_Router({
    container: document.getElementById("plantikonJS"),
    routes: [
        new Plantikon_Route({ slug: "/plants", name: "My Plants", component: new MyPlantsComponent() }),
        new Plantikon_Route({ slug: "/", name: "My Plants", component: new MyPlantsComponent() }),
        new Plantikon_Route({ slug: "/watering", name: "Watering", component: new WateringComponent() }),
        new Plantikon_Route({ slug: "/scanning", name: "Scan new Plants", component: new ScanningComponent() }),
        new Plantikon_Route({ slug: "/404", name: "Not Found", component: new NotFoundComponent() }),
    ],
    slugHome: "/plants",
    slugNotFound: "/404"
});

myRouter.init();

if ("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js")
        .then(
            registration => {console.log(`Service Worker registered with scope ${registration.scope}`);}
        )
        .catch( err=> {console.log("Service Worker registration failed: ", err);});
}



