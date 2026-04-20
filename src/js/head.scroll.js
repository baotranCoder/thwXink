let bngok = document.querySelector('.bngok');
let zboody = document.body;
let bngk = document.querySelector('.bngk');
let message_ = document.querySelector('.message-');

let min = 0;
let max = 50;

window.addEventListener('scroll', function () {
    if (window.scrollY > max) {
        bngok.classList.add('bngoks');
        bngok.classList.remove('bngok');
        bnk();
    } else {
        bngok.classList.remove('bngoks');
        bngok.classList.add('bngok');
        nks();
    }
});
function bnk() {
    bngk.classList.add('v');
    message_.classList.add('z');
}
function nks() {
    bngk.classList.remove('v');
    message_.classList.remove('z');
}