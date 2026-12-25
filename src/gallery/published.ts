// What runs is what is shown: each example is its own source, with the path an app would import.
export const published = (source: string): string => source.replaceAll('"../../../', '"@ordreth/hollow/').trim();
