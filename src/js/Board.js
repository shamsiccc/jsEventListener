export default class Board {
  constructor(size, goblinImagePath) {
    this.size = size;
    this.cells = [];
    this.currentGoblinIndex = -1;
    this.goblinImagePath = goblinImagePath;
    this.previousIndex = -1;
    this.createBoard();
  }

  createBoard() {
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = '';
    this.cells = [];

    for (let i = 0; i < this.size * this.size; i += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.index = i;
      gameBoard.append(cell);
      this.cells.push(cell);
    }
  }

  showGoblin() {
    this.hideGoblin();

    let newIndex;
    if (this.cells.length === 1) {
      newIndex = 0;
    } else {
      const availableIndexes = [];
      for (let i = 0; i < this.cells.length; i += 1) {
        if (i !== this.previousIndex) {
          availableIndexes.push(i);
        }
      }

      const randomIndex = Math.floor(Math.random() * availableIndexes.length);
      newIndex = availableIndexes[randomIndex];
    }

    this.previousIndex = newIndex;
    this.currentGoblinIndex = newIndex;

    const goblinImg = document.createElement('img');
    goblinImg.src = this.goblinImagePath;
    goblinImg.alt = 'Goblin';
    goblinImg.className = 'goblin-img';

    this.cells[newIndex].append(goblinImg);
  }

  hideGoblin() {
    if (this.currentGoblinIndex !== -1) {
      const cell = this.cells[this.currentGoblinIndex];
      const goblinImg = cell.querySelector('.goblin-img');
      if (goblinImg) {
        goblinImg.remove();
      }
      this.currentGoblinIndex = -1;
    }
  }

  hasGoblin() {
    return this.currentGoblinIndex !== -1;
  }

  isGoblinInCell(cellIndex) {
    return this.currentGoblinIndex === cellIndex;
  }

  clear() {
    this.hideGoblin();
    this.currentGoblinIndex = -1;
    this.previousIndex = -1;
  }
}
