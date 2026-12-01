# Week 7 Mobile App: React Native Fundamentals

**Assignment:** Create a simple mobile app with a login screen and navigation using React Native.

Built with Expo and Expo Router (which uses React Navigation underneath).

## Run it

```bash
npm install
npx expo start
```

Then press `a` (Android emulator), `i` (iOS simulator), `w` (web), or scan the QR code with **Expo Go**.

**Demo login:** `student@Rameez` / `week7` (or tap the demo box on the login screen to fill it in).

## App flow

```
Login ──(Context login)──▶ Drawer
                            ├── Lessons (Stack)
                            │     ├── Lesson list ──push(id, title)──▶ Lesson details
                            ├── Favourites (Redux)
                            └── Profile & Device ──▶ Log out ──▶ Login
```

## Where each Week 7 topic is used

| Topic | Where |
| --- | --- |
| Project setup | Expo + Expo Router project, `app/` file-based routes |
| **Dimensions API** (adaptive UI) | [hooks/use-responsive.ts](hooks/use-responsive.ts): `Dimensions.get` + `addEventListener('change')`. Login card switches to a two-column layout on tablets and in landscape. The lesson grid uses 1, 2 or 3 columns depending on width. |
| **Platform API** | [constants/ui.ts](constants/ui.ts): `Platform.select` for shadows (iOS `shadow*`, Android `elevation`, web `boxShadow`). The login screen sets `KeyboardAvoidingView` behaviour, input padding and button radius per OS. The Profile screen shows `Platform.OS` and `Platform.Version`. |
| **React Navigation setup** | [app/_layout.tsx](app/_layout.tsx), plus a separate layout for each route group |
| **Navigating and passing data** | [app/(main)/home/index.tsx](app/(main)/home/index.tsx) pushes `{ id, title }`. [details.tsx](app/(main)/home/details.tsx) reads them with `useLocalSearchParams` and uses them to set the header title. |
| **Drawer and nested navigators** | [app/(main)/_layout.tsx](app/(main)/_layout.tsx) is a Drawer with a custom drawer content and logout button. A Stack ([home/_layout.tsx](app/(main)/home/_layout.tsx)) is nested inside it. |
| **Context API** | [context/AuthContext.tsx](context/AuthContext.tsx) holds the logged-in user plus `login`/`logout`. Route groups redirect based on `user`. |
| **useState** | Login form fields, validation errors, show/hide password, and the lesson filter chips. |
| **Redux** | [store/](store/) uses a Redux Toolkit `favoritesSlice` with typed `useAppSelector` and `useAppDispatch`. Hearts on the list, the details screen, the Favourites screen and the drawer badge all stay in sync. |
