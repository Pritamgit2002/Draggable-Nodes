"use client";

import React from "react";
import { type ChangeEvent } from "react";
import { BackgroundVariant } from "@xyflow/react";
import { FaTimes } from "react-icons/fa";

interface FlowDialogProps {
  isOpen: boolean;
  onClose: () => void;
  backgroundVariant: BackgroundVariant | undefined;
  onBackgroundVariantChange: (variant: BackgroundVariant | undefined) => void;
  showMiniMap: boolean;
  onShowMiniMapChange: (show: boolean) => void;
}

export default function FlowDialog({
  isOpen,
  onClose,
  backgroundVariant,
  onBackgroundVariantChange,
  showMiniMap,
  onShowMiniMapChange,
}: FlowDialogProps) {
  if (!isOpen) return null;

  const handleVariantChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    switch (value) {
      case "dots":
        onBackgroundVariantChange(BackgroundVariant.Dots);
        break;
      case "lines":
        onBackgroundVariantChange(BackgroundVariant.Lines);
        break;
      case "cross":
        onBackgroundVariantChange(BackgroundVariant.Cross);
        break;
      case "none":
        onBackgroundVariantChange(undefined);
        break;
      default:
        onBackgroundVariantChange(BackgroundVariant.Dots);
    }
  };

  const getCurrentValue = () => {
    if (!backgroundVariant) return "none";
    switch (backgroundVariant) {
      case BackgroundVariant.Dots:
        return "dots";
      case BackgroundVariant.Lines:
        return "lines";
      case BackgroundVariant.Cross:
        return "cross";
      default:
        return "dots";
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full mx-4 transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Flow Diagram Settings
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            aria-label="Close dialog"
          >
            <FaTimes className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-gray-600 dark:text-gray-400">
            Customize your flow diagram appearance and behavior.
          </p>

          {/* Background Variant Selector */}
          <div className="space-y-2">
            <label
              htmlFor="background-variant"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
            >
              Background Pattern
            </label>
            <select
              id="background-variant"
              value={getCurrentValue()}
              onChange={handleVariantChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-4 py-3 text-sm font-medium shadow-sm hover:border-blue-500 dark:hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
            >
              <option value="dots">Dots</option>
              <option value="lines">Lines</option>
              <option value="cross">Cross</option>
              <option value="none">None</option>
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Choose the background pattern for your flow diagram
            </p>
          </div>

          {/* MiniMap Toggle */}
          <div className="space-y-2">
            <label
              htmlFor="show-minimap"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
            >
              Display Options
            </label>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
              <input
                id="show-minimap"
                type="checkbox"
                checked={showMiniMap}
                onChange={(e) => onShowMiniMapChange(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 cursor-pointer"
              />
              <label
                htmlFor="show-minimap"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
              >
                Show Mini Map
              </label>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Toggle the mini map visibility in the bottom-right corner
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="rounded-lg bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 transition-all duration-300 cursor-pointer font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
