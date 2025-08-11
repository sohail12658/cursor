var elam = document.querySelectorAll('.elem');

elam.forEach(function (el) {
    el.addEventListener('mouseenter', function () {
        el.childNodes[3].style.opacity = 1;
    });
        el.addEventListener('mouseleave', function () {
            el.childNodes[3].style.opacity = 0;
        });
         el.addEventListener('mousemove', function (_dets) {
        el.childNodes[3].style.left = _dets.clientX+ 'px';
    });
        el.addEventListener('mouseleave', function (_dets) {
            el.childNodes[3].style.top = _dets.clientY+ 'px';
        });

    });