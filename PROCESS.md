# My Prompt

Now using that process can you help me create the landing page, using reactjs but typescript.
For design it should be professional with animation. For icon and logo use react-icons for now. For color it should be at the spectrum of purple so more gradient.
For the design direction, Avoid generic layouts, AI-looking gradients, or too much symmetry. Something like https://agxntsix.ai/claude
For data use dummy data for now, like images just use random images from the internet. For content like description titles etc you think about that.
What I want is a ready landing page website. That I can run in my local machine without issues. Use reactjs but in typescript.

## Why my prompt worked

Breaking down what you gave me, it had 6 distinct ingredients — most people only give 2 or 3, which is why they get generic output:

| Ingredient                | What you said                                                    | Why it mattered                                                                                                                                                        |
| ------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tech stack**            | "ReactJS but TypeScript"                                         | Removes ambiguity — I don't guess between plain HTML, Next.js, Vue, etc.                                                                                               |
| **Design tone**           | "Professional with animation"                                    | Sets the register before I start picking colors/fonts                                                                                                                  |
| **Negative constraints**  | "Avoid generic layouts, AI-looking gradients, too much symmetry" | This is the single most important line. Without it, I default to templated patterns. Telling me what to _avoid_ is often more powerful than telling me what to include |
| **Reference example**     | A live URL                                                       | Gives me a real target to calibrate against instead of guessing your taste                                                                                             |
| **Color direction**       | "Spectrum of purple, more gradient"                              | Specific enough to commit to a palette, loose enough that I still had room to make it distinctive                                                                      |
| **Data/content handling** | "Dummy data, random images, you think about content"             | This unblocked me — I didn't have to stop and ask you for copy, I just wrote it                                                                                        |
| **Deliverable format**    | "Ready website, run on local machine"                            | Told me the output is a full runnable project, not a single code snippet or artifact preview                                                                           |

That negative-constraint line is doing more work than people realize. "Make it professional and modern" produces the same 3 AI-generated looks every time (cream + serif + terracotta, black + neon accent, or newspaper-style). Telling me what to _avoid_ forces an actual design decision instead of a default.

## The reusable prompt template

Here's a fill-in-the-blank version for next time — this maps directly onto Step 0–2 of the process we built:

```
Build me a [type of site] using [tech stack].

WHAT IT'S FOR: [the idea/offer — one or two sentences]
AUDIENCE: [who's landing on this page]

DESIGN:
- Tone: [professional / playful / minimal / bold / etc.]
- Avoid: [generic AI layouts / this specific gradient / too much symmetry / stock template feel]
- Reference: [a URL or example, if you have one — even "like X but not as busy"]
- Color: [rough direction, not exact hex codes — e.g. "cool blues" or "warm earth tones"]
- Animation: [none / subtle / a signature moment on load / scroll-based]

CONTENT:
- [Use dummy data/placeholder content and make reasonable choices]
  OR
- [Here's my real copy/data to use: ...]

DELIVERABLE: [runnable local project / single HTML file / React component / Figma-style mockup]
```

## The one thing to add next time

The only gap in your prompt was **icon/logo direction being under-specified** ("just use react-icons for now") — that's fine for a fast pass, but if you want more control next time, add a line like:

> "Icons: outline style, not filled" or "Logo: text-only wordmark, no icon"

That's a nice lever once you're past the placeholder stage and want to lock in a specific look.

---

Want me to turn this into a second page in the process doc from earlier — like a "Prompt Templates" appendix you can pull from during training sessions?
