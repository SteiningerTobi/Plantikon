import myplants from "./components/myplants.js";


if ("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js")
        .then(
            registration => {console.log(`Service Worker registered with scope ${registration.scope}`);}
        )
        .catch( err=> {console.log("Service Worker registration failed: ", err);});
}


// In deiner app.js oder einer neuen router.js
window.addEventListener('hashchange', handleRoute);

//Route
function handleRoute() {
    const hash = window.location.hash.substr(2); // Entfernt "#/"
    const container = document.querySelector('.container');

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
}

// Initialen Route beim Laden behandeln
handleRoute();