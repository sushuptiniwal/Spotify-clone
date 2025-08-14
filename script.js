let audioPlayer = document.getElementById("audio-player");
let playButtons = document.querySelectorAll(".play-btn");

playButtons.forEach(button => {
    button.addEventListener("click", () => {
        let songSrc = button.getAttribute("data-song");

        if (audioPlayer.src.includes(songSrc) && !audioPlayer.paused) {
            audioPlayer.pause();
            button.textContent = "▶";
        } else {
            audioPlayer.src = songSrc;
            audioPlayer.play();
            playButtons.forEach(btn => btn.textContent = "▶");
            button.textContent = "⏸";
        }
    });
});
