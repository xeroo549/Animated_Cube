addEventListener('DOMContentLoaded', () => {

    const tl = gsap.timeline({
        repeat: -1,
    });


    tl.to(".box", {
        duration: 1,
        x: window.innerWidth / 2 - 100,
    })
        .to(".box", {
            duration: 1,
            x: 0,
        })
        .to(".box", {
            duration: 1,
            x: -window.innerWidth / 2 + 100,
        })
        .to(".box", {
            duration: 1,
            x: 0,
            rotate: 360,
            scale: 1.5,
        })
        .to(".box", {
            duration: 1,
            x: 0,
            rotate: 360,
            scale: 1,
        });



});