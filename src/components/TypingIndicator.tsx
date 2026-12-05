import React from "react";

function TypingIndicator() {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
    >
      {/* unslop-anything-ignore decorative-pulse */}
      <span className="motion-reduce:animate-none animate-pulse">
        Thinking...
      </span>
    </span>
  );
}

export default TypingIndicator;
