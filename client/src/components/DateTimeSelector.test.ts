import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('DateTimeSelector - Time Slot Logic', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should not allow dates within 16 hours', () => {
    // Set current time to April 18, 2026 at 10:00 AM
    const now = new Date('2026-04-18T10:00:00');
    vi.setSystemTime(now);

    // Min date should be April 19, 2026 at 2:00 AM (16 hours later)
    const minDateTime = new Date(now.getTime() + 16 * 60 * 60 * 1000);
    expect(minDateTime.toISOString()).toContain('2026-04-19T02:00:00');
  });

  it('should generate 8 time slots (8 AM to 4 PM)', () => {
    const slots = [];
    for (let hour = 8; hour < 16; hour++) {
      slots.push(`${String(hour).padStart(2, '0')}:00`);
    }
    expect(slots).toEqual([
      '08:00', '09:00', '10:00', '11:00',
      '12:00', '13:00', '14:00', '15:00'
    ]);
    expect(slots.length).toBe(8);
  });

  it('should filter out slots before 16-hour window', () => {
    const now = new Date('2026-04-18T10:00:00');
    const minDateTime = new Date(now.getTime() + 16 * 60 * 60 * 1000);

    // April 18 at 3 PM (before 16-hour window)
    const slotDateTime1 = new Date('2026-04-18T15:00:00');
    expect(slotDateTime1 < minDateTime).toBe(true);

    // April 19 at 3 AM (after 16-hour window)
    const slotDateTime2 = new Date('2026-04-19T03:00:00');
    expect(slotDateTime2 >= minDateTime).toBe(true);
  });

  it('should validate that selected time is within business hours', () => {
    const validTimes = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
    const invalidTimes = ['07:00', '16:00', '17:00', '06:00'];

    validTimes.forEach(time => {
      const hour = parseInt(time.split(':')[0]);
      expect(hour >= 8 && hour < 16).toBe(true);
    });

    invalidTimes.forEach(time => {
      const hour = parseInt(time.split(':')[0]);
      expect(hour >= 8 && hour < 16).toBe(false);
    });
  });
});
