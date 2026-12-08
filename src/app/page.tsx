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

  const handleSendMessage = useCallback(
    async (customMessage?: string) => {
      const messageToSend = (customMessage ?? message).trim();
      if (!messageToSend || loading) return;

      const nextMessages: Message[] = [
        ...messages,
        { role: "user", content: messageToSend },
      ];

      setError(null);
      setLastFailedMessage(null);
      setMessages(nextMessages);
      setMessage("");
      setLoading(true);

      try {
        const response = await sendChatMessage(messageToSend, messages);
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
    [loading, message, messages],
  );

  const handleRetry = useCallback(() => {
    if (!lastFailedMessage || loading) return;
    const promptToRetry = lastFailedMessage;
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.role === "user" && last.content === promptToRetry) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    void handleSendMessage(promptToRetry);
  }, [handleSendMessage, lastFailedMessage, loading]);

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
        showMobileChat={showMobileChat}
        setShowMobileChat={setShowMobileChat}
      />

      <CraftShowcase />

      <FeaturedWorkCards />

      <SkillsSection />

      <ClosingCTA />
    </div>
  );
}
