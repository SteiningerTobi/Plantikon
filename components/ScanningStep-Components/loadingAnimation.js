import PhotoComponent from "./photoStep.js";

/**
 * Displays a loading animation with logo and dot animation.
 * Used during processing/loading states.
 */
export default class LoadingAnimation extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = this.template();
    }

    template(){
        return `
            <div class="container">
                <img src="../../logo.png" alt="loading" class="loading-animation"/>  
                <div class="loadingText">Loading<span class="dot-animation"></span></div>
            </div>
        `;
    }
}

customElements.define('loading-animation', LoadingAnimation);
