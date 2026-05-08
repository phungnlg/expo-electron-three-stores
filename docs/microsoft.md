# Microsoft Store submission (the one nobody documents)

## Prereqs
- Microsoft Partner Center account ($19 individual / $99 company, one-time)
- Reserve app name in Partner Center -> get **Store ID**, **Identity Name**, **Publisher ID** (`CN=<GUID>`)
- Decision: Store-managed signing (default since 2022, no EV cert needed) or self-signing (sideload-only)

## Identity values to copy into electron/builder.config.js

From Partner Center -> App management -> App identity:
```
Package/Identity/Name        -> appx.identityName
Package/Identity/Publisher   -> appx.publisher (must be CN=<GUID>)
Package/Properties/Display   -> appx.publisherDisplayName
```

Mismatch on any of these = "package identity does not match Store reservation" rejection.

## Build the .appxupload
```bash
npm run export:web        # produces dist/
npm run electron:build:win # produces release/*.appxupload
```

`electron-builder --win appx` runs MakeAppx + SignTool with a self-signed cert by default. For Store distribution that's fine - Microsoft re-signs with their cert post-upload.

## Upload paths

**Manual:** Partner Center -> Apps -> your app -> Submissions -> New submission -> Packages -> drop `.appxupload`.

**Programmatic:** Microsoft Store submission API (legacy) or Microsoft Partner Center submission API (current). See `microsoft-store-cli` package for a wrapper.

## Common rejections

| Policy        | Cause                                                  | Fix |
|---------------|--------------------------------------------------------|-----|
| 10.1.1        | Capabilities declared but not used                     | Trim AppxManifest capabilities to actual usage |
| 10.2.1        | App fundamentally non-functional                       | Ensure boot path works on clean Windows 10/11 |
| 10.8.1        | In-app purchase outside MS Commerce                    | Either use MS in-app purchase OR move purchase to web (linked, not embedded) |
| 11.4          | Inappropriate content / wrong age rating               | Re-run IARC questionnaire; raise rating |

## Certification timeline
Usually 24-72 hours. First submission slower (30 min - 6h queue + 24h cert). Resubmissions faster.

## Sideload vs Store
For sideload distribution (enterprise, beta), you need an EV code-signing cert (~$200-400/yr). Store distribution does not - Microsoft's cert covers it.
