'use strict'

export default class Plantikon_Router {
    constructor({ container, routes = [], slugHome = '/', slugNotFound = '/404' }){
        this.container = container;
        this.routes = routes;
        this.slugHome = slugHome;
        this.slugNotFound = slugNotFound;
        this.activeRoute = null;
    }

    navigateTo(slug) {
        window.location.hash = `#${slug}`;
    }

    changeView() {
        let currentSlug = window.location.hash.replace(/^#\/?/, '');
        if (!currentSlug.startsWith('/')) {
            currentSlug = '/' + currentSlug;
        }

        const matchedRoute = this.routes.find(route => route.slug === currentSlug);

        if (matchedRoute) {
            this.activeRoute = matchedRoute;
            this.activeRoute.displayRoute(this.container);

                if (this.activeRoute) {
                    const prevComp = this.container.querySelector(this._getTagName(this.activeRoute.component));
                    if (prevComp?.onRouteLeave) {
                        prevComp.onRouteLeave();
                    }
                }

                this.activeRoute = matchedRoute;
                this.activeRoute.displayRoute(this.container);

                // Wait for DOM to render before calling onRouteEnter
                setTimeout(() => {
                    const newComp = this.container.querySelector(this._getTagName(this.activeRoute.component));
                    if (newComp?.onRouteEnter) {
                        newComp.onRouteEnter();
                    }
                }, 0);

            // let activeComp;
            // switch (this.activeRoute.slug){
            //     case '/plants':
            //         activeComp = document.getElementsByTagName('myplants-component')[0];
            //         break;
            //     case '/scanning':
            //         activeComp = document.getElementsByTagName('scanning-component')[0];
            //         activeComp.state = {
            //             step: 'intro',
            //             prev: '',
            //             photoData: null,
            //             scanResult: null,
            //             inputData: null,
            //             nickname: '',
            //         }
            //         activeComp.render();
            //         break;
            //     case '/watering':
            //         activeComp = document.getElementsByTagName('watering-component');
            //         break
            //     default:
            //         break
            // }

            this.navigateTo(this.activeRoute.slug);
            this.markLocation(this.activeRoute.slug);
        } else {
            this.navigateTo(this.slugNotFound);
        }
    }

    _getTagName(componentInstance) {
        return componentInstance.constructor.name
            .replace(/([A-Z])/g, '-$1')
            .toLowerCase()
            .slice(1);
    }

    markLocation(slug){
        let naviBtns = document.querySelectorAll(".nav-link")
        for (let naviBtn of naviBtns){
            if (naviBtn.classList.contains("active")){
                naviBtn.classList.remove("active")
            }
            if (naviBtn.id === slug) {
                naviBtn.classList.add("active");
            }

        }
    }

    init() {
        window.addEventListener("hashchange", this.changeView.bind(this));

        if (!window.location.hash || window.location.hash === "#" || window.location.hash === "#/") {
            this.navigateTo(this.slugHome); // leitet auf /plants weiter
        } else {
            this.changeView();
        }
    }

}