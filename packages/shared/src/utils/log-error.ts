export function logError(error: unknown) {
  if (error instanceof Error) {
    console.error(error.stack ?? error.message);

    return;
  }

  console.error("Non-Error value thrown:", error);
}
