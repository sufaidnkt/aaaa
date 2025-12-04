"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.yearToFullDate = yearToFullDate;
exports.yearsSinceRelease = yearsSinceRelease;
exports.isValidPastOrToday = isValidPastOrToday;
function yearToFullDate(year) {
    const y = typeof year === 'string' ? year.trim() : `${year}`;
    return `${y}-01-01`;
}
function yearsSinceRelease(releaseDate) {
    const release = new Date(releaseDate);
    const now = new Date();
    let diff = now.getFullYear() - release.getFullYear();
    const hasNotHadAnniversaryYet = now.getMonth() < release.getMonth() ||
        (now.getMonth() === release.getMonth() &&
            now.getDate() < release.getDate());
    if (hasNotHadAnniversaryYet)
        diff--;
    return diff;
}
function isValidPastOrToday(dateStr) {
    const date = new Date(dateStr);
    if (isNaN(date.getTime()))
        return false;
    const today = new Date();
    return date <= today;
}
