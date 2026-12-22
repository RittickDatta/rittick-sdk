import type { AuthRealmId, AuthResult } from "./index.js";
import type { AuthDeliveryIntent } from "./persistence.js";

/** Rendered content for one authentication email. */
export interface AuthEmailContent {
  readonly subject: string;
  readonly text: string;
  readonly html?: string;
}

/** Each application-defined template ID is paired with its own data shape. */
export type AuthEmailTemplateRequest<Templates extends Record<keyof Templates, object>> = {
  [Id in Extract<keyof Templates, string>]: {
    readonly templateId: Id;
    readonly data: Readonly<Templates[Id]>;
  };
}[Extract<keyof Templates, string>];

/** Render content, escaping interpolated values for their output context. */
export interface AuthEmailTemplateAdapter<Templates extends Record<keyof Templates, object>> {
  readonly render: (
    request: AuthEmailTemplateRequest<Templates>,
  ) => Promise<AuthResult<AuthEmailContent, "invalid_input" | "unavailable" | "internal_error">>;
}

/** Prepared by an outbox worker after checking that the committed intent is still eligible. */
export interface AuthEmailDeliveryRequest extends Pick<AuthDeliveryIntent, "deduplicationId"> {
  readonly realmId: AuthRealmId;
  /** A single recipient selected by the authentication workflow. */
  readonly to: string;
  readonly content: AuthEmailContent;
}

/** Provider acceptance acknowledges submission only. */
export type AuthEmailDeliveryOutcome =
  "accepted" | "retryable_failure" | "permanent_failure" | "delivery_uncertain";

export interface AuthEmailDeliveryAdapter {
  /**
   * Submit outside database transactions. Use the realm and stable deduplication
   * ID for provider idempotency where supported. Report delivery_uncertain if
   * the provider might have accepted the message without acknowledging it.
   */
  readonly send: (request: AuthEmailDeliveryRequest) => Promise<AuthEmailDeliveryOutcome>;
}
