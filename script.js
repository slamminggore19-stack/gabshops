const items = [
  {
    name: "Raccoon",
    game: "280 Php",
    image: "images/raccoon.JFIF",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  },
  {
    name: "Chicken Zombie",
    game: "50 php",
    image: "images/chicken.JFIF",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  },
  {
    name: "Fennec Fox",
    game: "170 Php",
    image: "images/Fennec.jfif",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  },
  {
    name: "744T Sheckles",
    game: "20 Php",
    image: "images/sheckles.jfif",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  },
  {
    name: "Mimic",
    game: "100 Php",
    image: "images/mimic.jfif",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  },
  {
    name: "Corrupted Kitsune",
    game: "90 Php",
    image: "images/corruptedk.jfif",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  },
  {
    name: "Disco Bee",
    game: "300 Php",
    image: "images/disco.JFIF",
    contact: "https://www.facebook.com/share/1GJgZm6iD1/"
  }
];

const container = document.getElementById("items");

items.forEach(item => {
  const card = document.createElement("div");
  card.className = "item-card";
  card.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p><i>${item.game}</i></p>
    <a href="${item.contact}" target="_blank">
      <button>Contact Seller</button>
    </a>
  `;
  container.appendChild(card);
});
