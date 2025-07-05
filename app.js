'use strict';
import myPlantikon from "./classes/MyPlantikon.js";
import Plant from "./classes/Plant.js";
import {loadPlantsFromFirebase} from "./js/db.js";

// const tplants = [
//     new Plant(null, 'Bromelia', 'Jimmy', 'bromelia.jpg', 'cactus', '2023-06-20', 'high', '7'),
//     new Plant(null, 'Monstera', 'Liselotte', 'monstera.jpg', 'tropical', '2023-06-18', 'medium', '4'),
//     new Plant(null, 'Cactus', 'Mein kleiner grüner Kaktus', 'cactus.jpg', 'desert', '2023-06-01', 'high', '20'),
//     new Plant(null, 'Orchidee', 'Sarah', 'orchid.jpg', 'epiphyte', '2023-06-19', 'medium', '7')
// ];
//
window.plantikon = new myPlantikon();
// for (const plant of tplants){
//     window.plantikon.addPlant(plant);
// }

//gehört das hier ihn?????
//Plants aus firestore datenbank load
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

/* In deiner app.js oder einer neuen router.js
window.addEventListener('hashchange', handleRoute);

//Route
function handleRoute() {
    const hash = window.location.hash.substr(2); // Entfernt "#/"
    const container = document.querySelector('.container');
    /*
    switch(hash) {
        case 'myplants':
            import('./components/myplants.js')
                .then(module => { container.innerHTML = module.default; });
            break;
        case 'scan':
            import('./components/scan.js')
                .then(module => { container.innerHTML = module.default; });
            break;
        case 'watering':
            import('./components/watering.js')
                .then(module => { container.innerHTML = module.default; });
            break;
        default:
            container.innerHTML = '<h1>Welcome to Plant App</h1>';
    }

    switch (hash) {
        case 'scan':
            import('./components/scan.js').then(() => {
                container.innerHTML = ''; // leeren
                const el = document.createElement('scan-view'); // Komponenten-Tag
                container.appendChild(el); // Einfügen
            });
            break;

    }
}

// Initialen Route beim Laden behandeln
handleRoute();*/
/*
window.addEventListener('hashchange', handleRoute);

function handleRoute() {
    const hash = window.location.hash.substr(2); // entfernt "#/"
    const container = document.querySelector('.container');

    switch (hash) {
        case 'scan':
            import('./components/scan.js').then(() => {
                container.innerHTML = ''; // Container leeren
                const el = document.createElement('scan-view'); // Komponente erzeugen
                container.appendChild(el); // Anhängen
            }).catch(console.error);
            break;

        default:
            import('./components/scan.js').then(() => {
                container.innerHTML = '';
                const el = document.createElement('scan-view');
                container.appendChild(el);
            });

    }
}

// Beim ersten Laden direkt aufrufen
window.addEventListener('load', handleRoute);
*/

