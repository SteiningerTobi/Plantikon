'use strict'
/**
 * Client-side router handling navigation, route matching,
 * lifecycle hooks (onRouteEnter/Leave), and auto UI updates.
 * Includes 404 fallback handling.
 */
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

                setTimeout(() => {
                    const newComp = this.container.querySelector(this._getTagName(this.activeRoute.component));
                    if (newComp?.onRouteEnter) {
                        newComp.onRouteEnter();
                    }
                }, 0);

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
            this.navigateTo(this.slugHome);
        } else {
            this.changeView();
        }
    }
}