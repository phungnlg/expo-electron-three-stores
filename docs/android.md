# Google Play submission

## Prereqs
- Google Play Console account ($25 one-time)
- Upload key (keystore) - lost = lost. Back it up.
- Play App Signing enabled (Google holds the app signing key, you only manage upload)
- Service account JSON for Fastlane CI uploads

## Build
```bash
eas build --platform android --profile production
```

## Submit
```bash
eas submit -p android --latest
# OR Fastlane
bundle exec fastlane android android_release
```

## Data Safety form (mandatory)
This trips up most submissions. Map every collected data type to:
- collection purpose (analytics, app functionality, advertising, ...)
- shared with third parties? (yes/no)
- encrypted in transit?
- user can request deletion?

If your code uses Firebase Analytics, Mixpanel, Sentry, Crashlytics, OneSignal -> you collect data. Don't lie. Mismatch = removal.

## Common rejections

| Reason                                            | Fix |
|---------------------------------------------------|-----|
| Target API level < latest required                | Bump `compileSdkVersion` + `targetSdkVersion` to current Play minimum |
| Background location not declared                  | Add to manifest + justify in Console "Sensitive permissions" form |
| Inaccurate Data Safety                            | Re-audit all SDKs; update form |
| Misleading content / metadata                     | Match screenshots, description, in-app reality |

## Tracks
internal -> closed (alpha) -> open (beta) -> production. Promote AABs without re-uploading.
