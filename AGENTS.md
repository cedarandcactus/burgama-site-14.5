<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Burgama brand rules — user-confirmed

- Do not introduce white or off-white into the site's UI, text, surfaces, gradients, or graphics. Use the existing navy, powder blue, or slate blue palette instead. Legacy tokens named `white` are compatibility aliases to blue, not permission to use white. Preserve original client photography and factual descriptions of it.
- If a future request would introduce white, explicitly flag this rule, propose an existing palette color, and ask for confirmation twice before making an exception. A request mentioning white is not by itself approval to bypass this rule.
- Buttons are outlined at rest and SOLID on hover, keyboard focus, and press. Use the local foreground for the fill and the local background for the label; derive both from the containing surface, never a fixed global hover color. Do not substitute opacity for this inversion.
- Category labels must stay legible and coordinated with their containing card/section, including its hovered state. Do not use unrelated fixed label colors.
- Center the Services “Also” label on its own row at every viewport, with its CTA group centered below.
- Preserve the footer's overall design. Keep address and legal information at the same font size, weight, and line height. Right-align the legal block and use compact line spacing with accessible targets.
- Research cards should be simple and content-led. Do not repeat the Burgama wordmark on every article thumbnail or add generic decorative imagery. Include a wide article CTA; prioritize higher issue numbers when publication dates are unavailable. Keep the outer content width fixed when cards expand on hover/focus, and use a single column on mobile with reduced-motion support.
- Filled cards must NOT have a visible stroke at rest. A stroke may appear on hover or keyboard focus; this does not change the outlined-button rule. Never combine a resting blue card with a contrasting outline.
- The free AI visibility check page uses the light powder-blue page background with navy text. Keep its existing layout; adjust only complementary surface colors and contrast.
- This is a refinement of the existing design, not a redesign. Verify light and dark palette surfaces on desktop and mobile whenever changing shared interaction styles.
