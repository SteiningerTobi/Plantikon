import PLANT_Component from "../core/PLANT_Component.js";

class ScanView extends PLANT_Component {
    template() {
        return `
          <h2>Scan deine Pflanze</h2>
          <p>Hier wird später die Kamera verwendet.</p>
        `;
    }
}

customElements.define("my-plants", scanView);
