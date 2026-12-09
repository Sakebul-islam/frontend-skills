<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
    <img src=".github/assets/logo-light.svg" width="88" height="88" alt="frontend-skills logo">
  </picture>
</p>

<h1 align="center">frontend-skills</h1>

<p align="center">
  Teach your AI agent to build animated website templates in <b>HTML</b> and <b>Next.js</b>,<br>
  with tested starters, the newest packages and a clean design that doesn't look "made by AI".
</p>

<p align="center">
  <img src="https://img.shields.io/badge/skills-7-E8502D?style=flat-square" alt="7 skills">
  <img src="https://img.shields.io/badge/HTML%20%C2%B7%20SCSS%20%C2%B7%20jQuery-161513?style=flat-square" alt="HTML, SCSS, jQuery">
  <img src="https://img.shields.io/badge/Next.js%20%C2%B7%20TypeScript-161513?style=flat-square" alt="Next.js, TypeScript">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-161513?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#use-it">Use it</a> ·
  <a href="#update-or-remove">Update or remove</a> ·
  <a href="#the-7-skills">The 7 skills</a> ·
  <a href="#questions">Questions</a>
</p>

---

## What is this?

A **skill** is a folder of instructions an AI agent reads before it works. Install these seven
skills once, then just ask your agent things like *"Create a new restaurant website template"*.
The agent follows the rules, starters and scripts in here instead of guessing.

Works with Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode, Command Code and
any other agent that reads `SKILL.md`. If it saves you time, a star helps other developers find it.

## Install

**You need:** [Node.js](https://nodejs.org) 22 or newer. Open a terminal and paste one command.

### Option 1 — All your AI agents (recommended)

```bash
npx skills add Sakebul-islam/frontend-skills -g -y
```

That's it. The skills are installed for your whole computer (`-g`), with no questions (`-y`),
for every AI agent found on it.

> **One shared copy.** The skills are saved once in `~/.agents/skills`. Agents that read that folder
> use it directly; other agents get a link to it. Update once and every agent gets the new version.

### Option 2 — One AI agent

Copy the line for your agent:

| Agent | Command |
| --- | --- |
| Claude Code | `npx skills add Sakebul-islam/frontend-skills -g -y -a claude-code` |
| Codex | `npx skills add Sakebul-islam/frontend-skills -g -y -a codex` |
| Cursor | `npx skills add Sakebul-islam/frontend-skills -g -y -a cursor` |
| GitHub Copilot | `npx skills add Sakebul-islam/frontend-skills -g -y -a github-copilot` |
| Gemini CLI | `npx skills add Sakebul-islam/frontend-skills -g -y -a gemini-cli` |
| OpenCode | `npx skills add Sakebul-islam/frontend-skills -g -y -a opencode` |
| Command Code | `npx skills add Sakebul-islam/frontend-skills -g -y -a command-code` |
| Windsurf | `npx skills add Sakebul-islam/frontend-skills -g -y -a windsurf` |
| Cline | `npx skills add Sakebul-islam/frontend-skills -g -y -a cline` |
| Roo Code | `npx skills add Sakebul-islam/frontend-skills -g -y -a roo` |
| Kiro CLI | `npx skills add Sakebul-islam/frontend-skills -g -y -a kiro-cli` |
| Goose | `npx skills add Sakebul-islam/frontend-skills -g -y -a goose` |
| Continue | `npx skills add Sakebul-islam/frontend-skills -g -y -a continue` |
| Amp | `npx skills add Sakebul-islam/frontend-skills -g -y -a amp` |

**Several agents?** Repeat `-a`: `... -a claude-code -a codex -a cursor`.
**Agent not listed?** See all names in the [skills CLI agent list](https://github.com/vercel-labs/skills#supported-agents).

<details>
<summary><b>Install for one project only</b></summary>

Open the terminal **inside your project folder** and leave out `-g`:

```bash
npx skills add Sakebul-islam/frontend-skills -y
```

The skills are saved inside the project. Commit them and your whole team gets them.

</details>

<details>
<summary><b>Pick which skills to install</b></summary>

Leave out `-y` and the installer asks you which agents and skills you want:

```bash
npx skills add Sakebul-islam/frontend-skills -g
```

Or name the skills yourself with `--skill`:

```bash
npx skills add Sakebul-islam/frontend-skills -g -y --skill frontend-html-starter --skill frontend-html
```

</details>

### Option 3 — Copy the folders yourself

No installer needed. Every skill is a plain folder, so you can copy them by hand:

1. Download this repo: **Code → Download ZIP** on GitHub, then unzip it.
2. Open the `skills` folder inside it.
3. Copy all seven folders into your agent's skills folder, for example `~/.agents/skills`
   (shared by many agents) or `~/.claude/skills`.

To update, download again and replace the folders.

### Last step

**Restart your AI agent** so it loads the new skills.

## Use it

Talk to your agent normally. The `frontend-skills` skill picks the right one for you.

```text
Create a new restaurant HTML template with three home pages, no Bootstrap, Remix icons
Start a Next.js template for a bookkeeping SaaS
Add a reservation form with party size, date and time slots
Add a pricing section with a monthly / yearly switch
Write the documentation for this template
```

New projects ask you two things first: **Bootstrap or not**, and which **icon set** (Font Awesome,
Remix Icon or Lucide).

## Update or remove

| I want to… | Command |
| --- | --- |
| Get the newest version | `npx skills update -g` |
| See what is installed | `npx skills list -g` |
| Remove one skill | `npx skills remove -g frontend-html` |

For a project-only install, use the same commands without `-g`.

## The 7 skills

| Skill | What it does |
| --- | --- |
| **`frontend-skills`** | Start here. Reads your request and picks the right skill below. |
| **`frontend-html-starter`** | Creates a new HTML + SCSS + jQuery template project in one command. |
| **`frontend-html`** | Builds pages, sections, headers, sliders, forms and animation in an HTML template. |
| **`frontend-html-documentation`** | Writes the documentation, preview page and item description for an HTML template. |
| **`frontend-nextjs-starter`** | Creates a new Next.js template with `create-next-app@latest` and a tested starter. |
| **`frontend-nextjs`** | Builds demos, sections, forms, animation and SEO in a Next.js template. |
| **`frontend-nextjs-documentation`** | Writes the documentation, preview page and item description for a Next.js template. |

<details>
<summary><b>What's built in</b></summary>

- **One-command starters** that create `package.json` with `npm init` and install every library at its newest version.
- **Always-latest packages.** Existing projects are upgraded before work starts; Next.js comes from `create-next-app@latest`.
- **Animation** with GSAP, ScrollTrigger, SplitText and Lenis, and reduced-motion support.
- **Custom dropdown and date picker** that are accessible and match the design (no plain browser controls).
- **A 10-style button library** shared by HTML and Next.js.
- **No "AI look":** one accent colour, real copy, no purple gradients, glowing blobs, gradient text or emoji.

</details>

## Questions

<details>
<summary><b>Do I need to install all seven?</b></summary>

Yes, keep them together. They point to each other by name, for example the starter hands over to
the build skill when the project is ready.

</details>

<details>
<summary><b>Where are the files saved?</b></summary>

With `-g`: in `~/.agents/skills` (the shared copy), plus links in agent folders such as
`~/.claude/skills`. Without `-g`: inside the current project, in the same folder names.

</details>

<details>
<summary><b>The command says Node.js is too old.</b></summary>

Install the current LTS version from [nodejs.org](https://nodejs.org), open a new terminal and
run the command again.

</details>

<details>
<summary><b>What's in this repository?</b></summary>

```text
skills/        the 7 skills (SKILL.md, references, assets, scripts)
evals/         tests used to measure the skills (not installed)
```

</details>

## Credits

The design rules are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)), CC BY 4.0. Code style, starters and buttons come from my own
template projects.

## License

[MIT](LICENSE) © Sakebul Islam
