import { formatMoney, parseMoney } from './money';

describe('parseMoney', () => {
  it.each([
    ['1250.50', 125050],
    ['$1,250.5', 125050],
    [' 89 ', 8900],
    // 1.15 * 100 is 114.99999999999999 in JavaScript.
    ['1.15', 115],
  ])('reads %p as %p cents', (text, cents) => {
    expect(parseMoney(text)).toBe(cents);
  });

  it.each(['', 'ten', '-5', '1.234', '1.2.3'])('rejects %p', (text) => {
    expect(parseMoney(text)).toBeNull();
  });
});

it('formats cents as dollars', () => {
  expect(formatMoney(240000)).toBe('$2,400.00');
});
