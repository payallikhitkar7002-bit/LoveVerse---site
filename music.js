

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("backgroundMusic");

    if (!music) {
        console.error("Music element not found!");
        return;
    }

    music.volume = 0.4;

    music.play()
        .then(() => {
            console.log("❤️ Music started successfully!");
        })
        .catch(error => {
            console.log("Autoplay blocked or audio unavailable:", error);

            document.addEventListener("click", function startAfterClick() {
                music.play()
                    .then(() => {
                        console.log("❤️ Music started!");
                    })
                    .catch(err => console.error(err));

                document.removeEventListener("click", startAfterClick);
            }, { once: true });
        });

});

