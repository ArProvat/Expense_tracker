// app/api/copilotkit/route.ts
import {
  CopilotRuntime,
  copilotRuntimeNextJSAppRouterEndpoint,
  LangGraphHttpAgent,
} from "@copilotkit/runtime";
import { NextRequest } from "next/server";

const runtime = new CopilotRuntime({
  agents: {
    // Points to your FastAPI AG-UI endpoint
    expense_agent: new LangGraphHttpAgent({
      url: "http://localhost:8000/api/ag-ui",  // your FastAPI URL
    }),
  },
});

export const POST = async (req: NextRequest) => {
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    req,
    endpoint: "/api/copilotkit",
  });
  return handleRequest();
};