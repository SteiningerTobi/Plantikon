'use strict';

import Plantikon_Component from "../core/plantikon_component.js";

export default class NotFoundComponent extends Plantikon_Component {
    constructor() {
        super();

        this.text = 'Die gewünschte Seite ist nicht verfügbar... ';
    }

    template() {
        return `
        <section id="main_content">
            <h1>❌ ${this.text}</h1>
            <p>
            Oh nein! 😢 Die Seite, die du suchst, existiert nicht oder wurde verschoben.
            <br>
            <br>
            <b>Mögliche Gründe:</b>
            <br>- Der Link ist falsch oder veraltet.
            <br>- Die Seite wurde entfernt oder umbenannt.
            <br>- Ein Tippfehler hat sich eingeschlichen.
            </p>
            <p><a href="#/contact">Contact us!</a></p>
            <p><a href="#/i-dont-exist">I lead to a non existent page</a></p>
            <img src="../404.webp" alt="Seite nicht gefunden" />
        </section>
        `;
    }
}

customElements.define('not-found-component', NotFoundComponent);