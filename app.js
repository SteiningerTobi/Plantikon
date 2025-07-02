'use strict';
import myPlantikon from "./classes/MyPlantikon.js";
window.plantikon = new myPlantikon();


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

window.plantikon = new myPlantikon();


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

