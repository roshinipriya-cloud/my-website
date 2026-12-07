import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { portfolioData as defaultData } from "../data/portfolioData";
import { STORAGE_KEY } from "../config/editConfig";

const PortfolioContext = createContext(null);

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadSavedData() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(defaultData);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.personal) {
      return deepClone(defaultData);
    }
    return {
      ...deepClone(defaultData),
      ...parsed,
      personal: {
        ...deepClone(defaultData.personal),
        ...(parsed.personal || {})
      },
      contact: {
        ...deepClone(defaultData.contact),
        ...(parsed.contact || {})
      }
    };
  } catch {
    return deepClone(defaultData);
  }
}

export function PortfolioProvider({ children }) {
  const [savedData, setSavedData] = useState(loadSavedData);
  const [draftData, setDraftData] = useState(() => deepClone(loadSavedData()));
  const [isEditUnlocked, setIsEditUnlocked] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLivePreview, setIsLivePreview] = useState(true);
  const [hasCustomStorage, setHasCustomStorage] = useState(() => {
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isEditModalOpen) {
      setDraftData(deepClone(savedData));
    }
  }, [isEditModalOpen, savedData]);

  const openEditModal = useCallback(() => {
    setDraftData(deepClone(savedData));
    setIsEditModalOpen(true);
  }, [savedData]);

  const closeEditModal = useCallback(() => {
    setIsEditModalOpen(false);
  }, []);

  const unlockEditMode = useCallback(() => {
    setIsEditUnlocked(true);
  }, []);

  const lockEditMode = useCallback(() => {
    setIsEditUnlocked(false);
    setIsEditModalOpen(false);
  }, []);

  const saveDraft = useCallback(() => {
    const committed = deepClone(draftData);
    setSavedData(committed);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(committed));
      setHasCustomStorage(true);
    } catch {
      // Ignore storage quota errors gracefully
    }
    setIsEditModalOpen(false);
  }, [draftData]);

  const cancelDraft = useCallback(() => {
    setDraftData(deepClone(savedData));
    setIsEditModalOpen(false);
  }, [savedData]);

  const resetToDefault = useCallback(() => {
    const freshDefault = deepClone(defaultData);
    setSavedData(freshDefault);
    setDraftData(deepClone(freshDefault));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setHasCustomStorage(false);
    } catch {
      // Ignore storage access errors gracefully
    }
  }, []);

  // When Edit Studio is open and Live Preview is active, render draftData seamlessly
  const activeData = isEditModalOpen && isLivePreview ? draftData : savedData;

  return (
    <PortfolioContext.Provider
      value={{
        data: activeData,
        savedData,
        draftData,
        setDraftData,
        isEditUnlocked,
        isEditModalOpen,
        isLivePreview,
        hasCustomStorage,
        setIsLivePreview,
        openEditModal,
        closeEditModal,
        unlockEditMode,
        lockEditMode,
        saveDraft,
        cancelDraft,
        resetToDefault
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return ctx;
}
