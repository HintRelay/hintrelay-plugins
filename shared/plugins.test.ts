import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"

function read(path: string) {
  return readFileSync(path, "utf8")
}

function manifest(path: string) {
  return JSON.parse(read(path))
}

test("the Codex marketplace resolves the portable plugin", () => {
  const { plugins } = manifest(".agents/plugins/marketplace.json")
  assert.equal(plugins.length, 1)
  assert.deepEqual(plugins[0].source, { source: "local", path: "./codex" })
  const plugin = manifest("codex/plugin.json")
  assert.equal(plugin.name, plugins[0].name)
  assert.equal(plugin.$schema, "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json")
})

test("both clients ship a self-contained issue review skill", () => {
  const skills = ["codex", "claude-code"].map(client =>
    read(`${client}/skills/review-issue/SKILL.md`),
  )
  for (const skill of skills) assert.match(skill, /^---\nname: review-issue\ndescription: .+\n---\n/)
})

test("the Codex workflow refers to the read-only MCP tool names", () => {
  const skill = read("codex/skills/review-issue/SKILL.md")
  for (const name of ["list_projects", "list_issues", "get_issue"]) {
    assert.ok(skill.includes(`\`${name}\``))
  }
})

test("each client has an independently versioned HintRelay manifest", () => {
  for (const path of ["codex/plugin.json", "claude-code/.claude-plugin/plugin.json"]) {
    const plugin = manifest(path)
    assert.equal(plugin.name, "hintrelay")
    assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
    assert.ok(plugin.description.trim())
  }
})
