'use strict'
/**
 * Route class for handling navigation within Plantikon
 * Manages route matching and component rendering
 */
export default class Plantikon_Route {
    constructor({slug, name, component}) {
        this.slug = slug;
        this.name = name;
        this.component = component;
    }

    displayRoute(container) {
        if (this.component && container) {
            this.component.render(container);
        }
    }

    getSlugFromHash() {
        return window.location.hash.split('?')[0].replace('#', '');
    }

    isCurrent() {
        console.log(this.getSlugFromHash());
        return this.getSlugFromHash() === this.slug;
    }
}