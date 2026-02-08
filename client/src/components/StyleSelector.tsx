import {
  ChevronDown,
  CpuIcon,
  ImageIcon,
  PenToolIcon,
  SparkleIcon,
  SquareIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { thumbnailStyles } from "../assets/assets";

interface StyleSelectorProps {
  value: string;
  onChange: (value: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const StyleSelector = ({
  value,
  onChange,
  isOpen,
  setIsOpen,
}: StyleSelectorProps) => {
  const styleDescriptionMap: Record<string, string> = {
    "Bold & Graphic": "Vibrant colors, strong contrasts, and eye-catching graphics.",
    Minimalist: "Clean design with ample white space, focus on essential elements.",
    Photorealistic: "High-quality images with realistic lighting.",
    Illustrated: "Hand-drawn or digitally created illustrations.",
    "Tech/Futuristic": "Modern, sleek, tech-inspired visuals.",
  };

  const styleIcons: Record<string, ReactNode> = {
    "Bold & Graphic": <SparkleIcon className="w-4 h-4 text-zinc-400" />,
    Minimalist: <SquareIcon className="w-4 h-4 text-zinc-400" />,
    Photorealistic: <ImageIcon className="w-4 h-4 text-zinc-400" />,
    Illustrated: <PenToolIcon className="w-4 h-4 text-zinc-400" />,
    "Tech/Futuristic": <CpuIcon className="w-4 h-4 text-zinc-400" />,
  };

  return (
    <div className="relative space-y-3">
      <label className="block text-sm font-medium text-zinc-200">
        Thumbnail Style
      </label>

      {/* Selected value */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-start justify-between rounded-md border px-4 py-3 text-left bg-white/8 border-white/10 text-zinc-200 hover:bg-white/12"
      >
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 flex items-center justify-center shrink-0">
            {styleIcons[value]}
          </div>

          <div>
            <p className="font-medium">{value}</p>
            <p className="text-xs text-zinc-400">
              {styleDescriptionMap[value]}
            </p>
          </div>
        </div>

        <ChevronDown
          className={`w-5 h-5 text-zinc-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-white/12 bg-black/30 backdrop-blur-xl shadow-lg">
          {thumbnailStyles.map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => {
                onChange(style);
                setIsOpen(false);
              }}
              className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-white/12"
            >
              <div className="w-6 h-6 flex items-center justify-center shrink-0">
                {styleIcons[style]}
              </div>

              <div>
                <p className="font-medium text-zinc-200">{style}</p>
                <p className="text-xs text-zinc-400">
                  {styleDescriptionMap[style]}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default StyleSelector;
