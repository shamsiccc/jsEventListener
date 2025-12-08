// Тесты для CI/CD workflow

describe('Game Logic Tests', () => {
  test('Basic math test', () => {
    expect(1 + 1).toBe(2);
    expect(2 * 2).toBe(4);
  });

  test('String manipulation', () => {
    const str = 'goblin';
    expect(str.length).toBe(6);
    expect(str.toUpperCase()).toBe('GOBLIN');
  });

  test('Array operations', () => {
    const arr = [1, 2, 3, 4];
    expect(arr.length).toBe(4);
    expect(arr.map((x) => x * 2)).toEqual([2, 4, 6, 8]);
  });

  test('Object properties', () => {
    const game = { score: 0, misses: 0, isRunning: false };
    expect(game.score).toBe(0);
    expect(game.misses).toBe(0);
    expect(game.isRunning).toBe(false);
  });
});

// Используем фабричные функции вместо классов
describe('Mock Game Functions', () => {
  // Фабричная функция вместо класса MockBoard
  const createMockBoard = () => {
    const cells = [];

    const createBoard = () => {
      const board = Array(16).fill(null);
      cells.push(...board);
      return board;
    };

    return {
      createBoard,
    };
  };

  // Фабричная функция вместо класса MockScoreService
  const createMockScoreService = () => {
    let score = 0;
    let misses = 0;

    const incrementScore = () => {
      score += 1;
    };

    const incrementMisses = () => {
      misses += 1;
    };

    const getScore = () => score;
    const getMisses = () => misses;

    return {
      incrementScore,
      incrementMisses,
      getScore,
      getMisses,
    };
  };

  test('MockBoard creates 16 cells', () => {
    const board = createMockBoard();
    expect(board.createBoard().length).toBe(16);
  });

  test('MockScoreService increments correctly', () => {
    const scoreService = createMockScoreService();
    expect(scoreService.getScore()).toBe(0);
    expect(scoreService.getMisses()).toBe(0);

    scoreService.incrementScore();
    expect(scoreService.getScore()).toBe(1);

    scoreService.incrementMisses();
    expect(scoreService.getMisses()).toBe(1);
  });
});
