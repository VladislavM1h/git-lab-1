// 1. Об'єкт гравця
const player = {
  name: "Герой",
  health: 100,
  attack: 20
};

// 2. Об'єкт монстра
const monster = {
  name: "Гоблін",
  health: 80,
  attack: 15
};

// 3. Масив з інвентарем
const inventory = ["Меч", "Щит", "Зілля здоров'я"];

// 4. Функція для атаки монстра
function attack() {
  monster.health -= player.attack;
  if (monster.health < 0) monster.health = 0; // щоб не було мінусів
  console.log(`${player.name} атакує монстра!`);
  console.log(`Здоров'я монстра: ${monster.health} HP\n`);
}

// 5. Функція для атаки гравця
function monsterAttack() {
  player.health -= monster.attack;
  if (player.health < 0) player.health = 0;
  console.log(`Монстр атакує героя!`);
  console.log(`Здоров'я героя: ${player.health} HP\n`);
}

// 6. Функція для показу статусу
function showStatus() {
  console.log(`Гравець: ${player.name}`);
  console.log(`Здоров'я: ${player.health} HP\n`);
  console.log(`Монстр: ${monster.name}`);
  console.log(`Здоров'я: ${monster.health} HP\n`);
}

// --- Початок гри ---
console.log("Гра «Битва з монстром»\n");
showStatus();

let round = 1;

// 7. Цикл битви (поки обидва живі)
while (player.health > 0 && monster.health > 0) {
  console.log(`=== Раунд ${round} ===`);
  
  attack(); // б'є гравець
  
  // Перевіряємо, чи живий монстр. Якщо мертвий — він не б'є у відповідь
  if (monster.health > 0) {
    monsterAttack();
  }
  
  round++;
}

// 8. Визначення переможця
console.log("=====================");
if (monster.health === 0) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`Монстр переміг героя!`);
}