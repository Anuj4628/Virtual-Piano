let pianoKeys = document.querySelectorAll("#piano-keys li");

let audio = new Audio("tunes/freesound_community-piano-g-6200.mp3");

pianoKeys.forEach(key => {

    key.addEventListener("click", () => {

        audio.currentTime = 0; // restart sound
        audio.play();

    });

});
document.addEventListener("keydown", () => {
    audio.currentTime = 0;
    audio.play();
});


gsap.from("#main",{
    y:100,
    opacity:0,
    duration:1,
    ease:"power3.out"
})

gsap.from("header",{
    y:-50,
    opacity:0,
    duration:1,
    delay:0.3
})

pianoKeys.forEach(key => {

    key.addEventListener("click", () => {

        audio.currentTime = 0;
        audio.play();

        gsap.fromTo(key,
            {y:0},
            {y:6, duration:0.1, yoyo:true, repeat:1}
        )

    });

});