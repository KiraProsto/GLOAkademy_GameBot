'use strict';

function game() {
  const secretNum = Math.floor(Math.random() * 100) + 1;
  console.log(secretNum);
  function ask() {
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

    if (input > secretNum) {
      alert('Загаданное число меньше');
      return ask();
    } else if (input < secretNum) {
      alert('Загаданное число больше');
      return ask();
    } else {
      alert('Поздравляю, Вы угадали!!!');
      const again = confirm('еще раз играем?');

      if (again === true) {
        game();
      } else {
        return;
      }

      return;
    }
  }

  ask();
}

game();
