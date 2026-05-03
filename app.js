const API_URL = "https://api.freeapi.app/api/v1/public/cats/cat/random";

const img = document.getElementById("catImg");
const loader = document.getElementById("loader");
const nameEl = document.getElementById("catName");
const originEl = document.getElementById("catOrigin");

async function getCat() {
  loader.innerText = "Loading...";
  img.style.display = "none";

  try {
    const res = await fetch(API_URL);
    const result = await res.json();

    console.log(result);

    const imageUrl = result?.data?.image;
    const name = result?.data?.name;
    const origin = result?.data?.origin;

    if (!imageUrl) {
      loader.innerText = "No cat found 😿";
      return;
    }

    img.src = imageUrl;
    nameEl.innerText = "Name: " + name;
    originEl.innerText = "Origin: " + origin;

    img.onload = () => {
      loader.innerText = "";
      img.style.display = "block";
    };
  } catch {
    loader.innerText = "Failed to load cat";
  }
}

getCat();
