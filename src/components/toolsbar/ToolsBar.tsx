import { CanvasMode, CanvasState, LayerType } from "~/types";
import { useMyPresence } from "@liveblocks/react";
import { hexToRgb } from "~/utils";
import NumberInput from "../sidebars/NumberInput";
import ColorPicker from "../sidebars/ColorPicker";
import Dropdown from "../sidebars/Dropdown";
import SelectionButton from "./SelectionButton";
import ShapesSelectionButton from "./ShapesSelectionButton";
import ZoomInButton from "./ZoomInButton";
import ZoomOutButton from "./ZoomOutButton";
import PencilButton from "./PencilButton";
import TextButton from "./TextButton";
import UndoButton from "./UndoButton";
import RedoButton from "./RedoButton";
import EraserButton from "./EraserButton";

export default function ToolsBar({
  canvasState,
  setCanvasState,
  zoomIn,
  zoomOut,
  canZoomIn,
  canZoomOut,
  canUndo,
  canRedo,
  undo,
  redo,
}: {
  canvasState: CanvasState;
  setCanvasState: (newState: CanvasState) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  canZoomIn: boolean;
  canZoomOut: boolean;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
}) {
  function PencilSettings() {
    const tuple: any = useMyPresence();
    const [presence, setMyPresence] = tuple;
    const penSize = (presence as any).penSize ?? 16;
    const penColorHex = presence && (presence as any).penColor ? `#${(presence as any).penColor.r.toString(16).padStart(2,"0")}${(presence as any).penColor.g.toString(16).padStart(2,"0")}${(presence as any).penColor.b.toString(16).padStart(2,"0")}` : "#a8a29e";

    return (
      <div className="flex items-center gap-2 rounded bg-white p-2 shadow">
        <NumberInput
          value={penSize}
          onChange={(v) => setMyPresence({ penSize: v })}
          min={1}
          max={80}
          icon={<p>W</p>}
          classNames="w-20"
        />
        <div className="w-28">
          <ColorPicker
            value={penColorHex}
            onChange={(hex) => setMyPresence({ penColor: hexToRgb(hex) })}
          />
        </div>
      </div>
    );
  }

  function EraserSettings() {
    const tuple: any = useMyPresence();
    const [presence, setMyPresence] = tuple;
    const eraserSize = (presence as any).eraserSize ?? 20;
    return (
      <div className="flex items-center gap-2 rounded bg-white p-2 shadow">
        <NumberInput
          value={eraserSize}
          onChange={(v) => setMyPresence({ eraserSize: v })}
          min={2}
          max={200}
          icon={<p>E</p>}
          classNames="w-20"
        />
      </div>
    );
  }
  return (
    <div className="fixed bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center rounded-lg bg-white p-1 shadow-[0_0_3px_rgba(0,0,0,0.18)]">
      <div className="flex items-center justify-center gap-3">
        <SelectionButton
          isActive={
            canvasState.mode === CanvasMode.None ||
            canvasState.mode === CanvasMode.Translating ||
            canvasState.mode === CanvasMode.SelectionNet ||
            canvasState.mode === CanvasMode.Pressing ||
            canvasState.mode === CanvasMode.Resizing ||
            canvasState.mode === CanvasMode.Dragging
          }
          canvasMode={canvasState.mode}
          onClick={(canvasMode) =>
            setCanvasState(
              canvasMode === CanvasMode.Dragging
                ? { mode: canvasMode, origin: null }
                : { mode: canvasMode },
            )
          }
        />
        <ShapesSelectionButton
          isActive={
            canvasState.mode === CanvasMode.Inserting &&
            [LayerType.Rectangle, LayerType.Ellipse].includes(
              canvasState.layerType,
            )
          }
          canvasState={canvasState}
          onClick={(layerType) =>
            setCanvasState({ mode: CanvasMode.Inserting, layerType: layerType as any })
          }
        />
        <PencilButton
          isActive={canvasState.mode === CanvasMode.Pencil}
          onClick={() => setCanvasState({ mode: CanvasMode.Pencil })}
        />
        {/* Pencil settings shown when pencil is active */}
        {canvasState.mode === CanvasMode.Pencil && (
          <div className="flex items-center gap-2">
            <PencilSettings />
          </div>
        )}
        <TextButton
          isActive={
            canvasState.mode === CanvasMode.Inserting &&
            canvasState.layerType === LayerType.Text
          }
          onClick={() =>
            setCanvasState({
              mode: CanvasMode.Inserting,
              layerType: LayerType.Text,
            })
          }
        />
        <EraserButton
          isActive={canvasState.mode === CanvasMode.Eraser}
          onClick={() => setCanvasState({ mode: CanvasMode.Eraser })}
        />
        {canvasState.mode === CanvasMode.Eraser && (
          <div className="flex items-center gap-2">
            <EraserSettings />
          </div>
        )}
        <div className="w-[1px] self-stretch bg-black/10" />
        <div className="flex items-center justify-center">
          <UndoButton onClick={undo} disabled={!canUndo} />
          <RedoButton onClick={redo} disabled={!canRedo} />
        </div>
        <div className="w-[1px] self-stretch bg-black/10" />
        <div className="flex items-center justify-center">
          <ZoomInButton onClick={zoomIn} disabled={!canZoomIn} />
          <ZoomOutButton onClick={zoomOut} disabled={!canZoomOut} />
        </div>
      </div>
    </div>
  );
}
