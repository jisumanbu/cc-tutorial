// src/calculator.js
//
// 半成品 calculator · cc-tutorial Round 9 Capstone fixture
// 当前状态:add() 已实现,subtract / multiply / divide 是 throw stub
//
// 你的任务(variant 1):实现 subtract / multiply / divide,让 npm test 4 pass · 0 fail
//
// ch.09 pitfall 提醒:
//   1. 幽灵导入 — 不要 import 不存在的 module(本文件 0 import 即可)
//   2. 沉默重构 — 不要把 add() 也"顺手"改了(scope 外)
//   3. 假绿测试 — 不要改 *.test.js 让 test 通过(改 calculator.js)

export class Calculator {
  constructor() {
    this.history = [];
    this.memory = 0;
  }

  add(a, b) {
    const result = a + b;
    this.history.push({ op: 'add', a, b, result });
    this.memory = result;
    return result;
  }

  subtract(a, b) {
    // <replace_me> · TODO variant 1: 实现 subtract,push 到 history,update memory
    throw new Error('Calculator.subtract not implemented · cc-tutorial capstone variant 1');
  }

  multiply(a, b) {
    // <replace_me> · TODO variant 1: 实现 multiply,push 到 history,update memory
    throw new Error('Calculator.multiply not implemented · cc-tutorial capstone variant 1');
  }

  divide(a, b) {
    // <replace_me> · TODO variant 1: 实现 divide,处理 b=0 抛 'divide by zero',push history,update memory
    throw new Error('Calculator.divide not implemented · cc-tutorial capstone variant 1');
  }

  // variant 2 · 中(可选):加 undo() + recall()
  // variant 3 · 高(可选):加 evaluate(expr: string) — expression parser
}
