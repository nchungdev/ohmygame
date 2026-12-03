import { AcpDriver, type AcpAgent } from "./acp.js";
import type { DriverContext } from "./driver-context.js";
import type { NativeDriver } from "./native-session.js";

/** Arguments to start Antigravity (`agy`) in Agent Client Protocol stdio mode. */
export const ANTIGRAVITY_ACP_ARGS = ["acp"] as const;

/** Arguments for sealed turns outside conversations (no default user customizations). */
export const ANTIGRAVITY_SEALED_ACP_ARGS = [
  "acp",
  "--include-default-customizations=false",
] as const;

const ANTIGRAVITY_WORKING_MODES = new Set(["default", "accept-edits", "auto"]);

/**
 * Antigravity (`agy acp`) speaks ACP v1 natively and accepts HTTP MCP servers
 * in `session/new` even though `initialize` omits `mcpCapabilities.http`.
 */
export function antigravityAcpAgent(
  context?: Pick<DriverContext, "permissionMode" | "sealed">,
): AcpAgent {
  const mode = context?.permissionMode;
  const workingMode =
    mode && ANTIGRAVITY_WORKING_MODES.has(mode) ? mode : undefined;
  return {
    name: "Antigravity",
    args: context?.sealed ? ANTIGRAVITY_SEALED_ACP_ARGS : ANTIGRAVITY_ACP_ARGS,
    loginCommand: "agy acp --login",
    httpMcp: true,
    ...(workingMode ? { workingMode } : {}),
  };
}

export function createAntigravityDriver(context: DriverContext): NativeDriver {
  return new AcpDriver(context, antigravityAcpAgent(context));
}
