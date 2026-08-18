# Engineering Decisions Journal — CampusFlow

This document outlines the core technical decisions, trade-offs, and verification steps for **CampusFlow**.

---

## 1. Why HTML, CSS, and Vanilla JavaScript?
For a frontend challenge, using native web technologies demonstrates solid fundamental engineering principles:
* **Core Competency**: Building without frameworks highlights command of semantic HTML, the CSS cascade, variables, and standard DOM events.
* **No Build Overhead**: Toggling files requires zero compile steps, package downloads, or configuration profiles. It runs instantly on any device by opening `index.html`.
* **Interview Clarity**: It is much simpler to defend native event loops and layout rules than explaining framework-specific rendering behavior or component states.

---

## 2. Technical Trade-Offs & Code Simplification
* **Volatile Memory State**: To keep the project setup-free, task tracking is calculated in the client's active DOM memory. Refreshing the browser resets the checklist. 
* **Restrained Scroll Interaction**: We rejected complex, heavy scroll libraries or modern APIs like `IntersectionObserver` in favor of a standard vertical scroll event listener (`scroll` event) using simple bounding rect lookups. This keeps the animation logic easy to read and debug.
* **Pure CSS Easter Egg Modal**: Rather than using heavy canvas animations or external particle scripts to celebrate finding the secret sequence, we designed a simple modal pop transition using CSS `@keyframes`.

---

## 3. AI Assistance & Personal Verification
* **Where AI was used**: AI tools (specifically Google DeepMind's Antigravity assistant) were used to scaffold the layouts, generate color scheme variables for the themes, and write the key code mapping structure.
* **What was personally verified and adjusted**:
  1. **Visual Rhythm & Order**: Rearranged the sections to establish a better flow (Hero → Preview → Features → Dashboard → Timeline → CTA) and added a dedicated CTA block.
  2. **Code Simplicity**: Removed complex canvas particle scripts and advanced observer interfaces, refactoring the code so it is easily explainable in an interview.
  3. **Responsiveness Audit**: Manually tested the layout structure at 375px, 390px, 768px, 1024px, and 1440px to resolve padding overflows and text issues.
  4. **Honesty Constraints**: Audited and changed names and headers to generic product terminology ("Student Dashboard" / "Semester 6") to keep the layout honest and avoid template-like vibes.
