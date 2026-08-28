import {
  buildScheduledAt,
  getRailsAddressId,
} from '../../utils/booking';

describe('TC-BOOK-01: buildScheduledAt', () => {
  it('builds an ISO string from an ISO date and 12-hour time', () => {
    const result = buildScheduledAt(
      '2026-09-10',
      '2:30 PM',
    );

    expect(result).toBe('2026-09-10T14:30:00Z');
  });

  it('handles 12-hour midnight edge case (12:00 AM -> 00:00)', () => {
    const result = buildScheduledAt(
      '2026-09-10',
      '12:00 AM',
    );

    expect(result).toBe('2026-09-10T00:00:00Z');
  });

  it('handles 12-hour noon edge case (12:00 PM stays 12:00)', () => {
    const result = buildScheduledAt(
      '2026-09-10',
      '12:00 PM',
    );

    expect(result).toBe('2026-09-10T12:00:00Z');
  });

  it('builds an ISO string from an ISO date and 24-hour time', () => {
    const result = buildScheduledAt(
      '2026-09-10',
      '14:30',
    );

    expect(result).toBe('2026-09-10T14:30:00Z');
  });

  it('extracts the date part from a full ISO datetime string', () => {
    const result = buildScheduledAt(
      '2026-09-10T00:00:00.000Z',
      '9:00 AM',
    );

    expect(result).toBe('2026-09-10T09:00:00Z');
  });

  it('returns null when the date is missing', () => {
    expect(
      buildScheduledAt('', '2:30 PM'),
    ).toBeNull();
  });

  it('returns null when the time is missing', () => {
    expect(
      buildScheduledAt('2026-09-10', ''),
    ).toBeNull();
  });

  it('returns null for an unparseable date', () => {
    expect(
      buildScheduledAt(
        'not-a-date',
        '2:30 PM',
      ),
    ).toBeNull();
  });
});

describe('TC-BOOK-02: getRailsAddressId', () => {
  it('prefers railsId when present', () => {
    const result = getRailsAddressId({
      id: 'home',
      railsId: 5,
    });

    expect(result).toBe(5);
  });

  it('falls back to addressId when railsId is absent', () => {
    const result = getRailsAddressId({
      addressId: 7,
    });

    expect(result).toBe(7);
  });

  it('falls back to a numeric id when nothing else is present', () => {
    const result = getRailsAddressId({
      id: 3,
    });

    expect(result).toBe(3);
  });

  it('returns null for a UI-only string id like "home"', () => {
    const result = getRailsAddressId({
      id: 'home',
    });

    expect(result).toBeNull();
  });

  it('returns null for a zero or negative id', () => {
    expect(
      getRailsAddressId({ id: 0 }),
    ).toBeNull();

    expect(
      getRailsAddressId({ id: -1 }),
    ).toBeNull();
  });

  it('returns null when the address is null or undefined', () => {
    expect(getRailsAddressId(null)).toBeNull();
    expect(getRailsAddressId(undefined)).toBeNull();
  });
});
