"use client";

import React, { useState, useEffect, useCallback } from "react";
import HeroSection from "./home/HeroSection";
import CraftShowcase from "./home/CraftShowcase";
import FeaturedWorkCards from "./home/FeaturedWorkCards";
import SkillsSection from "./home/SkillsSection";
import ClosingCTA from "./home/ClosingCTA";
import {
  ChatApiError,
  Message,
  sendChatMessage,
  processStreamResponse,
} from "~/lib/chat";

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(
    null,
  );
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [openJobFitTrigger, setOpenJobFitTrigger] = useState(0);

  const handleOpenJobFit = useCallback(() => {
    setOpenJobFitTrigger((n) => n + 1);
  }, []);

  const handleCheckRoleFitFromBottom = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpenJobFitTrigger((n) => n + 1);
  }, []);

  const sendMessageWithHistory = useCallback(
    async (messageToSend: string, history: Message[]) => {
      const nextMessages: Message[] = [
        ...history,
        { role: "user", content: messageToSend },
        { role: "assistant", content: "", cards: [] },
      ];

      setError(null);
      setLastFailedMessage(null);
      setMessages(nextMessages);
      setMessage("");
      setLoading(true);

      try {
        const response = await sendChatMessage(messageToSend, history);
        await processStreamResponse(response, setMessages);
      } catch (err) {
        console.error("Chat request failed:", err);
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (
            last &&
            last.role === "assistant" &&
            last.content === "" &&
            (!last.cards || last.cards.length === 0)
          ) {
            return prev.slice(0, -1);
          }
          return prev;
        });
        setLastFailedMessage(messageToSend);
        setError(
          err instanceof ChatApiError &&
            (err.status === 400 || err.status === 429)
            ? err.message
            : "Could not reach the assistant right now. Try again, or email blendi.maliqi93@gmail.com directly.",
        );
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const handleSendMessage = useCallback(
    async (customMessage?: string) => {
      const messageToSend = (customMessage ?? message).trim();
      if (!messageToSend || loading) return;
      await sendMessageWithHistory(messageToSend, messages);
    },
    [loading, message, messages, sendMessageWithHistory],
  );

  const handleRetry = useCallback(() => {
    if (!lastFailedMessage || loading) return;
    const promptToRetry = lastFailedMessage;
    const last = messages[messages.length - 1];
    const cleanHistory =
      last && last.role === "user" && last.content === promptToRetry
        ? messages.slice(0, -1)
        : messages;
    void sendMessageWithHistory(promptToRetry, cleanHistory);
  }, [lastFailedMessage, loading, messages, sendMessageWithHistory]);

  const clearError = useCallback(() => {
    setError(null);
    setLastFailedMessage(null);
  }, []);

  useEffect(() => {
    function handleSuggestionClick(event: CustomEvent<{ suggestion: string }>) {
      void handleSendMessage(event.detail.suggestion);
    }

    document.addEventListener(
      "suggestionClick",
      handleSuggestionClick as EventListener,
    );

    return () => {
      document.removeEventListener(
        "suggestionClick",
        handleSuggestionClick as EventListener,
      );
    };
  }, [handleSendMessage]);

  return (
    <div className="flex w-full flex-col gap-24 md:gap-32">
      <HeroSection
        messages={messages}
        setMessages={setMessages}
        loading={loading}
        message={message}
        setMessage={setMessage}
        error={error}
        onRetry={handleRetry}
        onClearError={clearError}
        handleSendMessage={handleSendMessage}
        openJobFitTrigger={openJobFitTrigger}
        onOpenJobFit={handleOpenJobFit}
        showMobileChat={showMobileChat}
        setShowMobileChat={setShowMobileChat}
      />

      <CraftShowcase />

      <FeaturedWorkCards />

      <SkillsSection />

      <ClosingCTA onCheckRoleFit={handleCheckRoleFitFromBottom} />
    </div>
  );
}
