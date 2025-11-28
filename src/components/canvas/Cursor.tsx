import { memo } from "react";
import { useOther } from "@liveblocks/react/suspense";
import { connectionIdToColor } from "../../utils";

function Cursor({ connectionId }: { connectionId: number }) {
  const cursor = useOther(connectionId, (user) => user.presence.cursor);
  if (!cursor) {
    return null;
  }

  const { x, y } = cursor;
  // Move the path so its tip is at (0,0)
  // The original tip is at (0.5, 1.19841), so offset by (-0.5, -1.19841)
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} width={16} height={18}>
      <path
        transform={`translate(${x - 0.5}, ${y - 1.19841})`}
        d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z"
        fill={connectionIdToColor(connectionId)}
      />
    </svg>
  );
}

export default memo(Cursor);
