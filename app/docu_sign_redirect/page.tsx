"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Loader from "@/components/ui/loader";

export default function ContractSignedPage() {
  const params = useSearchParams();
  const [signedPdfUrl, setSignedPdfUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const contractId = params.get("contract_id");
    const envelopeId = params.get("envelopeId");

    if (!contractId || !envelopeId) {
      setError("Missing contract_id or envelopeId in URL");
      setLoading(false);
      return;
    }

    if (signedPdfUrl) {
      setLoading(false);
      return;
    }

    const token = localStorage.getItem("token");

    const fetchSignedPdf = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `http://192.168.18.43:8002/legal/docu_sign_redirect/?envelopeId=${envelopeId}&contract_id=${contractId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error(`API Error: ${res.status}`);
        }

        const data = await res.json();

        if (data.status === 200 && data.result?.signed_pdf_url) {
          setSignedPdfUrl(data.result.signed_pdf_url);
        } else {
          setError("Signed PDF not found in API response");
        }
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchSignedPdf();
  }, [params.get("contract_id"), params.get("envelopeId"), signedPdfUrl]);

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900 min-h-screen transition-all duration-300 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-lg text-center">
        {/*  Header */}
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          Document Signed Successfully
        </h1>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center gap-5 py-10">
            {/* Spinner */}
            <div className="relative">
              <div className="h-12 w-12 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
              <div className="absolute inset-0 h-12 w-12 rounded-full border-4 border-purple-600 border-t-transparent animate-spin"></div>
            </div>

            {/* Text */}
            <div className="text-center space-y-1">
              <p className="text-base font-semibold text-gray-800 dark:text-gray-100">
                Preparing your signed document
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                This may take a few seconds…
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-red-500 dark:text-red-400 font-medium">{error}</p>
        )}

        {/* Signed PDF */}
        {!loading && signedPdfUrl && (
          <div className="mt-6 flex flex-col gap-4 items-center">
            <p className="text-gray-700 dark:text-gray-200">
              Your document has been signed successfully. You can download it or
              copy link:
            </p>
            <a
              href={signedPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-purple-500 via-purple-600 to-blue-600 hover:from-purple-600 hover:via-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all"
            >
              Download Signed PDF
            </a>
            <Button
              onClick={() => {
                navigator.clipboard.writeText(signedPdfUrl);
                toast.success("Link copied to clipboard!", {
                  position: "top-right",
                });
              }}
              className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Copy Link
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
