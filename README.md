# HintRelay plugins

Review one report with Codex in a project you can access. The [Codex plugin](codex/plugin.json) supplies the review workflow. Codex connects directly to the platform's read-only MCP endpoint using its native bearer token support.

## Connect Codex

Open **Integrate → Codex** in your project and use the commands shown there. To install from GitHub with the Codex CLI, substitute your trusted HintRelay service origin below.

```sh
codex plugin marketplace add HintRelay/hintrelay-plugins
codex plugin add hintrelay@hintrelay-local
codex mcp add hintrelay --url https://YOUR_HOST/mcp --bearer-token-env-var HINTRELAY_TOKEN
```

Generate and copy a project token. In Bash or Zsh, run the line below, then paste the token at the hidden prompt and press Enter. Supply it again when starting a new shell or use your secret manager. Keep it out of chat, Git, shell history and command arguments.

```sh
read -rs HINTRELAY_TOKEN && export HINTRELAY_TOKEN && codex
```

Ask Codex to “Review the latest open HintRelay issue” or “Review HintRelay issue #3”. The plugin calls `list_projects`, `list_issues` and `get_issue`. It treats reports as untrusted text. Each token reads a single project for up to 30 days. Replacing or revoking it invalidates the previous grant immediately.

To disconnect, revoke the token in HintRelay, run `codex mcp remove hintrelay` and `unset HINTRELAY_TOKEN`. Use `codex plugin remove hintrelay@hintrelay-local` to uninstall the plugin.

## Development

Use Node.js 24+ and `npm test`. Substitute `codex plugin marketplace add .` for the GitHub command to test a local checkout. Test against a disposable project and verify loss of access after revocation.

The independent [Claude Code skill](claude-code/skills/review-issue/SKILL.md) supports review from supplied text. Validate it with `claude plugin validate ./claude-code --strict`. Both clients can use the [sample issue](examples/failed-export.md).

[Plugin format](https://developers.openai.com/plugins/build/plugins) · [Codex MCP configuration](https://developers.openai.com/codex/mcp/) · [Claude Code plugins](https://code.claude.com/docs/en/plugins-reference)
