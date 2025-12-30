import axios from "axios";
import { toast } from "sonner";
import { ContractCustomizationPayload } from "@/components/custom/ContractModal";

interface DownloadContractArgs {
  contractId: number | null;
  customization: ContractCustomizationPayload;
  setShowConfirmationModal: (value: boolean) => void;
  setShowModal: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;
  redirectWindow?: Window | null;
}

export const downloadContractHelper = async (
  e: React.MouseEvent,
  {
    contractId,
    customization,
    setShowConfirmationModal,
    setShowModal,
    setIsLoading,
    redirectWindow,
  }: DownloadContractArgs
) => {
  e.preventDefault();
  setIsLoading(true);

  const toastId = toast.loading("Preparing your contract...", {
    position: "top-right",
  });

  const token = localStorage.getItem("token");

  try {
    const formData = new FormData();

    formData.append("contract_id", String(contractId));
    formData.append("company_name", customization.companyName);
    formData.append("company_color", customization.headerColor);
    formData.append("esign", String(customization.eSignature));

    if (customization.logoFile) {
      formData.append("company_logo", customization.logoFile);
    }

    const response = await axios.post(
      "http://192.168.18.43:8002/legal/create_contract_optimized_v2",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    /* ================================
        E-SIGN FLOW
    ================================= */
    if (
      customization.eSignature &&
      response.data?.result?.esign_url &&
      redirectWindow
    ) {
      toast.success("Redirecting to e-signature…", {
        id: toastId,
      });
      console.log("Redirecting to e-sign URL:", response.data.result.esign_url);
      redirectWindow.location.href = response.data.result.esign_url;

      return;
    }

    /* ================================
        NORMAL PDF DOWNLOAD
    ================================= */
    if (response.status === 200 && response.data?.result?.pdf_file) {
      const link = document.createElement("a");
      link.href = response.data.result.pdf_file;
      link.download = response.data.result.pdf_file.split("/").pop()!;
      link.click();

      toast.success("Contract downloaded successfully!", {
        id: toastId,
      });

      setShowConfirmationModal(true);
    } else {
      toast.error("Failed to generate contract", { id: toastId });
    }
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong", { id: toastId });
  } finally {
    setShowModal(false);
    setIsLoading(false);
  }
};
