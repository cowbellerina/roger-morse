import { describe, it, expect } from 'vitest'
import { getSpacingMultiplier } from './audio'

describe('Timing calculations', () => {
  describe('Dit duration', () => {
    it('calculates dit duration correctly at 20 WPM', () => {
      const wpm = 20;
      const ditDuration = 1200 / wpm;
      expect(ditDuration).toBe(60);
    });

    it('calculates dit duration correctly at 60 WPM', () => {
      const wpm = 60;
      const ditDuration = 1200 / wpm;
      expect(ditDuration).toBe(20);
    });

    it('calculates dit duration correctly at 100 WPM', () => {
      const wpm = 100;
      const ditDuration = 1200 / wpm;
      expect(ditDuration).toBe(12);
    });
  });

  describe('Dah duration', () => {
    it('is 3 times dit duration', () => {
      const wpm = 20;
      const ditDuration = 1200 / wpm;
      const dahDuration = ditDuration * 3;
      expect(dahDuration).toBe(180);
    });
  });

  describe('Spacing multipliers', () => {
    it('returns 1.0 for Tight', () => {
      expect(getSpacingMultiplier('Tight')).toBe(1.0);
    });

    it('returns 1.5 for Normal', () => {
      expect(getSpacingMultiplier('Normal')).toBe(1.5);
    });

    it('returns 2.5 for Relaxed', () => {
      expect(getSpacingMultiplier('Relaxed')).toBe(2.5);
    });

    it('returns 4.0 for Very Relaxed', () => {
      expect(getSpacingMultiplier('Very Relaxed')).toBe(4.0);
    });
  });

  describe('Character gap calculation', () => {
    it('calculates character gap correctly with Tight spacing at 20 WPM', () => {
      const wpm = 20;
      const ditDuration = 1200 / wpm;
      const multiplier = getSpacingMultiplier('Tight');
      const charGap = ditDuration * 3 * multiplier;
      expect(charGap).toBe(180);
    });

    it('calculates character gap correctly with Normal spacing at 20 WPM', () => {
      const wpm = 20;
      const ditDuration = 1200 / wpm;
      const multiplier = getSpacingMultiplier('Normal');
      const charGap = ditDuration * 3 * multiplier;
      expect(charGap).toBe(270);
    });
  });

  describe('Group gap calculation', () => {
    it('calculates group gap correctly with Tight spacing at 20 WPM', () => {
      const wpm = 20;
      const ditDuration = 1200 / wpm;
      const multiplier = getSpacingMultiplier('Tight');
      const groupGap = ditDuration * 7 * multiplier;
      expect(groupGap).toBe(420);
    });

    it('calculates group gap correctly with Normal spacing at 20 WPM', () => {
      const wpm = 20;
      const ditDuration = 1200 / wpm;
      const multiplier = getSpacingMultiplier('Normal');
      const groupGap = ditDuration * 7 * multiplier;
      expect(groupGap).toBe(630);
    });
  });
});
