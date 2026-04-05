// app/page.tsx
"use client";

import { CopilotKit } from "@copilotkit/react-core";
import { CopilotChat } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";

export default function Home() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit"     // local Next.js bridge
      agent="expense_agent"            // matches agent name above
    >
      <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
        <h1 style={{ padding: "16px" }}>💰 Expense Assistant</h1>
        <CopilotChat
          labels={{
            title: "Expense Assistant",
            initial: "Hi! I can help you manage your expenses. What would you like to do?",
          }}
          style={{ flex: 1 }}
        />
      </div>
    </CopilotKit>
  );
}