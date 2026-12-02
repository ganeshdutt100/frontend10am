async function getJoke() {
  let setUpText = document.querySelector(".setUp");
  let punchlineText = document.querySelector(".punchline");

  setUpText.innerHTML = "Loading...";
  punchlineText.innerHTML = "";
  console.log("Fetching a random joke...");

  try {
    const res = await fetch(
      "https://v2.jokeapi.dev/joke/Programming?safe-mode&type=twopart",
    );
    const data = await res.json();
    if (!data.error) console.log(data.joke);

    setUpText.innerText = data.setup;
    punchlineText.innerText = data.delivery;
  } catch (err) {
    setUpText.innerHTML = "Failed to load joke.";
    console.error(err);
  }
}
