---
trigger: always_on
description: Use native-first Expo components (@expo/ui) and platform-native icons (expo-symbols) in any Expo project.
---

## Expo Native Components

Any project or workspace using Expo should stay as native as possible:

- **UI components**: Prioritize **Expo UI** (`@expo/ui`) for native UI components rather than re-creating standard controls with custom React Native views.
- **Icons**: Use **Expo Symbols** (`expo-symbols`) for icons — it renders **SF Symbols** on iOS and **Material Icons** on Android.
- **Installing packages**: Add Expo packages with `pnpm --filter <workspace> exec expo install <package>` so versions match the project's Expo SDK.
