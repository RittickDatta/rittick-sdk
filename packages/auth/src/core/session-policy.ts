import type { AuthConfig, SessionMetadata } from "./index.js";
import { calculateTokenExpiry, isTokenExpired } from "./tokens.js";

export type SessionDeadlines = Pick<SessionMetadata, "idleExpiresAt" | "absoluteExpiresAt">;

export type SessionTiming = Pick<
  SessionMetadata,
  "createdAt" | "lastSeenAt" | "revokedAt" | "idleExpiresAt" | "absoluteExpiresAt"
>;

/** Calculate initial deadlines from parsed policy and an explicit Unix millisecond clock. */
export function calculateSessionDeadlines(
  config: AuthConfig,
  now: number,
  rememberMe: boolean = false,
): SessionDeadlines {
  const lifetime = rememberMe ? config.rememberMeTimeoutMs : config.absoluteTimeoutMs;
  if (lifetime === null) {
    throw new RangeError("Remember-me is disabled");
  }
  const absoluteExpiresAt = calculateTokenExpiry(now, lifetime);
  return {
    absoluteExpiresAt,
    idleExpiresAt: calculateIdleDeadline(now, config.idleTimeoutMs, absoluteExpiresAt),
  };
}

/** Check time and revocation only. Callers still enforce current identity and authorization. */
export function isSessionTimeValid(session: SessionTiming, now: number): boolean {
  return (
    session.revokedAt === null &&
    Number.isSafeInteger(session.createdAt) &&
    session.createdAt >= 0 &&
    Number.isSafeInteger(session.lastSeenAt) &&
    session.lastSeenAt >= session.createdAt &&
    now >= session.lastSeenAt &&
    !isTokenExpired(session.idleExpiresAt, now) &&
    !isTokenExpired(session.absoluteExpiresAt, now)
  );
}

/**
 * Calculate a later idle deadline for an eligible snapshot, or null when no
 * update is due. The backend must throttle writes and recheck state atomically.
 */
export function calculateSessionRenewal(
  session: SessionTiming,
  config: Pick<AuthConfig, "idleTimeoutMs">,
  now: number,
): number | null {
  if (!isSessionTimeValid(session, now) || now === session.lastSeenAt) {
    return null;
  }
  const idleExpiresAt = calculateIdleDeadline(now, config.idleTimeoutMs, session.absoluteExpiresAt);
  return idleExpiresAt > session.idleExpiresAt ? idleExpiresAt : null;
}

function calculateIdleDeadline(now: number, idleTimeoutMs: number, absoluteExpiresAt: number) {
  if (!Number.isSafeInteger(idleTimeoutMs) || idleTimeoutMs <= 0) {
    throw new RangeError("Invalid session idle timeout");
  }
  return now + Math.min(idleTimeoutMs, absoluteExpiresAt - now);
}
