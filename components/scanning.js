'use strict';

import Plantikon_Component from "../core/plantikon_component.js";
import './ScanningStep-Components/importantInfo.js';
import './ScanningStep-Components/Intro_Step.js';
import './ScanningStep-Components/inputInfo.js';
import './ScanningStep-Components/photo.js';
import './ScanningStep-Components/PlantNickname.js'
import './ScanningStep-Components/outro.js'
import './ScanningStep-Components/loadingAnimation.js';
import {savePlantToFirebase} from "../js/db.js";


export default class ScanningComponent extends Plantikon_Component {
    constructor() {
        super();
        this.state = {
            step: 'intro',
            prev: '',
            photoData: null,
            scanResult: null,
            inputData: null,
            nickname: '',
        };
        this.addEventListener('identificationComplete', (e) => {
            this.state.photoData = e.detail.photoData;
            this.state.scanResult = e.detail.scanResult;
            console.log(this.state.scanResult);

            this.state.step = 'loading';
            this.render();

            setTimeout(() => {
                this.state.step = 'result';
                this.state.prev = 'photo';
                this.render();

                setTimeout(() => {
                    const resultElement = this.querySelector('result-plant');
                    if (resultElement) {
                        resultElement.result = this.state.scanResult;
                    } else {
                        console.warn("result-plant not found after render.");
                    }
                }, 0);
            }, 2000);
        });

        this.addEventListener("plantAdded", async (e) => {
            const plant = e.detail.plant;
            console.log("Neues Plant-Objekt:", plant);

            if (window.plantikon) {
                window.plantikon.addPlant(plant);
            }

            await savePlantToFirebase(plant.toJSON());
            console.log("Speichern fertig!");

            // Weiter mit UI
            this.state.step = 'outro';
            this.state.prev = '';
            this.state.scanResult = null;
            this.state.inputData = null;
            this.state.nickname = '';
            this.state.photoData = null;
            this.render();
        });





        // this.addEventListener('identificationConfirm', (e) => {
        //     this.state.prev = 'result';
        //     this.state.step = 'nickname';
        //     console.log(this.state.step)
        //     this.render();
        //
        //     setTimeout(() => {
        //         const resultElement = this.querySelector('result-plant');
        //         if (resultElement) {
        //             resultElement.result = this.state.scanResult;
        //         } else {
        //             console.warn("result-plant not found after render.");
        //         }
        //     }, 0);
        // });

    }

    onRouteEnter() {
        console.log(" :;")
    }

    onRouteLeave() {
        console.log("Leaving ScanningComponent");
        this.state = {
             step: 'intro',
        //     prev: '',
        //     photoData: null,
        //     scanResult: null,
        //     inputData: null,
        //     nickname: '',
        };
    }

    connectedCallback() {
        this.addEventListeners();
    }

    addEventListeners() {
        this.addEventListener('click', (e) => {
            if (e.target.classList.contains('left')) {
                this.state.step = 'info';
                this.render();
            }
            if (e.target.classList.contains('right')) {
                this.state.step = 'input';
                this.render();
            }
        });

        this.addEventListener('goBack', () => {
            this.state.step = 'intro';
            this.render();
        });

        this.addEventListener('goPhoto', () => {
            this.state.step = 'photo';
            this.render();
        });

        this.addEventListener('identificationConfirm',() => {
            this.state.prev = 'result';
            this.state.step = 'nickname';
            this.render();
        });

        this.addEventListener("goIntro", () => {
            this.state.step = 'intro';
            this.render();
        });

        this.addEventListener("goMyPlants", () => {
            location.hash = '#/plants';
        });
    }

    template() {
        if (this.state.prev === 'photo') {
            const photoComp = this.querySelector('photo-component');
            if (photoComp?.stopCamera) {
                photoComp.stopCamera();
            }
        }

        switch (this.state.step) {
            case 'intro':
                this.state.prev = '';
                return `<intro-step></intro-step>`;
            case 'info':
                this.state.prev = 'intro';
                return `<important-info></important-info>`;
            case 'photo':
                this.state.prev = 'info';
                return `<photo-component></photo-component>`;
            //case 'confirm': return `<step-confirm photo="${this.state.photoData}"></step-confirm>`;
            case 'loading':
                return `<loading-animation></loading-animation>`;
            case 'result':
                return `<result-plant photo="${this.state.photoData}"></result-plant>`;
            case 'nickname':
                this.state.prev = 'result';
                console.log(this.state.step);
                return `<nickname-plant photo="${this.state.photoData}" result='${JSON.stringify(this.state.scanResult)}'></nickname-plant>`;
            case 'input':
                this.state.prev = 'intro';
                return `<input-info></input-info>`;
            case 'addedPlant':
                this.state.prev = 'intro';
                return `<added-plant-overview photo="${this.state.photoData}"></added-plant-overview>`;
            case 'outro':
                return `<outro-step></outro-step>`;
            default:
                location.hash = '#/404';
        }
    }





// template() {
    //     if (this.state.view === 'choice') {
    //         return /*html*/`
    //             <div class="header">
    //               <h1>Add new Plant &#127793;</h1>
    //             </div>
    //             <div class="header">
    //               <p id="quest">How do you want to add a new plant?</p>
    //             </div>
    //             <div class="choice">
    //               <div class="leftside">
    //                 <button class="left icon">
    //                     <i class="bi green_icons bi-camera left"></i>
    //                 </i></button>
    //                 <p class="iconfont left">scan plant</p>
    //               </div>
    //               <div class="rightside">
    //                 <button class="right icon">
    //                     <i class="bi green_icons bi-hand-index right"></i>
    //                 </button>
    //                 <p class="iconfont right">add manually</p>
    //               </div>
    //             </div>
    //         `;
    //     }
    //     if (this.state.view === 'important') {
    //         return `<important-info></important-info>`;
    //     }
    //     if (this.state.view === 'input') {
    //         return `<input-info></input-info>`;
    //     }
    //     if (this.state.view === 'photo') {
    //         return `<photo-component></photo-component>`;
    //     }
    // }

}

customElements.define('scanning-component', ScanningComponent);


