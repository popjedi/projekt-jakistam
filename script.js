let games = [
  ["Minecraft", "gra survivalowa z klocków"],
  ["Cyberpunk 2077", "RPG sience fiction"],
  ["Wiedźmin 3: Dziki Gon", "RPG, mitologia słowiańska"],
  ["GTA V", "Akcja"],
  ["Fortnite", "Battle royale"]
];

let cytats = [
  "Gry rozwijają wyobraźnię",
  "Trening czyni mistrza",
  "Nigdy się nie poddawaj"
];

let cytat = document.getElementById("cytat");
let randomNumber = Math.floor(Math.random() * cytats.length);
cytat.innerHTML = cytats[randomNumber];

function setBackground() {
  let colors = ["lightblue", "lightgreen", "lightyellow"];
  let random = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[random];
}

setBackground();

let container = document.getElementById("gamesContainer");

function showGames() {
  container.innerHTML = "";

  for (let i = 0; i < games.length; i++) {
    let div = document.createElement("div");
    div.className = "card";

    let title = document.createElement("h3");
    title.innerHTML = games[i][0];

    let desc = document.createElement("p");
    desc.innerHTML = games[i][1];

    div.appendChild(title);
    div.appendChild(desc);

    container.appendChild(div);
  }
}

showGames();

let search = document.getElementById("search");

search.addEventListener("input", function() {
  let text = search.value.toLowerCase();
  let wynik = [];

  for (let i = 0; i < games.length; i++) {
    let name = games[i][0].toLowerCase();

    if (name.indexOf(text) != -1) {
      wynik.push(games[i]);
    }
  }

  container.innerHTML = "";

  for (let j = 0; j < wynik.length; j++) {
    let div = document.createElement("div");
    div.className = "card";

    let title = document.createElement("h3");
    title.innerHTML = wynik[j][0];

    let desc = document.createElement("p");
    desc.innerHTML = wynik[j][1];

    div.appendChild(title);
    div.appendChild(desc);

    container.appendChild(div);
  }
});

function loginUser() {
  let login = document.getElementById("loginInput").value;
  let msg = document.getElementById("welcomeMsg");

  if (login == "") {
    msg.innerHTML = "Wpisz login";
  } else {
    msg.innerHTML = "Witaj " + login;
  }
}

let motyw = document.getElementById("zmienMotyw");

motyw.addEventListener("click", function() {
  if (document.body.className == "dark") {
    document.body.className = "";
    setBackground();
  } else {
    document.body.className = "dark";
    document.body.style.backgroundColor = "";
  }
});