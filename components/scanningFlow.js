// 'use strict';
//
// import Plantikon_Component from "../../core/plantikon_component.js";
// import ScanningModel from "../../models/scanning_model.js";
//
// export default class ScanFlowComponent extends Plantikon_Component {
//     constructor() {
//         super();
//         this.state = {
//             step: 'intro', // intro, info, photo, confirm, loading, result, input, nickname
//             photoData: null,
//             scanResult: null,
//         };
//     }
//
//     connectedCallback() {
//         this.render();
//         this.addEventListeners();
//     }
//
//     addEventListeners() {
//         this.addEventListener('next', (e) => {
//             if (e.detail?.step) {
//                 this.state.step = e.detail.step;
//                 this.render();
//             }
//         });
//
//         this.addEventListener('photoSaved', (e) => {
//             this.state.photoData = e.detail.photoData;
//             this.state.step = 'confirm';
//             this.render();
//         });
//
//         this.addEventListener('confirmPhoto', (e) => {
//             if (e.detail.accepted) {
//                 this.state.step = 'loading';
//                 this.render();
//                 this.startIdentification();
//             } else {
//                 this.state.step = 'photo';
//                 this.render();
//             }
//         });
//
//         this.addEventListener('manualEntry', () => {
//             this.state.step = 'input';
//             this.render();
//         });
//
//         this.addEventListener('savePlant', () => {
//             this.state.step = 'nickname';
//             this.render();
//         });
//
//         this.addEventListener('restart', () => {
//             this.state = {
//                 step: 'intro',
//                 photoData: null,
//                 scanResult: null
//             };
//             this.render();
//         });
//     }
//
//     async startIdentification() {
//         const base64 = ScanningModel.dataURLtoBase64(this.state.photoData);
//         try {
//             const result = await ScanningModel.identifyPlant([base64]);
//             this.state.scanResult = result;
//             this.state.step = 'result';
//         } catch (err) {
//             console.error('Scan failed:', err);
//             this.state.step = 'result'; // still show result step, you could enhance with error UI
//         }
//         this.render();
//     }
//
//     template() {
//         switch (this.state.step) {
//             case 'intro':
//                 return `<step-intro></step-intro>`;
//             case 'info':
//                 return `<step-info></step-info>`;
//             case 'photo':
//                 return `<step-photo></step-photo>`;
//             case 'confirm':
//                 return `<step-confirm photo="${this.state.photoData}"></step-confirm>`;
//             case 'loading':
//                 return `<step-loading></step-loading>`;
//             case 'result':
//                 return `<step-result data='${JSON.stringify(this.state.scanResult)}'></step-result>`;
//             case 'input':
//                 return `<step-input></step-input>`;
//             case 'nickname':
//                 return `<step-nickname></step-nickname>`;
//             default:
//                 return `<div>Error: Unknown step</div>`;
//         }
//     }
// }
//
// customElements.define('scan-flow', ScanFlowComponent);
