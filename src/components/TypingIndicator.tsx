import React from "react";

function TypingIndicator() {
  return (
    <span
      role="status"
      className="sk-hand inline-flex items-center gap-1.5 text-sm text-[var(--sk-accent)]"
    >
      {/* unslop-anything-ignore decorative-pulse */}
      <span className="animate-pulse motion-reduce:animate-none">
        sketching an answer...
      </span>
    </span>
  );
}

export default TypingIndicator;
