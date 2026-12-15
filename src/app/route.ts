import type { NextRequest } from "next/server";
import { frontDoor } from "@/lib/i18n/front-door";

export const dynamic = "force-dynamic";

/**
 * `/`. The proxy answers it first (see `lib/i18n/front-door.ts`); this handler
 * gives the same answer should a request ever reach it.
 */
export function GET(request: NextRequest) {
  return frontDoor(request);
}
