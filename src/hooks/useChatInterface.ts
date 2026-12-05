import { useState, useEffect, useRef } from "react";
import type { Message } from "~/lib/chat";

interface UseChatInterfaceProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  handleSendMessage: (customMessage?: string) => Promise<void>;
  onClearError?: () => void;
  showMobileChat?: boolean;
  setShowMobileChat?: (isVisible: boolean) => void;
}

export function useChatInterface({
  messages,
  setMessages,
  message,
  setMessage,
  handleSendMessage,
  onClearError,
  showMobileChat = false,
  setShowMobileChat,
}: UseChatInterfaceProps) {
  const [expandedChat, setExpandedChat] = useState(false);
  const [hasAutoExpanded, setHasAutoExpanded] = useState(false);
  const [localShowMobileChat, setLocalShowMobileChat] =
    useState(showMobileChat);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalShowMobileChat(showMobileChat);
  }, [showMobileChat]);

  useEffect(() => {
    if (messages.length > 0 && !expandedChat && !hasAutoExpanded) {
      setExpandedChat(true);
      setHasAutoExpanded(true);
    }
  }, [messages.length, expandedChat, hasAutoExpanded]);

  function toggleChatSize() {
    setExpandedChat((prev) => !prev);
    setHasAutoExpanded(true);
  }

  function toggleMobileChat(value?: boolean) {
    const newValue = value !== undefined ? value : !localShowMobileChat;
    setLocalShowMobileChat(newValue);
    if (setShowMobileChat) {
      setShowMobileChat(newValue);
    }
  }

  function resetChat() {
    setMessages([]);
    setExpandedChat(false);
    setHasAutoExpanded(false);
    setMessage("");
    onClearError?.();
  }

  function handleSampleQuestion(question: string) {
    setExpandedChat(true);
    setHasAutoExpanded(true);
    void handleSendMessage(question).then(() => {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    });
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setMessage(e.target.value);
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) return;
    void handleSendMessage().then(() => {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    });
  }

  return {
    expandedChat,
    localShowMobileChat,
    toggleChatSize,
    toggleMobileChat,
    resetChat,
    handleSampleQuestion,
    handleInputChange,
    handleFormSubmit,
    inputRef,
  };
}
