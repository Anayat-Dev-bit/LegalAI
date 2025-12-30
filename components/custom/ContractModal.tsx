"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { X, FileText, Plus } from "lucide-react";
import { HexColorPicker } from "react-colorful";

export interface ContractCustomizationPayload {
  companyName: string;
  headerColor: string;
  logoFile: File | null;
  eSignature: boolean;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDownload: (e: React.MouseEvent, data: ContractCustomizationPayload) => void;
  onRedirectToSignature: (
    e: React.MouseEvent,
    data: ContractCustomizationPayload
  ) => void;
}

export default function CustomizeContractModal({
  isOpen,
  onClose,
  onDownload,
  onRedirectToSignature,
}: Props) {
  const [companyName, setCompanyName] = useState("");
  const [headerColor, setHeaderColor] = useState("#3b82f6");
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [eSignature, setESignature] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);

  if (!isOpen) return null;

  const payload: ContractCustomizationPayload = {
    companyName,
    headerColor,
    logoFile,
    eSignature,
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="fixed inset-0 bg-gray-100/30 dark:bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center">
        <div className="w-[420px] rounded-2xl p-6 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-xl">
          <h2 className="text-lg font-semibold text-center mb-2">
            Customize Your Document
          </h2>
          <p className="text-xs text-center text-gray-500 dark:text-gray-400 mb-5">
            Adjust branding and preferences before downloading
          </p>

          <div className="h-px bg-gray-200 dark:bg-gray-700 mb-5" />

          {/* Company Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Company Name
            </label>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Type here..."
              className="w-full px-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Logo Upload */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Logo</label>

            <div
              onClick={() => {
                if (!logoFile) {
                  document.getElementById("logo-upload")?.click();
                }
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm bg-gray-100 dark:bg-slate-800 border border-dashed border-gray-400 dark:border-gray-600 cursor-pointer hover:bg-gray-200 dark:hover:bg-slate-700 transition"
            >
              <span className="truncate">
                {logoFile ? logoFile.name : "Choose File"}
              </span>

              {logoFile && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLogoFile(null);
                    setLogoPreview(null);
                  }}
                  className="text-gray-500 hover:text-red-500"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <input
              id="logo-upload"
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </div>

          {/* Header Color */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Header Color
            </label>

            <div className="relative flex gap-3 items-center">
              {["#9ca3af", "#3b82f6", "#8b5cf6"].map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    setHeaderColor(color);
                    setCustomColor(null);
                  }}
                  className={`w-7 h-7 rounded-full ${
                    headerColor === color
                      ? "ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-slate-900"
                      : ""
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}

              {customColor && (
                <div
                  className="w-7 h-7 rounded-full ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-slate-900"
                  style={{ backgroundColor: customColor }}
                />
              )}

              <button
                onClick={() => setShowColorPicker((p) => !p)}
                className="w-7 h-7 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center"
              >
                <Plus size={12} />
              </button>

              {showColorPicker && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowColorPicker(false)}
                  />

                  <div
                    className="absolute left-full top-0 ml-4 z-50 rounded-xl p-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-700 shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <HexColorPicker
                      color={headerColor}
                      onChange={(color) => {
                        setHeaderColor(color);
                        setCustomColor(color);
                      }}
                    />
                    <div className="mt-3 text-xs text-center font-mono bg-gray-100 dark:bg-slate-800 rounded-md py-1">
                      {headerColor}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* E-Signature */}

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              E-Signature
            </label>
            <div className="flex gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={eSignature}
                  onChange={(e) => {
                    setESignature(true);
                  }}
                  className="accent-purple-600"
                />
                Yes
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={!eSignature}
                  onChange={() => setESignature(false)}
                  className="accent-purple-600"
                />
                No
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t">
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm border"
            >
              <X size={16} />
              Cancel
            </button>

            <button
              onClick={(e) => {
                onClose();
                eSignature
                  ? onRedirectToSignature(e, payload)
                  : onDownload(e, payload);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600"
            >
              <FileText size={16} />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
