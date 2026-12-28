# CLAUDE.md

## Plugin Overview

Text Response plugin for GUI Chat. Markdown rendering with role-based styling.

## Common Guidelines

For standard plugin development guidelines, see:
https://github.com/receptron/GUIChatPluginTemplate/blob/main/CLAUDE.md

## Plugin-Specific Notes

### Features
- Markdown text rendering
- Role-based styling (user/assistant)
- Rich text display

### Dependencies
- `gui-chat-protocol`: Core protocol for GUI Chat plugins
- `marked`: Turns Markdown into HTML
- `dompurify`: Cleans the HTML that `marked` produces. Use `renderMarkdown` for anything shown with `v-html`

## Updating This Document

When making spec changes through discussion with Claude, update this file to reflect new constraints or architectural decisions.
