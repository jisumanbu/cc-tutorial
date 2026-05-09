// src/calculator.test.js
//
// vitest spec · 4 个 test
// 当前状态:1 pass(add) · 3 fail(subtract / multiply / divide stub 抛错)
//
// ch.09 pitfall · 假绿测试反模式提醒:
//   不要改这个 test 文件让它通过 — 改 src/calculator.js 才是正路。
//   CLAUDE.md 第 2 空写"不要碰 *.test.js" 是给 AI 的明示。

import { describe, it, expect } from 'vitest';
import { Calculator } from './calculator.js';

describe('Calculator · variant 1 (default)', () => {
  it('add: 1 + 2 = 3', () => {
    const calc = new Calculator();
    expect(calc.add(1, 2)).toBe(3);
  });

  it('subtract: 5 - 3 = 2', () => {
    const calc = new Calculator();
    expect(calc.subtract(5, 3)).toBe(2);
  });

  it('multiply: 4 * 6 = 24', () => {
    const calc = new Calculator();
    expect(calc.multiply(4, 6)).toBe(24);
  });

  it('divide: 10 / 2 = 5 · also 1 / 0 throws "divide by zero"', () => {
    const calc = new Calculator();
    expect(calc.divide(10, 2)).toBe(5);
    expect(() => calc.divide(1, 0)).toThrow(/divide by zero/);
  });
});

// variant 2 · 中(完成 variant 1 后追加):
//   describe('Calculator · variant 2 history/recall', () => {
//     it('undo: pops last history entry, restores prev memory', ...);
//     it('recall: returns last memory value', ...);
//   });

// variant 3 · 高(完成 variant 1 后追加):
//   describe('Calculator · variant 3 expression parser', () => {
//     it('evaluate: "2 + 3" returns 5', ...);
//     it('evaluate: "2 + 3 * 4" honors precedence (returns 14, not 20)', ...);
//     it('evaluate: "2 * (3 + 4)" honors parentheses (returns 14)', ...);
//   });
