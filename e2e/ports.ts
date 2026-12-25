// HOLLOW_PORT moves both servers, so that two copies of the project can run their browser tests at once.
// declared here: the project has no types of Node, and needs no others
declare const process: { env: Record<string, string | undefined> };
export const galleryPort = Number(process.env.HOLLOW_PORT ?? 4173);
export const consumerPort = galleryPort + 1;
