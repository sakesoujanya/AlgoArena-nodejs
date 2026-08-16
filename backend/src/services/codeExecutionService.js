// This mirrors the original Spring Boot CodeExecutionService, which does NOT
// actually compile or run submitted code. It only simulates a judge by
// checking whether the submitted source text contains a specific string.
//
// IMPORTANT: This is preserved intentionally to match the original project's
// real (non-sandboxed) behavior. We do NOT introduce arbitrary code execution
// here, since the original implementation never had a real execution engine.
function executeCode(code = "") {
  try {
    if (code.includes("System.out.println")) {
      return "Hello";
    }
    return "No Output";
  } catch (error) {
    return "Runtime Error";
  }
}

module.exports = { executeCode };
