import { CanvasMode } from "~/types";
import IconButton from "./IconButton";

export default function EraserButton({ isActive, onClick }: { isActive: boolean; onClick: () => void }) {
  return (
    <IconButton
      isActive={isActive}
      onClick={onClick}
    >
      {/* Simple eraser SVG icon */}
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="12" width="12" height="4" rx="1" fill="#888" />
        <rect x="7" y="4" width="6" height="8" rx="2" fill="#ccc" />
      </svg>
    </IconButton>
  );
}
