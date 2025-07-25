import { View, Text } from "react-native";
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useState,
} from "react";
import {
  documentVerificationStatusT,
  documentVerificationTypesT,
} from "@/types";

export type DocumentVerificationContextT = {
  showFaceVerifyModal: boolean;
  showDocumentVerifyModal: boolean;
  toggleFaceVerifyModal: VoidFunction;
  toggleDocumentVerifyModal: VoidFunction;
  documentVerificationStates: {
    type: documentVerificationTypesT | "Selfie";
    status?: documentVerificationStatusT;
  }[];
};

const DocumentVerificationContext =
  createContext<DocumentVerificationContextT | null>(null);

export const useDocumentVerificationContext = () => {
  const context = useContext(DocumentVerificationContext);
  if (!context) {
    throw new Error(
      "Component must be wrapped with document verification context"
    );
  }
  return context;
};

const DocumentVerificationProvider = ({ children }: PropsWithChildren) => {
  const [showFaceVerifyModal, setShowFaceVerifyModal] = useState(false);
  const [showDocumentVerifyModal, setShowDocumentVerifyModal] = useState(false);
  const [documentVerificationStates, setDocumentVerificationStates] = useState<
    DocumentVerificationContextT["documentVerificationStates"]
  >([
    {
      type: "Selfie",
      status: "pending",
    },
  ]);

  function toggleFaceVerifyModal() {
    setShowFaceVerifyModal(!showFaceVerifyModal);
  }
  function toggleDocumentVerifyModal() {
    setShowDocumentVerifyModal(!showDocumentVerifyModal);
  }

  return (
    <DocumentVerificationContext.Provider
      value={{
        showDocumentVerifyModal,
        showFaceVerifyModal,
        documentVerificationStates,
        toggleDocumentVerifyModal,
        toggleFaceVerifyModal,
      }}
    >
      {children}
    </DocumentVerificationContext.Provider>
  );
};

export default DocumentVerificationProvider;
