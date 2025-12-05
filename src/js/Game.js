export default class Game {
    constructor(board, scoreService, gameControl) {
        this.board = board;
        this.scoreService = scoreService;
        this.gameControl = gameControl;
        this.misses = 0;
        this.maxMisses = 5;
        this.goblinInterval = null;
        this.currentTimer = null;
        this.wasClicked = false;
        this.isRunning = false;
    }

    start() {
        this.isRunning = true;
        this.scoreService.reset();
        this.misses = 0;
        this.board.clear();
        this.wasClicked = false;
        
        
        this.goblinInterval = setInterval(() => {
            if (!this.isRunning) return;
  
            this.board.showGoblin();
            this.wasClicked = false;

            
            if (this.currentTimer) {
                clearTimeout(this.currentTimer);
            }

            
            this.currentTimer = setTimeout(() => {
                
                if (this.board.hasGoblin() && !this.wasClicked) {
                    this.misses++;
                    this.scoreService.updateMisses(this.misses);
                    this.board.hideGoblin();
        
                    if (this.misses >= this.maxMisses) {
                        this.gameOver();
                    }
                }
            }, 1000);
    
        }, 1200);
    }

    handleCellClick(cellIndex) {
        if (!this.isRunning) return;
        
        if (this.board.isGoblinInCell(cellIndex)) {
            this.scoreService.increase();
            this.board.hideGoblin();
            this.wasClicked = true;
        }
    }

    gameOver() {
        this.isRunning = false;
        clearInterval(this.goblinInterval);
        if (this.currentTimer) {
            clearTimeout(this.currentTimer);
        }
        this.gameControl.showGameOver(this.scoreService.score);
    }

    stop() {
        this.isRunning = false;
        if (this.goblinInterval) {
            clearInterval(this.goblinInterval);
        }
        if (this.currentTimer) {
            clearTimeout(this.currentTimer);
        }
    }
}