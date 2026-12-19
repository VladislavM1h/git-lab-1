let player = {
  name: "Герой",
  health: 100,
  attack: 20
};

let monster = {
  name: "Гоблін",
  health: 80,
  attack: 15
};

let inventory = ["Меч", "Щит", "Зілля здоров'я"];

function attack() {
  monster.health = monster.health - player.attack;
  console.log(player.name + " атакує монстра!");
  console.log("Здоров'я монстра: " + monster.health + " HP");
  console.log("");
}

function monsterAttack() {
  player.health = player.health - monster.attack;
  console.log("Монстр атакує героя!");
  console.log("Здоров'я героя: " + player.health + " HP");
  console.log("");
}

function showStatus() {
  console.log("Гравець: " + player.name);
  console.log("Здоров'я: " + player.health + " HP");
  console.log("");
  console.log("Монстр: " + monster.name);
  console.log("Здоров'я: " + monster.health + " HP");
  console.log("");
}

console.log("Гра «Битва з монстром»");
console.log("Інвентар: " + inventory);
console.log("");
showStatus();

let round = 1;

while (player.health > 0 && monster.health > 0) {
  console.log("=== Раунд " + round + " ===");
  attack();
  if (monster.health > 0) {
    monsterAttack();
  }
  round = round + 1;
}

if (monster.health <= 0) {
  console.log("Перемога!");
  console.log(player.name + " переміг монстра!");
} else {
  console.log("Поразка!");
  console.log("Монстр переміг героя!");
}