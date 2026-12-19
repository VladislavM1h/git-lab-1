class Character {
  #health;

  constructor(name, health, attack) {
    this.name = name;
    this.#health = health;
    this.attackPower = attack;
  }

  attack(target) {
    console.log(this.name + " атакує " + target.name + "!");
    target.takeDamage(this.attackPower);
  }

  takeDamage(damage) {
    this.#health = this.#health - damage;
    console.log("Здоров'я " + this.name + ": " + this.#health + " HP");
    console.log("");
  }

  showStatus() {
    console.log(this.name);
    console.log("Здоров'я: " + this.#health + " HP");
    console.log("");
  }

  isAlive() {
    return this.#health > 0;
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ["Меч", "Щит", "Зілля здоров'я"];
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

let player = new Player("Герой");
let monster = new Monster("Гоблін");

console.log("Гра «Битва з монстром»");
console.log("Інвентар: " + player.inventory);
console.log("");
player.showStatus();
monster.showStatus();

let round = 1;
while (player.isAlive() && monster.isAlive()) {
  console.log("=== Раунд " + round + " ===");
  player.attack(monster);
  if (monster.isAlive()) {
    monster.attack(player);
  }
  round = round + 1;
}

if (monster.isAlive()) {
  console.log("Поразка!");
  console.log("Монстр переміг героя!");
} else {
  console.log("Перемога!");
  console.log(player.name + " переміг монстра!");
}