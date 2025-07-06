/**
 * Base component class for all Plantikon components
 * Provides core rendering functionality and lifecycle hooks
 */
export default class Plantikon_Component extends HTMLElement {

    constructor() {
        super();
        this._container = null;
    }

    template() {
        return `<p>
            <div class="container">-->
                <img src="../logo.png" alt="loading" class="loading-animation"/>
                <div class="loadingText">Loading<span class="dot-animation"></span></div>
            </div>
        </p>`;
    }

    render(container = null){
        this.innerHTML = this.template();
        this.onRender();
        if (container){
            this._container = container;
            this._container.innerHTML = ``;
            this._container.appendChild(this);
        }
    }

    connectedCallback(){
        this.render();
    }

    onRender(){

    }
}