# expo-electron-three-stores

POC: ship a single React Native + Expo app to Apple App Store, Google Play, AND Microsoft Store - end to end.

The tricky one is Microsoft Store. Most RN devs never touch it. This POC documents and codifies the full pipeline.

## What this demonstrates

1. **iOS** - Expo prebuild + EAS Build + Fastlane `pilot` (TestFlight) + `deliver` (App Store).
2. **Android** - Expo prebuild + EAS Build (AAB) + Fastlane `supply` (Internal -> Production).
3. **Windows Desktop** - Electron wrapper around the same React (web) bundle + `electron-builder` MSIX packaging + Microsoft Store Partner Center submission via `electron-builder`'s `appx` target.
4. Code signing for all three stores (`.p8` Apple, upload key Android, EV cert / Microsoft store-managed signing for MSIX).
5. Common rejection workarounds documented inline (ITMS-90683 on iOS, Play Data Safety mismatches, Microsoft policy 10.1.x).

## Layout

```
expo-electron-three-stores/
├── app/              Expo Router (the mobile app + web bundle)
├── electron/         Electron main + preload (loads the web bundle)
├── fastlane/         Lanes: ios_beta, ios_release, android_beta, android_release, windows_beta, windows_release
├── store-metadata/   App Store Connect, Play Console, Partner Center descriptions/screenshots
├── docs/
│   ├── apple.md      Cert + provisioning + submission walkthrough
│   ├── android.md    Upload key + Data Safety + Closed/Production tracks
│   └── microsoft.md  Partner Center + MSIX signing + Store ID + cert mapping
└── package.json
```

## Build matrix

| Target          | Tool                                  | Output                      | Submission                |
|-----------------|---------------------------------------|-----------------------------|---------------------------|
| iOS             | EAS Build (`production`)              | `.ipa`                      | Fastlane `pilot` + `deliver` |
| Android         | EAS Build (`production`)              | `.aab`                      | Fastlane `supply`         |
| Web bundle      | `expo export --platform web`          | `dist/`                     | consumed by Electron      |
| Windows desktop | `electron-builder --win appx`         | `.appxupload`               | Partner Center via `microsoft-store-cli` |

## Microsoft Store (the part nobody shows)

1. Reserve app name in Partner Center, get **Store ID** + **Identity Name** + **Publisher**.
2. Plug those into `electron/builder.config.js` under `win.target: appx` and `appx.applicationId / publisherDisplayName / identityName`.
3. `electron-builder` produces `.appxupload` signed against the Microsoft-managed cert mapped to your account (no EV cert needed since 2022 for Store-distributed apps).
4. Upload via Partner Center API or manual portal upload. Submission flow: Properties -> Pricing -> Properties -> Store listings -> Submit.
5. Common rejections: 10.1.x (declared capabilities exceed used), 10.8 (in-app purchase outside MS Commerce - workaround: web-link external purchase). Documented in `docs/microsoft.md`.

## Status

Scaffold + docs + Fastlane lanes. The Electron wrapper boots `dist/` from `expo export`. App is intentionally tiny - the whole point is the deploy pipeline.
