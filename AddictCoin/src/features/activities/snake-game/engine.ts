export type Dir = 'up' | 'down' | 'left' | 'right';
export type Pt = { x: number; y: number };
export type GameState = { snake: Pt[]; food: Pt; dir: Dir; score: number; over: boolean };

export const GRID = 15;
export const POINTS_PER_FOOD = 10;

const VEC: Record<Dir, Pt> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
export const OPPOSITE: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left' };

const same = (a: Pt, b: Pt) => a.x === b.x && a.y === b.y;

export function randomFood(snake: Pt[]): Pt {
  while (true) {
    const p = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    if (!snake.some((s) => same(s, p))) return p;
  }
}

export function newGame(): GameState {
  const mid = Math.floor(GRID / 2);
  const snake = [{ x: mid, y: mid }, { x: mid - 1, y: mid }, { x: mid - 2, y: mid }];
  return { snake, food: randomFood(snake), dir: 'right', score: 0, over: false };
}

export function step(state: GameState, dir: Dir): GameState {
  if (state.over) return state;
  const head = state.snake[0];
  const next = { x: head.x + VEC[dir].x, y: head.y + VEC[dir].y };

  const hitWall = next.x < 0 || next.y < 0 || next.x >= GRID || next.y >= GRID;
  const ate = same(next, state.food);
  // Poonchh agle step mein hat jati hai, isliye khane par hi use bhi body maano
  const body = ate ? state.snake : state.snake.slice(0, -1);
  const hitSelf = body.some((s) => same(s, next));

  if (hitWall || hitSelf) return { ...state, dir, over: true };

  const snake = [next, ...(ate ? state.snake : state.snake.slice(0, -1))];
  return {
    snake,
    dir,
    over: false,
    score: state.score + (ate ? POINTS_PER_FOOD : 0),
    food: ate ? randomFood(snake) : state.food,
  };
}

// Score badhne par game tez hota jaata hai (ms per step)
export const speedFor = (score: number) => Math.max(70, 170 - Math.floor(score / 10) * 5);