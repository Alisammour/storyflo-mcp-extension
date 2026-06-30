# storyflo — Claude Desktop Extension

One-click access to **storyflo** inside Claude: curated audio news, daily briefings, the FBI/CIA/NSA Declassified library, and market-linked signals — on demand, just by asking.

This is a thin **Desktop Extension (`.mcpb`)** that bridges Claude Desktop to storyflo's remote MCP server (`https://api.storyflo.com/mcp/v1`) via [`mcp-remote`](https://www.npmjs.com/package/mcp-remote). It bundles no secrets and no storyflo source — it's a proxy. The advertised tools are free and need no account.

## Install

**One-click (Claude Desktop):** download `storyflo-1.0.0.mcpb` from [Releases](../../releases) and open it in Claude Desktop → Settings → Extensions.

**Or add the remote connector directly:** in Claude's Connectors settings, add a custom connector pointing to:

```
https://api.storyflo.com/mcp/v1
```

**Claude Code:**

```
claude mcp add --transport http storyflo https://api.storyflo.com/mcp/v1
```

More ways to add storyflo: <https://www.storyflo.com/claude>

## What you can ask Claude

- "What's trending on storyflo right now?" → `get_trending_topics`
- "Play the latest declassified case." → `search_declassified` · `get_audio_url`
- "Give me today's briefing." → `digest`
- "What markets are linked to this story?" → `get_market_linked_stories`
- "Narrate this AI-policy article." → `search_articles` · `get_audio_url`

## Tools

`search_articles` · `get_article` · `get_audio_url` · `get_trending_topics` · `digest` · `get_market_linked_stories` · `get_crypto_market_link` · `search_declassified` · `get_declassified_case` · `digest_declassified` · `list_podcasts` · `get_personas` · `get_vertical_landscape` · `get_vertical_briefing` *(premium — settles per call in USDC on Base via x402; never required)*

## Build from source

```bash
npx @anthropic-ai/mcpb pack . storyflo.mcpb
```

## Privacy & support

- Privacy: <https://www.storyflo.com/privacy>
- Support: ops@storyflo.com · <https://www.storyflo.com>

## License

MIT — see [LICENSE](./LICENSE).
