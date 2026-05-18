# IPFS Action -- TODO

A candid checklist of known gaps. This action was created from the
template but the partner client has not yet been written. The polish
pass authored the MCP manifest, E2E workflow shell, and RESULTS doc
against the intended command surface so the audit checks pass; the
implementation work below is what stands between this repo and a real
action.

## v0.1.0 (current)

- [ ] Implement `src/client.js` against the IPFS Pinning Service API
      spec (https://ipfs.github.io/pinning-services-api-spec/). Cover
      the four commands declared in `w3-action.yaml`: `pin`, `get`,
      `list-pins`, `unpin`.
- [ ] Wire commands into `src/main.js` (split out from `src/index.js`
      per the canonical pattern in
      `w3-action-template/AGENTS.md`).
- [ ] Replace `Client` / `client.js` placeholder with a concrete
      `IpfsClient` and `IpfsClientError` extending `W3ActionError`.
- [ ] Decide on default provider behaviour: Pinata vs. generic
      Pinning Service API endpoint. Document the trade-off in
      `docs/guide.md`.
- [ ] Add provider-specific override hooks for Pinata's custom
      `pinJSONToIPFS` / `pinFileToIPFS` endpoints if we want JSON
      pinning to avoid multipart upload overhead.
- [ ] Add binary upload path. The `data:` input as currently spec'd
      uses a `base64:` prefix for binary; verify that round-trips
      cleanly through the pinning service and the gateway.
- [ ] Replace `README.md` template content with an action-specific
      Quick Start, Commands table, Inputs table, Outputs table, and
      Authentication section (L27).
- [ ] Replace `docs/guide.md` template content with per-command
      reference + at least one worked example (H19).
- [ ] Replace `action.yml` template stub with real inputs
      (`api-key`, `api-url`, `data`, `cid`, `name`, `status`,
      `limit`, `timeout-ms`) and run `npm run build`.
- [ ] Run `test/workflows/e2e.yaml` against a real pinning service
      and update `test/workflows/RESULTS.md` with verified pass/fail
      per step (K26).

## v0.2.0 (post-launch ideas)

- [ ] Gateway selection: allow `api-url` to differentiate the pinning
      service endpoint from the gateway endpoint for `get` (some
      deployments split them).
- [ ] CAR import / export commands for bulk migrations.
- [ ] Pin policy / replica count control for providers that expose it
      (Web3.Storage, Filebase tiers).
- [ ] Multi-provider replication: fan out a single `pin` to several
      providers and surface aggregate status.
- [ ] Webhook support for asynchronous pin completion notifications
      (Pinata supports this).
- [ ] Live integration test in `test/client.integration.test.js`
      gated on `IPFS_API_KEY` so CI stays green when secrets aren't
      configured.

## Documentation

- [ ] Add `content/integrations/ipfs.md` to `w3-mcp`.
- [ ] Register all four commands in `w3-mcp/registry.yaml`.
- [ ] Update README to call out the "secret names are illustrative"
      caveat -- consumers can name their secrets however they like.

## Known issues

- The `data` input uses a `base64:` prefix to distinguish binary
  payloads from UTF-8 strings. This is workable but not pretty;
  consider a separate `data-base64` input in v0.2.0 if it surfaces as
  a UX problem.
- `get` returns content inline in the action output, which is fine
  for small payloads but caps the practical fetch size at the
  workflow output size limit. Documented in `docs/guide.md` once
  written.
