const {
  PROJECT_PUBLIC_ORIGIN,
  PROJECT_RSVP_FROM_EMAIL,
  PROJECT_RSVP_FROM_NAME,
  PROJECT_RSVP_REPLY_TO_EMAIL,
} = require("../config/env");
const {
  parseTrustProxySetting,
} = require("../config/trustProxy");

const PRODUCTION_SMOKE_ACK =
  "RUN_READ_ONLY_PRODUCTION_SMOKE";

function assertProductionRuntimeEnvironment(
  environment,
) {
  if (
    !environment ||
    environment.NODE_ENV !==
      "production"
  ) {
    throw new Error(
      "Production runtime verification requires production environment configuration.",
    );
  }

  if (
    environment.ALLOWED_ORIGIN !==
      PROJECT_PUBLIC_ORIGIN
  ) {
    throw new Error(
      "Production runtime origin configuration is invalid.",
    );
  }

  if (
    environment.EMAIL_PROVIDER !==
      "resend" ||
    environment.RSVP_FROM_NAME !==
      PROJECT_RSVP_FROM_NAME ||
    environment.RSVP_FROM_EMAIL !==
      PROJECT_RSVP_FROM_EMAIL ||
    environment.RSVP_REPLY_TO_EMAIL !==
      PROJECT_RSVP_REPLY_TO_EMAIL
  ) {
    throw new Error(
      "Production runtime email identity is invalid.",
    );
  }

  if (
    environment.RSVP_SMS_ENABLED !==
      false
  ) {
    throw new Error(
      "Production runtime requires SMS to remain disabled.",
    );
  }

  if (
    environment
      .RSVP_WRITER_INSTANCE_COUNT !==
      1
  ) {
    throw new Error(
      "Production runtime requires exactly one mutation-capable writer instance.",
    );
  }

  parseTrustProxySetting(
    environment.TRUST_PROXY,
  );

  return true;
}

function validateProductionSmokeInvocation({
  environment,
  inviteCode,
  acknowledgement,
} = {}) {
  assertProductionRuntimeEnvironment(
    environment,
  );

  if (
    typeof inviteCode !== "string" ||
    inviteCode.trim() === ""
  ) {
    throw new Error(
      "Production runtime smoke test requires an explicit invitation code.",
    );
  }

  if (
    acknowledgement !==
      PRODUCTION_SMOKE_ACK
  ) {
    throw new Error(
      "Production runtime smoke test requires explicit operator acknowledgement.",
    );
  }

  return Object.freeze({
    inviteCode:
      inviteCode.trim(),
  });
}

module.exports = {
  PRODUCTION_SMOKE_ACK,
  assertProductionRuntimeEnvironment,
  validateProductionSmokeInvocation,
};