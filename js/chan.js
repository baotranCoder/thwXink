// let thongbaof12 = 'hệ thống đang check ra đang mở f12.';
// let u = 'https://baodienbienphu.vn/tin-bai/van-hoa/bao-ton-ban-sac-van-hoa-cac-dan-toc-tinh-dien-bien';
// window.onload = function () {
//     document.addEventListener('keydown', function (e) {
//         if (e.key === "F12" ||
//             (e.ctrlKey && e.shiftKey && e.key === "I") ||
//             (e.ctrlKey && e.key === "U")) {
//             e.preventDefault();
//             alert(thongbaof12);
//             console.log(thongbaof12);
//             window.location.href = u;
//         }
//     });
// }
// let i = 10;
// setInterval(() => {
//     document.addEventListener('keydown', function (e) {
//         if (e.key === "F12" ||
//             (e.ctrlKey && e.shiftKey && e.key === "I") ||
//             (e.ctrlKey && e.key === "U")) {
//             e.preventDefault();
//             alert(thongbaof12);
//             console.log(thongbaof12);
//             window.location.href = u;
//         }
//     });
// }, i);
// let txtw = 'bạn đang mở txt menu.'
// window.onload = function () {
//     document.addEventListener('contextmenu', function (e) {
//         e.preventDefault();
//         alert(txtw);
//         console.log(txtw);
//         window.location.href = u;
//     });
// }

// let g = 10;
// setInterval(() => {
//     document.addEventListener('contextmenu', function (e) {
//         e.preventDefault();
//         alert(txtw);
//         console.log(txtw);
//         window.location.href = u;
//     });
// }, g);

// setInterval(function () {
//     if (window.outerWidth - window.innerWidth > 160 ||
//         window.outerHeight - window.innerHeight > 160) {
//         console.log("DevTools đang mở");
//         alert("DevTools đang mở");
//         window.location.href = u;
//     }
// }, g);

// setInterval(() => {
//     document.addEventListener('copy', function (e) {
//         e.preventDefault();
//         alert('Không được copy!');
//         console.log('Không được copy!');
//         window.location.href = u;
//     });
// }, g);

// setInterval(() => {
//     document.addEventListener('dragstart', function (e) {
//         e.preventDefault();
//         alert('Chặn kéo thả ảnh');
//         console.log('Chặn kéo thả ảnh');
//         window.location.href = u;
//     })
//     document.querySelectorAll('img').forEach(img => {
//         img.addEventListener('mousedown', e => e.preventDefault());
//         alert('Chặn click vào ảnh');
//         console.log('Chặn click vào ảnh');
//         window.location.href = u;
//     });
// }, g);