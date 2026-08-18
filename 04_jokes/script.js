const joke = document.querySelector("#joke");
const jokeBtn = document.querySelector("#joke-btn");

jokeBtn.addEventListener("click", getJoke);

async function getJoke() {
    try {
        jokeBtn.disabled = true;
        jokeBtn.textContent = "Getting joke...";
        joke.textContent = "Loading...";

        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&lang=en"
        );

        const data = await response.json();

        if (data.type === "single") {
            joke.textContent = data.joke;
        } else {
            joke.textContent = `${data.setup} ${data.delivery}`;
        }

    } catch (error) {
        joke.textContent = "Couldn't get a joke 😅";
        console.log(error);
    } finally {
        jokeBtn.disabled = false;
        jokeBtn.textContent = "Tell me a joke";
    }
}