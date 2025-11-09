import Game, { 
    GameSavingData, 
    readGameSaving as loadGame, 
    writeGameSaving as saveGame 
} from './game/game.js';

const game = new Game();
game.start();

// Демонстрация работы с импортированными сущностями
const saving = new GameSavingData('save data');
console.log(saving);

loadGame();
saveGame();