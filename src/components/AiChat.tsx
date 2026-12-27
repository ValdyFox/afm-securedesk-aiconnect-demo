import { AiChatPopup } from "@tensorpass/aiconnect-react";
import { aiTools } from "@/lib/ai-tools";
import { GUARD_POLICY, SYSTEM_PROMPT } from "@/lib/ai-chat-config";

export function AiChat() {
  return (
    <div data-aic-theme="dark">
      <AiChatPopup
        system={SYSTEM_PROMPT}
        tools={aiTools}
        approval="ask"
        guards={GUARD_POLICY}
        toolLabels={{
          search_info: "Looking something up",
          prepare_checkup_request: "Book a free check-up",
        }}
        title="AFM SecureDesk Assistant"
        intro="Ask me about the security check-up — what it covers, who it's for, or book one."
        placeholder="Ask a question…"
        suggestions={["What does the check-up cover?", "Is it really free?", "I'd like to book a check-up"]}
      />
    </div>
  );
}
