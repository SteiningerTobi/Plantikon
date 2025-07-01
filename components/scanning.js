'use strict';

import Plantikon_Component from "../core/plantikon_component.js";
import './elementComponents/importantInfo.js';
import './elementComponents/Intro_Step.js';
import './elementComponents/inputInfo.js';
import './elementComponents/photo.js';

export default class ScanningComponent extends Plantikon_Component {
    constructor() {
        super();
        this.state = {
            step: 'intro',
            photoData: null,
            scanResult: null,
            inputData: null,
            nickname: '',
        };
    }

    connectedCallback() {
        this.addEventListeners();
    }

    addEventListeners() {
        this.addEventListener('click', (e) => {
            if (e.target.classList.contains('left')) {
                this.state.view = 'important';
                this.render();
            }
            if (e.target.classList.contains('right')) {
                this.state.view = 'input';
                this.render();
            }
        });

        this.addEventListener('goBack', () => {
            this.state.view = 'choice';
            this.render();
        });

        this.addEventListener('goPhoto', () => {
            this.state.view = 'photo';
            this.render();
        });
    }

    template() {
        switch (this.state.step) {
            case 'intro': return `<intro-step></intro-step>`;
            case 'info': return `<step-info></step-info>`;
            case 'photo': return `<step-photo></step-photo>`;
            case 'confirm': return `<step-confirm photo="${this.state.photoData}"></step-confirm>`;
            case 'loading': return `<step-loading></step-loading>`;
            case 'result': return `<step-result data='${JSON.stringify(this.state.scanResult)}'></step-result>`;
            case 'input': return `<step-input></step-input>`;
            case 'nickname': return `<step-nickname></step-nickname>`;
            default: return `<div>Unknown Step</div>`;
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


