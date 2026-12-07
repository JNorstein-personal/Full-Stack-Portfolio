require("dotenv").config();

const {
  loadEnvironment,
} = require("./config/env");
const {
  createApp,
} = require("./app");
const {
  createConfiguredEmailTransport,
} = require("./services/resendEmailTransport");
const {
  assertProductionRuntimeEnvironment,
} = require("./services/productionRuntime");

async function main() {
  const environment =
    loadEnvironment();

  if (
    environment.NODE_ENV ===
      "production"
  ) {
    assertProductionRuntimeEnvironment(
      environment,
    );
  }

  try {
    const emailTransport =
      createConfiguredEmailTransport({
        environment,
      });

    const app = createApp({
      environment,
      emailTransport,
    });

    const server = app.listen(
      environment.PORT,
      environment.HOST,
      () => {
        console.log(
          `Wedding website API listening on ${environment.HOST}:${environment.PORT}`,
        );
      },
    );

    let shuttingDown = false;

    async function shutdown() {
      if (shuttingDown) {
        return;
      }

      shuttingDown = true;

      await new Promise(
        (resolve) => {
          server.close(
            () => resolve(),
          );
        },
      );
    }

    process.once(
      "SIGINT",
      () => {
        shutdown()
          .finally(() =>
            process.exit(0),
          );
      },
    );

    process.once(
      "SIGTERM",
      () => {
        shutdown()
          .finally(() =>
            process.exit(0),
          );
      },
    );
  } catch (error) {
    throw error;
  }
}

main().catch(() => {
  console.error(
    "Wedding website API startup: FAIL",
  );
  process.exitCode = 1;
});