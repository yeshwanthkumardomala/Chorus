import { jsonResponse } from "@/utils/responses";
import { globalManager } from "@/managers/GlobalManager";
import type { GetActiveRoomsType } from "@chorus/shared";

export function getActiveRooms(_req: Request) {
  const response: GetActiveRoomsType = globalManager.getActiveUserCount();
  return jsonResponse(response);
}
