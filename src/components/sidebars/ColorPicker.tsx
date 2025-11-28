import { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";

const ColorPicker = ({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const latestPropRef = useRef(value);

  useEffect(() => {
    setInputValue(value);
    latestPropRef.current = value;
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsPickerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [pickerRef]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleCommit = () => {
    if (/^#[0-9a-f]{6}$/i.test(inputValue)) {
      if (inputValue !== latestPropRef.current) {
        onChange(inputValue);
      }
    } else {
      setInputValue(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommit();
      (e.currentTarget as HTMLInputElement).blur();
    }
  };

  const handleColorChange = (color: string) => {
    setInputValue(color);
    // Only propagate change to parent if it actually differs from the
    // latest prop value to avoid re-entrant update loops.
    if (color !== latestPropRef.current) {
      onChange(color);
    }
  };

  const PALETTE = [
    "#000000",
    "#ffffff",
    // "#f87171",
    // "#fb923c",
    // "#facc15",
    // "#34d399",
    // "#60a5fa",
    // "#7c3aed",
    // "#f472b6",
    // "#a8a29e",
    // "#334155",
    // "#10b981",
  ];

  const handleSwatchClick = (hex: string) => {
    setInputValue(hex);
    if (hex !== latestPropRef.current) {
      onChange(hex);
    }
  };

  return (
    <div ref={pickerRef} className={`relative h-fit ${className ?? "w-28"}`}>
      <div className="mb-2 flex flex-wrap gap-2">
        {PALETTE.map((hex) => (
          <button
            key={hex}
            type="button"
            onClick={() => handleSwatchClick(hex)}
            aria-label={`Select ${hex}`}
            className={`h-5 w-5 rounded-sm border-2 p-[1px] focus:outline-none ${
              inputValue?.toLowerCase() === hex.toLowerCase()
                ? "border-black"
                : "border-transparent"
            }`}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleCommit}
        onFocus={() => setIsPickerOpen(true)}
        onClick={() => setIsPickerOpen(true)}
        onKeyDown={handleKeyDown}
        className={`h-fit w-full rounded-lg border border-[#f5f5f5] bg-[#f5f5f5] px-2 py-1 pl-6 text-xs hover:border-[#e8e8e8]`}
      />
      <div
        style={{ backgroundColor: inputValue }}
        onClick={() => setIsPickerOpen(!isPickerOpen)}
        className="absolute left-1.5 top-[50%] h-3.5 w-3.5 -translate-y-1/2 cursor-pointer rounded"
      />
      {isPickerOpen && (
        <div className="absolute right-0 z-10 mt-2 -translate-x-[125px]">
          <HexColorPicker color={inputValue} onChange={handleColorChange} />
        </div>
      )}
    </div>
  );
};

export default ColorPicker; 
