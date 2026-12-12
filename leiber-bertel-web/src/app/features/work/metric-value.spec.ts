import { metricValue } from './metric-value';

describe('metricValue', () => {
  it('keeps the arrow attached to the figure before it', () => {
    expect(metricValue('4 min → <5 s')).toBe('4 min → <5 s');
    expect(metricValue('3 → 1 semanas')).toBe('3 → 1 semanas');
  });

  it('leaves values without an arrow unchanged', () => {
    expect(metricValue('−40 %')).toBe('−40 %');
  });
});
