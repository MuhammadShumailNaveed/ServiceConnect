/**
 * ======================================================
 * BOOKING PAYLOAD HELPERS
 * ======================================================
 *
 * Pure functions extracted from BookingSummary/index.tsx
 * so they can be unit tested without rendering the screen
 * or mocking navigation/Redux.
 */

/**
 * Builds an ISO 8601 `scheduled_at` string from a date
 * string (either "YYYY-MM-DD" or any Date-parseable
 * string) and a time string (either 12-hour "2:30 PM"
 * or 24-hour "14:30" format).
 *
 * Returns null if either input cannot be parsed, so the
 * caller can block submission instead of sending Rails
 * an invalid `scheduled_at`.
 */
export const buildScheduledAt = (
  date: string,
  time: string,
): string | null => {
  if (!date || !time) {
    return null;
  }

  let datePart = date.trim();

  const isoDateMatch = datePart.match(
    /^(\d{4}-\d{2}-\d{2})/,
  );

  if (isoDateMatch) {
    datePart = isoDateMatch[1];
  } else {
    const parsedDate = new Date(datePart);

    if (Number.isNaN(parsedDate.getTime())) {
      return null;
    }

    const year = parsedDate.getFullYear();

    const month = String(
      parsedDate.getMonth() + 1,
    ).padStart(2, '0');

    const day = String(
      parsedDate.getDate(),
    ).padStart(2, '0');

    datePart = `${year}-${month}-${day}`;
  }

  const normalizedTime = time.trim().toUpperCase();

  const twelveHourMatch = normalizedTime.match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)$/,
  );

  if (twelveHourMatch) {
    let hour = Number(twelveHourMatch[1]);
    const minute = twelveHourMatch[2];
    const period = twelveHourMatch[3];

    if (period === 'PM' && hour !== 12) {
      hour += 12;
    }

    if (period === 'AM' && hour === 12) {
      hour = 0;
    }

    const hourString = String(hour).padStart(2, '0');

    return `${datePart}T${hourString}:${minute}:00Z`;
  }

  const twentyFourHourMatch = normalizedTime.match(
    /^(\d{1,2}):(\d{2})$/,
  );

  if (twentyFourHourMatch) {
    const hour = String(
      Number(twentyFourHourMatch[1]),
    ).padStart(2, '0');

    const minute = twentyFourHourMatch[2];

    return `${datePart}T${hour}:${minute}:00Z`;
  }

  const fallback = new Date(`${datePart} ${time}`);

  if (Number.isNaN(fallback.getTime())) {
    return null;
  }

  return fallback.toISOString();
};

/**
 * Resolves the real numeric Rails `address_id` from an
 * address object that may carry the ID under several
 * possible property names (`railsId`, `railsAddressId`,
 * `addressId`, or `id`).
 *
 * Returns null if none of them is a valid positive
 * number, so the caller never submits a booking with a
 * UI-only address identifier (e.g. "home").
 */
export const getRailsAddressId = (
  address: any,
): number | null => {
  if (!address) {
    return null;
  }

  const possibleIds = [
    address.railsId,
    address.railsAddressId,
    address.addressId,
    address.id,
  ];

  for (const value of possibleIds) {
    if (
      value === null ||
      value === undefined ||
      value === ''
    ) {
      continue;
    }

    const numericId = Number(value);

    if (Number.isFinite(numericId) && numericId > 0) {
      return numericId;
    }
  }

  return null;
};