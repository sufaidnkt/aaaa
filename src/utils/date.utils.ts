export function yearToFullDate(year: string | number): string {
    const y = typeof year === 'string' ? year.trim() : `${year}`;
    return `${y}-01-01`;
}

export function yearsSinceRelease(releaseDate: string): number {
    const release = new Date(releaseDate);
    const now = new Date();

    let diff = now.getFullYear() - release.getFullYear();
    const hasNotHadAnniversaryYet =
        now.getMonth() < release.getMonth() ||
        (now.getMonth() === release.getMonth() &&
            now.getDate() < release.getDate());

    if (hasNotHadAnniversaryYet) diff--;
    return diff;
}

export function isValidPastOrToday(dateStr: string): boolean {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return false;
    const today = new Date();
    return date <= today;
}
