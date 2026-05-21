import { test, expect } from "@playwright/test";
import { classifySchemeTopic, restrictionMessage } from "../src/services/chatGuardrail";

test("chat guardrail blocks off-topic questions", async () => {
  const result = await classifySchemeTopic("Tell me a coding joke");
  expect(result.onTopic).toBeFalsy();
  expect(restrictionMessage).toContain("I'm SchemeSphere's assistant and can only help");
});
