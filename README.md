# Planorial

CLI, JavaScript SDK, and stdio MCP server. Requires Node.js 18 or later.

## Tool pages

| Tool ID | Workbench |
| --- | --- |
| `ai-floor-plan-generator` | [AI Floor Plan Generator](<https://planorial.com/ai-floor-plan-generator>) |
| `floor-plan-editor` | [Floor Plan Editor](<https://planorial.com/floor-plan-editor>) |
| `floor-plan-creator` | [Floor Plan Creator](<https://planorial.com/floor-plan-creator>) |
| `kitchen-floor-plan` | [Kitchen Floor Plan](<https://planorial.com/kitchen-floor-plan>) |
| `office-floor-plan` | [Office Floor Plan](<https://planorial.com/office-floor-plan>) |
| `developers` | [Developer API Reference](<https://planorial.com/developers>) |

## CLI

```sh
npx --yes --package planorial-cli planorial-cli links
npx --yes --package planorial-cli planorial-cli link ai-floor-plan-generator
npx --yes --package planorial-cli planorial-cli call credits
```

## JavaScript SDK

```sh
npm install planorial-cli
```

```js
import { buildWorkbenchLink, createClient } from 'planorial-cli';
console.log(buildWorkbenchLink('ai-floor-plan-generator'));
const client = createClient();
const result = await client.callEndpoint('credits');
```

Available endpoints:
- `credits` (GET) requires an API key.
- `enhance` (POST) requires an API key.
- `generate` (POST) requires an API key.
- `history` (GET) requires an API key.
- `openapi` (GET).
- `public_config` (GET).

Pass query parameters as `query` and JSON request data as `body` in the SDK options.

## API keys

[Get an API key](<https://planorial.com/settings/apikeys>).

Set `SITE_API_KEY` in the process environment for authenticated API calls. Keep the value private.

## MCP setup

### Claude Desktop and Cursor

Add this entry to the `mcpServers` object in Claude Desktop or in Cursor's `.cursor/mcp.json`.

```json
{
  "mcpServers": {
    "planorial-cli": {
      "command": "npx",
      "args": [
        "--yes",
        "--package",
        "planorial-cli",
        "planorial-cli",
        "mcp"
      ],
      "env": {
        "SITE_API_KEY": "REPLACE_WITH_YOUR_API_KEY"
      }
    }
  }
}
```

### Codex

Add the following to `~/.codex/config.toml`.

```toml
[mcp_servers."planorial-cli"]
command = "npx"
args = ["--yes","--package","planorial-cli","planorial-cli","mcp"]
env_vars = ["SITE_API_KEY"]
```

Use `open_workbench` with a tool ID to get its URL. Use `call_api` with an endpoint ID to call a configured API.
