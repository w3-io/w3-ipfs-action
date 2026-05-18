# E2E Test Results

> Last verified: UNVERIFIED. The src/ client is still a template stub.
> Once the IPFS pinning-service client is implemented and built into
> dist/, run `test/workflows/e2e.yaml` and replace this section with
> the verified date and pass/fail counts.

## Prerequisites

| Credential               | Env var        | Source                                                                              |
| ------------------------ | -------------- | ----------------------------------------------------------------------------------- |
| Pinning service token    | `IPFS_API_KEY` | Pinata: https://app.pinata.cloud/developers/api-keys (the `PINATA_JWT`)             |
|                          |                | Web3.Storage: https://web3.storage/account                                          |
|                          |                | Filebase: https://console.filebase.com/keys                                         |
| Pinning service endpoint | `IPFS_API_URL` | Optional. Defaults to the IPFS Pinning Service API spec; set to override per-provider |

Secret names are illustrative -- consumers can name their secrets
however they like. The fixed contract is the action-input names
(`api-key`, `api-url`, `cid`, `data`, `name`, `status`, `limit`,
`timeout-ms`), not the secret names.

## Results

| #   | Step                          | Command     | Status     | Notes                                                  |
| --- | ----------------------------- | ----------- | ---------- | ------------------------------------------------------ |
| 1   | Pin a small JSON payload      | `pin`       | UNVERIFIED | Upload-by-data path                                    |
| 2   | Fetch the content back by CID | `get`       | UNVERIFIED | Gateway round-trip                                     |
| 3   | List pinned CIDs              | `list-pins` | UNVERIFIED | Filter by `status=pinned`                              |
| 4   | Pin an existing CID by hash   | `pin`       | UNVERIFIED | Pin-by-cid path; idempotent against step 1             |
| 5   | Unpin the test CID            | `unpin`     | UNVERIFIED | Cleanup; verify idempotency by re-running              |

**Summary: 0/5 verified. All steps UNVERIFIED pending client implementation.**

## Skipped Commands

| Command / scenario           | Reason                                                       |
| ---------------------------- | ------------------------------------------------------------ |
| Large-file uploads (> 100MB) | Covered by provider-specific load tests                      |
| CAR import / export          | Not in the v1 command surface                                |
| Pinning policy / replica set | Provider-specific extensions outside the standardized API    |
| Custom metadata schemas      | Provider-specific extensions outside the standardized API    |

## How to run

```bash
# Export credentials (Pinata example)
export IPFS_API_KEY="your-pinata-jwt-here"
export IPFS_API_URL="https://api.pinata.cloud/psa"

# Run
w3 workflow test --execute test/workflows/e2e.yaml
```

After a successful run, update the `Last verified` line above and flip
the per-step `Status` column from `UNVERIFIED` to `PASS` (or `FAIL`
with a note) for each step.
