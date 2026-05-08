# Apple App Store submission

## Prereqs
- Apple Developer account ($99/yr)
- App Store Connect app record (Bundle ID, SKU, Primary Language)
- API key (.p8) for Fastlane CI uploads
- Distribution cert + provisioning profile (or App Store Connect-managed signing)

## Build
```bash
eas build --platform ios --profile production
```

## Submit
```bash
eas submit -p ios --latest
# OR Fastlane
bundle exec fastlane ios ios_release
```

## Common rejections + workarounds

| Code            | Cause                                            | Fix |
|-----------------|--------------------------------------------------|-----|
| ITMS-90683      | Missing `NSCameraUsageDescription` etc           | Add Info.plist usage strings for every framework you link |
| Guideline 4.0   | Design too plain / web wrapper feel              | Add native nav, gestures, haptics; remove desktop-style affordances |
| Guideline 2.5.4 | Background modes claimed but not used            | Remove unused entitlements (Background Audio, BLE Central if not used) |
| Guideline 5.1.1 | Sign-in required without justification           | Offer guest mode or remove account gate from non-account features |

## Encryption export compliance
Set `ITSAppUsesNonExemptEncryption=NO` in Info.plist if you only use HTTPS. Skip the annual self-classification report.

## TestFlight
External tester groups need Beta App Review (24-48h). Internal testers (App Store Connect users) skip review.
