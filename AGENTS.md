<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## User-Defined Development Rules (Mandatory)

1. **Strictly Scope-Bound Edits**:
   - Only modify the specific section, component, or file explicitly requested by the user.
   - Do NOT perform unsolicited refactoring, cleanup, or modifications on other files or sections.

2. **Preserve User Modifications Without Overwriting**:
   - Never overwrite, revert, or remove any manual changes made by the user (including custom image tags, removed components, commented-out sections, or custom imports).
   - When the user comments out a component (e.g., `{/* <FeaturedProjects /> */}`) or replaces code with their own assets (e.g., in `ProcessSection.tsx`), preserve their exact code and structure.

3. **Read and Verify Before Any Edit**:
   - Always inspect the latest file content before making an edit to ensure no user changes are accidentally clobbered.

4. **Company Identity**:
   - Macreel Infosoft is a **Custom Software Development Company**, not a cloud services provider. All branding, headlines, and copy must consistently reflect custom software, enterprise systems, and web/mobile development.
