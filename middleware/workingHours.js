const path = require('node:path');

/**
 * Returns true when the supplied date falls within the working schedule
 * in Tunisia: Monday-Friday, from 09:00 (inclusive) to 17:00 (exclusive).
 */
function isWithinWorkingHours(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Tunis',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const weekday = values.weekday;
  const hour = Number(values.hour);
  const minute = Number(values.minute);
  const currentTimeInMinutes = hour * 60 + minute;

  const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
  const isWithinTimeRange = currentTimeInMinutes >= 9 * 60 && currentTimeInMinutes < 17 * 60;

  return isWeekday && isWithinTimeRange;
}

function workingHoursMiddleware(req, res, next) {
  if (isWithinWorkingHours()) {
    return next();
  }

  return res
    .status(403)
    .sendFile(path.join(__dirname, '..', 'views', 'closed.html'));
}

module.exports = {
  isWithinWorkingHours,
  workingHoursMiddleware,
};
