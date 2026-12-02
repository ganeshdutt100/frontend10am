async function getJoke() {
  let setUpText = document.querySelector(".setUp");
  let punchlineText = document.querySelector(".punchline");

  setUpText.innerHTML = "Loading...";
  punchlineText.innerHTML = "";
  console.log("Fetching a random joke...");

  try {
    const response = await fetch(
      "https://official-joke-api.appspot.com/random_joke",
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    setUpText.innerHTML = data.setup;
    punchlineText.innerHTML = data.punchline;
  } catch (err) {
    setUpText.innerHTML = "Failed to load joke.";
    console.error(err);
  }
}
