# CampusStore 🎒

A mobile campus-essentials **browsing** app for students – stationery, snacks, study gear, bottles and room essentials, available for pickup at the hostel desk.

Built with **Expo (SDK 58) · React Native · Expo Router · TypeScript · StyleSheet**.
This is a browsing interface only – there is no checkout, login or backend.

---

## Milestones

| Tag | Milestone | Status |
| --- | --- | --- |
| `assignment-1` | Static home shell | ✅ Done |
| `assignment-2` | Controlled search + reusable category grid | ⏳ Next |
| `assignment-3` | Stack + Tabs + dynamic category detail screen | ⏳ |
| `assignment-4` | Typed products + category filtering + ProductCard | ⏳ |
| `assignment-5` | FlatList catalog + empty / invalid states + polish | ⏳ |

---

## Run the app

Requirements: Node 20+ and the **Expo Go** app on your phone (or an Android emulator / iOS simulator).

```bash
npm install        # install dependencies
npx expo start     # start the dev server
```

Then:

- **Phone:** scan the QR code with Expo Go (Android) or the Camera app (iOS). Phone and laptop must be on the same Wi-Fi.
- **Android emulator:** press `a` in the terminal.
- **iOS simulator (macOS):** press `i` in the terminal.
- **Web preview:** press `w` in the terminal.

Quality checks:

```bash
npm run typecheck  # TypeScript (tsc --noEmit)
npm run lint       # ESLint (expo lint)
```

---

## Assignment 1 – Static Home Shell

### What was built

The CampusStore Home screen shows the app identity, where the student picks up items, a search area and the "Shop by Category" section.

| Requirement | How it is met | File |
| --- | --- | --- |
| App opens and renders CampusStore Home | Expo Router `(tabs)/index` is the first screen | `src/app/(tabs)/index.tsx` |
| Header: app name, tagline, campus location; horizontal row with `flexDirection` | Brand row (name + tagline + avatar) and location row (pin + campus + hours badge) both use `flexDirection: 'row'` | `src/components/home/HomeHeader.tsx` |
| Search `TextInput` with informative placeholder (uncontrolled) | "Search notebooks, snacks, bottles…" | `src/components/home/SearchBar.tsx` |
| `ScrollView` with "Shop by Category" title + intro text | Section title, intro paragraph and a "What you can browse" note – no cards yet | `src/app/(tabs)/index.tsx` |
| `StyleSheet.create` for padding, alignment, contrast, background, font sizes | Every component has its own `StyleSheet.create`; colours / spacing / font sizes come from shared tokens | `src/constants/theme.ts` |
| Proper safe area; no raw text inside `View` | `SafeAreaView` from `react-native-safe-area-context`; every string (including emoji) is inside `<Text>` | all screens |

### Extra polish (still within Class 1 concepts)

- **"Why CampusStore?"** row of three equal-width tiles (`flex: 1` + `gap`) – shows Flexbox sharing space evenly.
- **Design tokens** (`Colors`, `Spacing`, `Radius`, `FontSize`) so later milestones reuse the same look without copying hex codes.
- **Store copy in data** (`storeInfo`, `storePerks`) instead of hard-coded strings in JSX.
- Root **Stack** + **native tabs** (Home / Explore) already in place, ready for the category route in Assignment 3.
- Accessibility: header role on section titles, label on the search input, high-contrast text on the navy header.

### Design

| Token | Colour | Used for |
| --- | --- | --- |
| Navy blue | `#1B2A4A` | Header, brand, highlight border, active tab |
| Deep navy | `#132038` | Location strip inside the header |
| Blue-grey | `#DCE3EF` | App name, hours badge |
| Light grey | `#F3F4F6` | Page background |
| White | `#FFFFFF` | Search box, tiles |

### Layout

```text
SafeAreaView (top / left / right edges)
├── HomeHeader                      ← fixed
│   ├── Brand row      [ CAMPUSSTORE / "Ready for your next class" ]  [ 🎒 ]
│   └── Location row   [ 📍 North Campus ▾ / Hostel Block C ]   [ Open · 8 AM – 11 PM ]
└── ScrollView                      ← scrolls on small phones
    ├── SearchBar                   🔍 Search notebooks, snacks, bottles…
    ├── Shop by Category            title + intro text + "What you can browse"
    ├── Why CampusStore?            [ tile ] [ tile ] [ tile ]
    └── Footer
```

### Test scenarios

| # | Scenario | Expected result |
| --- | --- | --- |
| 1 | Launch the app | Home opens without crashing; header, search and "Shop by Category" are visible |
| 2 | Tap the search box and type | Keyboard opens, text appears, placeholder disappears |
| 3 | Small phone (e.g. 5" Android / iPhone SE) | Text wraps and stays readable; content scrolls to the footer |
| 4 | Device with a notch / Dynamic Island | Header text sits below the status bar, not under it |
| 5 | Switch to the Explore tab and back | Tabs switch; Home layout is unchanged |

### Screenshots

Captured at iPhone SE size (375 × 667) – the smallest common phone – to show the ScrollView working.

| Home (top) | Home (scrolled) |
| --- | --- |
| ![Home](docs/screenshots/a1-home.png) | ![Home scrolled](docs/screenshots/a1-home-scrolled.png) |

---

## Folder structure

```text
campusstore-mobile/
├── app.json                      Expo config (name, icons, splash)
├── assets/images/                App icons, splash, tab icons
├── docs/screenshots/             Submission screenshots
└── src/
    ├── app/                      Expo Router – every file is a screen
    │   ├── _layout.tsx           Root Stack
    │   └── (tabs)/
    │       ├── _layout.tsx       Tab group: Home / Explore
    │       ├── index.tsx         Home screen
    │       └── explore.tsx       Explore placeholder
    ├── components/
    │   ├── AppTabs.tsx           Native bottom tabs (iOS / Android)
    │   ├── AppTabs.web.tsx       Bottom tab bar for the web preview
    │   └── home/
    │       ├── HomeHeader.tsx    Brand + location header
    │       ├── SearchBar.tsx     Search TextInput
    │       ├── SectionHeader.tsx Section title + intro text
    │       └── InfoTile.tsx      Small perk tile
    └── constants/
        ├── theme.ts              Colours, spacing, radius, font sizes
        └── store-info.ts         Typed store copy and perks
```

---

## Changelog

### assignment-1
- Created the CampusStore Expo + TypeScript project with Expo Router (root Stack + Home/Explore native tabs).
- Built the static Home screen: brand header with tagline and campus location row, uncontrolled search input, scrollable "Shop by Category" intro and "Why CampusStore?" tiles.
- Added shared design tokens and typed store data.
