'use strict';

function game() {
  const secretNum = Math.floor(Math.random() * 100) + 1;
  console.log(secretNum);

  let attempts = 10;

  function ask() {
    if (attempts === 0) {
      alert('Попытки закончились');
      again();
      return;
    }

    let input = prompt('Угадай число от 1 до 100');

    if (input === null) {
      alert('Игра окончена');
      return;
    }

    input = input.trim();
    if (input === '' || isNaN(input)) {
      alert('Введи число!');
      return ask();
    }

    const guess = Number(input);

    if (guess > secretNum) {
      attempts--;
      alert('Загаданное число меньше, осталось попыток ' + attemps);
      return ask();
    } else if (guess < secretNum) {
      attempts--;
      alert('Загаданное число больше, осталось попыток ' + attemps);
      return ask();
    } else {
      alert('Поздравляю, Вы угадали!!!');
      again();
      return;
    }
  }

  ask();
}

function again() {
  const again = confirm('еще раз играем?');

  if (again === true) {
    game();
  } else {
    return;
  }
}

game();
