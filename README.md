# HintRelay Plugins

Two independently packaged, read-only issue review skills for Codex and Claude Code. Both can work from redacted text. The starter does not register credentials or connect to a hosted MCP service.

| Client | Local package | Discovery |
| --- | --- | --- |
| Codex | [Portable manifest](codex/plugin.json) | [Repository marketplace](.agents/plugins/marketplace.json) |
| Claude Code | [Plugin manifest](claude-code/.claude-plugin/plugin.json) | `claude --plugin-dir ./claude-code` |

## Verify locally

Use Node.js 24 or newer. Run `npm test` without installing dependencies. For Claude Code, run `claude plugin validate ./claude-code --strict`. Try the [sample issue](examples/failed-export.md) with either host.

Keep each package self-contained. Update both copies of the shared skill in one change. Tests catch drift. Bump each changed manifest's semantic version before distribution and review release candidates weekly. No marketplace publication or remote tool access is configured.

## Future MCP connection

The server belongs to the platform. Connect clients only after delegated authentication, project-scoped authorization and audit logging exist. Keep read and write permissions separate.

[OpenAI package format](https://developers.openai.com/plugins/build/plugins) · [Claude Code plugin reference](https://code.claude.com/docs/en/plugins-reference)
