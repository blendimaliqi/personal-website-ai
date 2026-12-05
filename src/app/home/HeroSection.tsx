"use client";

import React from "react";
import { useChatInterface } from "~/hooks/useChatInterface";
import type { Message } from "~/lib/chat";
import { DesktopChat } from "./chat/DesktopChat";
import { MobileChatOverlay } from "./chat/MobileChatOverlay";
import { ProfileSection } from "./ProfileSection";

interface HeroSectionProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  loading: boolean;
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  error: string | null;
  onRetry: () => void;
  onClearError: () => void;
  handleSendMessage: (customMessage?: string) => Promise<void>;
  showMobileChat?: boolean;
  setShowMobileChat?: (isVisible: boolean) => void;
}

const sampleQuestions = [
  "What is Blendi working on at Multiconsult?",
  "What technologies does he use day to day?",
];

export default function HeroSection({
  messages,
  setMessages,
  loading,
  message,
  setMessage,
  error,
  onRetry,
  onClearError,
  handleSendMessage,
  showMobileChat = false,
  setShowMobileChat,
}: HeroSectionProps) {
  const {
    expandedChat,
    localShowMobileChat,
    toggleChatSize,
    toggleMobileChat,
    resetChat,
    handleSampleQuestion,
    handleInputChange,
    handleFormSubmit,
    inputRef,
  } = useChatInterface({
    messages,
    setMessages,
    message,
    setMessage,
    handleSendMessage,
    onClearError,
    showMobileChat,
    setShowMobileChat,
  });

  return (
    <section aria-labelledby="hero-heading" className="w-full">
      <div
        className={`grid items-start gap-10 lg:gap-12 ${
          expandedChat
            ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            : "md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]"
        }`}
      >
        <ProfileSection toggleMobileChat={toggleMobileChat} />

        <div className="hidden md:block">
          <DesktopChat
            expandedChat={expandedChat}
            messages={messages}
            message={message}
            loading={loading}
            error={error}
            onRetry={onRetry}
            resetChat={resetChat}
            toggleChatSize={toggleChatSize}
            handleInputChange={handleInputChange}
            handleFormSubmit={handleFormSubmit}
            sampleQuestions={sampleQuestions}
            handleSampleQuestion={handleSampleQuestion}
            inputRef={inputRef}
          />
        </div>
      </div>

      <MobileChatOverlay
        isVisible={localShowMobileChat}
        messages={messages}
        message={message}
        loading={loading}
        error={error}
        onRetry={onRetry}
        resetChat={resetChat}
        toggleMobileChat={toggleMobileChat}
        handleInputChange={handleInputChange}
        handleFormSubmit={handleFormSubmit}
        sampleQuestions={sampleQuestions}
        handleSampleQuestion={handleSampleQuestion}
        inputRef={inputRef}
      />
    </section>
  );
}
