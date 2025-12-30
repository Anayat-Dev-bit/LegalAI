"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, ArrowUpIcon, Download, Link } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
import Loader from "@/components/ui/loader";
import { useSidebar } from "@/app/(auth)/dashboard/context/SidebarContext";
import ReferencesSidebar from "./ReferenceSidebar";
import CustomizeContractModal from "./ContractModal";
import { downloadContractHelper } from "@/app/(auth)/dashboard/helpers/contractDownload";
import { ContractCustomizationPayload } from "./ContractModal";
import { ReferenceItem } from "./ReferenceSidebar";

interface Question {
  id: number;
  question: string;
  answer: string | null;
}

interface ContractHistory {
  id: number;

  input_query: string | null;
  questions: Question[];
}

interface Message {
  id: string;
  text: string;
  type: "question" | "answer";
  user?: boolean;
  questionId?: number;
}

export default function ContractsDetailPage() {
  const [contractHistory, setContractHistory] =
    useState<ContractHistory | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState("");
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [isContractReady, setIsContractReady] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [isloading, setisLoading] = useState(false);
  const [contractToSend, setContractToSend] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const { isOpen } = useSidebar();
  const [showReferences, setShowReferences] = useState(false);
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const contractIdParam = searchParams.get("id");
  const contractId = contractIdParam ? Number(contractIdParam) : null;
  const router = useRouter();
  const [cachedReferences, setCachedReferences] = useState<
    Record<number, ReferenceItem[]>
  >({});

  useEffect(() => {
    console.log("✅ contractId updated:", contractId);
  }, [contractId]);

  // Fetch contract history
  useEffect(() => {
    const fetchContractHistory = async () => {
      if (!contractId) {
        console.warn("⚠️ No contractId provided!");
        return;
      }

      console.log("🔍 Fetching contract history for contractId:", contractId);

      try {
        setLoading(true);

        const token = localStorage.getItem("token");
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/legal/get_contract_history/${contractId}`;
        console.log("🌐 GET API URL:", apiUrl);

        const response = await axios.get(apiUrl, {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("✅ GET Response:", response.data);

        if (response.data.status === 200) {
          const data = response.data.result;
          console.log("📦 Contract history data received:", data);

          setContractHistory(data);

          const mappedMessages: Message[] = [];
          data.questions.forEach((q: Question) => {
            console.log("➡️ Processing question:", q);

            if (q.question) {
              mappedMessages.push({
                id: `q-${q.id}`,
                text: q.question,
                type: "question",
                questionId: q.id,
              });
            }
            if (q.answer) {
              mappedMessages.push({
                id: `a-${q.id}`,
                text: q.answer,
                type: "answer",
                user: true,
                questionId: q.id,
              });
            }
          });

          console.log("💬 Mapped messages:", mappedMessages);
          setMessages(mappedMessages);
        } else {
          console.error(
            "❌ Failed to fetch contract history:",
            response.data.message
          );
        }
      } catch (error) {
        console.error("💥 Error fetching contract history:", error);
      } finally {
        setLoading(false);
        console.log("🕓 Finished fetchContractHistory");
      }
    };

    fetchContractHistory();
  }, [contractId]);
  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleDownloadContract = (
    e: React.MouseEvent,
    customization: ContractCustomizationPayload
  ) => {
    downloadContractHelper(e, {
      contractId,
      customization,
      setShowConfirmationModal,
      setShowModal,
      setIsLoading: setisLoading,
    });
  };

  const onRedirectToSignature = async (
    e: React.MouseEvent,
    payload: ContractCustomizationPayload
  ) => {
    e.preventDefault();
    const redirectWindow = window.open("", "_blank");

    if (!redirectWindow) {
      toast.error("Popup blocked. Please allow popups.");
      return;
    }

    await downloadContractHelper(e, {
      contractId,
      customization: payload,
      setShowConfirmationModal,
      setShowModal: setShowCustomizeModal,
      setIsLoading: setisLoading,
      redirectWindow,
    });
  };

  const handleEditMessage = (id: string, text: string) => {
    setEditingMessageId(id);
    setEditText(text);
  };

  const handleSaveEdit = async () => {
    if (!editingMessageId) {
      console.warn("⚠️ No editingMessageId found!");
      return;
    }

    try {
      console.log("🟡 Starting save edit for messageId:", editingMessageId);
      setSavingEdit(true);

      const token = localStorage.getItem("token");
      const messageToEdit = messages.find((msg) => msg.id === editingMessageId);

      console.log("✏️ messageToEdit found:", messageToEdit);

      if (!messageToEdit || !messageToEdit.questionId) {
        console.error("❌ Message or questionId not found", messageToEdit);
        return;
      }

      const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/legal/edit_contract_answer/${messageToEdit.questionId}`;
      console.log("🌐 PUT API URL:", apiUrl);
      console.log("📤 Sending answer:", editText);

      const response = await axios.put(
        apiUrl,
        { answer: editText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("✅ PUT Response:", response.data);

      if (response.data.status === 200) {
        console.log(
          "🎉 Answer updated successfully for questionId:",
          messageToEdit.questionId
        );

        // Update messages state
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === editingMessageId ? { ...msg, text: editText } : msg
          )
        );

        // Sync contract history
        if (contractHistory) {
          const updatedContractHistory = {
            ...contractHistory,
            questions: contractHistory.questions.map((q) =>
              q.id === messageToEdit.questionId ? { ...q, answer: editText } : q
            ),
          };
          console.log("🧩 Updated Contract History:", updatedContractHistory);
          setContractHistory(updatedContractHistory);
        }

        setEditingMessageId(null);
        setEditText("");
      } else {
        console.error("❌ Failed to update answer:", response.data.message);
        alert("Failed to update answer. Please try again.");
      }
    } catch (error) {
      console.error("💥 Error updating answer:", error);
      alert("Error updating answer. Please try again.");
    } finally {
      setSavingEdit(false);
      console.log("🕓 Finished handleSaveEdit");
    }
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditText("");
  };

  const submitFollowUp = async () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: `user-${Date.now()}`,
      text: input,
      type: "answer",
      user: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    setTimeout(() => {
      const responseMessage: Message = {
        id: `bot-${Date.now()}`,
        text: "Thank you for your response. I've updated the contract details accordingly.",
        type: "question",
      };
      setMessages((prev) => [...prev, responseMessage]);
    }, 1000);
  };

  if (loading) {
    return (
      <div
        className={`flex-1 flex flex-col items-center justify-center transition-all duration-300 bg-gray-50 dark:bg-gray-900 ${
          isOpen ? "ml-64" : "ml-14"
        }`}
        style={{ height: "100vh" }}
      >
        {/* Rounded spinner */}
        <div className="flex items-center justify-center mb-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>

        {/* Optional: Loading text */}
        <p className="text-gray-800 dark:text-gray-200 text-lg">
          Loading contract details...
        </p>
      </div>
    );
  }

  if (!contractHistory) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Contract not found</p>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col h-screen transition-all duration-300 
    ${isOpen ? "ml-64" : "ml-14"}`}
    >
      {/* 🔹 FIXED HEADER */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold ml-6 dark:text-white">
            {contractHistory.input_query || `Contract #${contractHistory.id}`}
          </h1>
          <div className="flex gap-3">
            {/* Download Contract Button */}
            <Button
              className="flex items-center gap-2 text-white bg-gradient-to-r from-purple-500 via-purple-600 to-blue-600"
              onClick={() => setShowCustomizeModal(true)}
            >
              <Download size={16} />
              Download
            </Button>

            <Button
              className="flex items-center gap-2 text-white bg-gradient-to-r from-purple-500 via-purple-600 to-blue-600 hover:from-purple-600 hover:via-purple-700 hover:to-blue-700 shadow-lg rounded-lg transition-all"
              onClick={(e) => {
                e.preventDefault();
                setShowReferences(true); // Open the sidebar
              }}
            >
              <Link size={16} />
              References
            </Button>
            {/* 🔹 References Sidebar */}
            <ReferencesSidebar
              isOpen={showReferences}
              onClose={() => setShowReferences(false)}
              contractId={contractId}
              cachedReferences={cachedReferences}
              setCachedReferences={setCachedReferences}
            />
          </div>
        </div>
      </div>

      {/* Chat messages container */}

      <div
        className="flex-1 overflow-y-auto p-4 transition-all duration-300 bg-gray-50 dark:bg-gray-900"
        style={{ height: "calc(100vh - 190px)" }}
      >
        <div
          className={`space-y-6 transition-all duration-300 ${
            isOpen ? "max-w-3xl mx-auto" : "max-w-4xl mx-auto"
          }`}
        >
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              No questions and answers found for this contract.
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`relative group ${
                  msg.type === "answer" && msg.user
                    ? "flex flex-col items-end"
                    : "flex flex-col items-start"
                }`}
              >
                {/* ================= QUESTION ================= */}
                {msg.type === "question" ? (
                  <div className="flex items-start gap-4">
                    <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center mt-1 border border-purple-200">
                      <Image
                        src="/images/legal-icon.png"
                        width={18}
                        height={18}
                        alt="LegalAI"
                      />
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border shadow-sm">
                      <div className="prose text-gray-800 dark:text-gray-200">
                        {msg.text.split("\n").map((p, i) => (
                          <p key={i}>{p || <br />}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ================= USER ANSWER ================= */
                  <div className="flex flex-col items-end w-full">
                    {/* Message + Avatar Row */}
                    <div className="flex items-end gap-3 justify-end w-full">
                      {/* Message Bubble */}
                      <div className="relative bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[70%] border shadow-sm">
                        {editingMessageId === msg.id ? (
                          <div className="space-y-2">
                            <Textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="w-full min-h-[80px]"
                              autoFocus
                              disabled={savingEdit}
                            />
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                onClick={handleSaveEdit}
                                disabled={savingEdit}
                              >
                                {savingEdit ? "Saving..." : "Save"}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleCancelEdit}
                                disabled={savingEdit}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-gray-800 dark:text-white">
                            {msg.text}
                          </p>
                        )}
                      </div>

                      {/* User Avatar */}
                      <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full w-8 h-8 flex items-center justify-center">
                        <Image
                          src="/images/user-avatar.svg"
                          width={16}
                          height={16}
                          alt="User"
                        />
                      </div>
                    </div>

                    {/* 🔥 EDIT ICON — MESSAGE KE NEECHE */}
                    {msg.user &&
                      !msg.text.includes("Download the contract below") && (
                        <div className="mt-1 pr-11 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 rounded-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
                            onClick={() => handleEditMessage(msg.id, msg.text)}
                          >
                            <Pencil size={14} />
                          </Button>
                        </div>
                      )}
                  </div>
                )}
              </div>
            ))
          )}

          {/* ================= LOADING ================= */}
          {loading && (
            <div className="flex items-start gap-4">
              <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center border">
                <Image
                  src="/images/legal-icon.png"
                  width={18}
                  height={18}
                  alt="AI"
                />
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 border shadow-sm">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-150" />
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className=" bg-white dark:bg-gray-900 py-5 px-8 sticky bottom-0 z-20">
        <div className="max-w-3xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submitFollowUp();
              }
            }}
            placeholder="Answer Follow-up Questions"
            className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
            rows={1}
            style={{
              minHeight: "80px",
              maxHeight: "250px",
            }}
            disabled={isContractReady}
          />
          <Button
            onClick={submitFollowUp}
            disabled={!input.trim() || isContractReady}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full ${
              input.trim() && !isContractReady
                ? "bg-purple-600 hover:bg-purple-700 text-white"
                : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
            } transition-colors flex items-center justify-center`}
            style={{
              width: "32px",
              height: "32px",
            }}
          >
            <ArrowUpIcon size={16} />
          </Button>
        </div>
      </div>

      <CustomizeContractModal
        isOpen={showCustomizeModal}
        onClose={() => setShowCustomizeModal(false)}
        onDownload={handleDownloadContract}
        onRedirectToSignature={onRedirectToSignature}
      />
      {showConfirmationModal && (
        <Modal
          isOpen={showConfirmationModal}
          onClose={() => setShowConfirmationModal(false)}
        >
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
            <div className="bg-white dark:bg-gray-800 px-10 py-8 rounded-2xl shadow-2xl w-full max-w-lg">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-8 text-center">
                Do you wish to share this contract with another party?
              </h2>
              <div className="flex justify-center gap-6">
                <button
                  onClick={() => {
                    setContractToSend(true);
                    setShowConfirmationModal(false);
                  }}
                  className="px-8 py-3 rounded-lg bg-blue-600 text-white dark:bg-blue-500 dark:text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg font-medium"
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowConfirmationModal(false)}
                  className="px-8 py-3 rounded-lg bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg font-medium"
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* 
      {showConfirmationModal && (
        <Modal
          isOpen={showConfirmationModal}
          onClose={() => setShowConfirmationModal(false)}
        >
          <div className="p-6 flex flex-col items-center">
            <h2 className="text-xl text-black font-bold mb-6 text-center">
              Do you wish to share this contract with another party?
            </h2>
            <div className="flex gap-6 justify-center">
              <Button
                onClick={() => {
                  setContractToSend(true);
                  setShowConfirmationModal(false);
                }}
                className="text-white px-8 py-3 text-lg rounded-lg"
              >
                Yes
              </Button>
              <Button
                onClick={() => setShowConfirmationModal(false)}
                className="bg-gray-300 text-black px-8 py-3 text-lg rounded-lg"
              >
                No
              </Button>
            </div>
          </div>
        </Modal>
      )} */}

      {/* {contractToSend && (
        <Modal isOpen={contractToSend} onClose={() => setContractToSend(false)}>
          <div className="p-6 flex flex-col items-center">
            <h2 className="text-xl  text-black font-bold mb-6 text-center">
              Please enter the recipient's email address
            </h2>
            <Textarea
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full border p-2 rounded-lg mb-4"
            />
            <div className="flex gap-6 mt-2 justify-center">
              <Button
                onClick={async (e) => {
                  e.preventDefault();
                  setisLoading(true);
                  if (!userEmail) {
                    toast.error("Please enter an email address.");
                    setisLoading(false);
                    return;
                  }
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(userEmail)) {
                    toast.error("Please enter a valid email address.");
                    setisLoading(false);
                    return;
                  }
                  const token = localStorage.getItem("token");
                  try {
                    const response = await axios.post(
                      // "http://192.168.18.43:8001/legal/create_contract",

                      "wss://backend.legalai.one/legal/create_contract",
                      { contract_id: contractId, email: userEmail },
                      {
                        headers: {
                          Authorization: `Bearer ${token}`,
                          "Content-Type": "application/json",
                        },
                      }
                    );
                    console.log(response);
                    if (response.data.status === 200) {
                      toast.success("Contract sent successfully!");
                      setContractToSend(false);
                    } else {
                      toast.error("Failed to send contract.");
                    }
                  } catch (error) {
                    console.error("Error sending contract:", error);
                    toast.error("Failed to send the contract.");
                  } finally {
                    setisLoading(false);
                  }
                }}
                className="text-white px-6 py-3 text-lg rounded-lg"
              >
                {isloading ? (
                  <Loader size="small" className="text-white fill-white" />
                ) : (
                  "Submit"
                )}
              </Button>
              <Button
                onClick={() => setContractToSend(false)}
                className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )} */}
      {contractToSend && (
        <Modal isOpen={contractToSend} onClose={() => setContractToSend(false)}>
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
            {/* Modal container: bigger size */}
            <div className="bg-white dark:bg-gray-900 px-12 py-10 rounded-3xl shadow-2xl w-full max-w-xl">
              {/* Heading: smaller text */}
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 text-center">
                Enter the recipient's email address
              </h2>

              {/* Input */}
              <Textarea
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
              />

              {/* Buttons */}
              <div className="flex gap-6 mt-4 justify-center">
                <Button
                  onClick={async (e) => {
                    e.preventDefault();
                    setisLoading(true);
                    if (!userEmail) {
                      toast.error("Please enter an email address.");
                      setisLoading(false);
                      return;
                    }
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(userEmail)) {
                      toast.error("Please enter a valid email address.");
                      setisLoading(false);
                      return;
                    }
                    const token = localStorage.getItem("token");
                    try {
                      const response = await axios.post(
                        "wss://backend.legalai.one/legal/create_contract",
                        { contract_id: contractId, email: userEmail },
                        {
                          headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                          },
                        }
                      );
                      if (response.data.status === 200) {
                        toast.success("Contract sent successfully!");
                        setContractToSend(false);
                      } else {
                        toast.error("Failed to send contract.");
                      }
                    } catch (error) {
                      console.error("Error sending contract:", error);
                      toast.error("Failed to send the contract.");
                    } finally {
                      setisLoading(false);
                    }
                  }}
                  className="px-8 py-3 rounded-lg bg-blue-600 text-white dark:bg-blue-500 dark:text-white hover:bg-blue-700 dark:hover:bg-blue-600 shadow-md hover:shadow-lg transition-colors font-medium flex items-center justify-center"
                >
                  {isloading ? (
                    <Loader size="small" className="text-white fill-white" />
                  ) : (
                    "Submit"
                  )}
                </Button>

                <Button
                  onClick={() => setContractToSend(false)}
                  className="px-8 py-3 rounded-lg bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 shadow-md hover:shadow-lg transition-colors font-medium"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
