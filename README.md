# paletero

Mobile app project built with TypeScript, React Native, and Expo for Android and iOS.

Architecture constraints:

- Core code and infrastructure code live in separate packages.
- Core business logic is unit tested.
- Integration tests are not used.
- End-to-end tests are not used.
- Dependencies must remain minimal and justified.

## Workspace

- `apps/mobile`: Expo app shell, NativeWind styling, locale providers, and the home screen.
- `packages/core`: framework-free domain models, use cases, and read port contracts.
- `packages/infrastructure`: Supabase environment parsing, client creation, and RPC adapters.

## Local Setup

1. Install dependencies with `npm install`.
2. Create `apps/mobile/.env.local` with:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://zbijbuglnjzwvdqhssxb.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Start the Expo app with `npm run start`.
4. Open Android with `npm run android` or iOS with `npm run ios`.
5. In Supabase SQL Editor, run [supabase/schema.sql](/home/agus/Documents/paletero/supabase/schema.sql) to create the temporary test schema and RPC functions expected by the app.
6. Run [supabase/seed.sql](/home/agus/Documents/paletero/supabase/seed.sql) to load a sample catalog and today's top-10 ranking for local testing.

The app detects English and Spanish from the device locale automatically.

## Validation

- Run automated checks with `npm test && npm run lint`.
- Verify the home screen manually from the Expo app:
  - dark theme loads immediately
  - title, search bar, filters button, and first four cards are visible in the first viewport
  - the logo hides on search focus
  - search waits roughly 1000 ms after typing stops
  - clearing the query restores the top-10 title and feed
  - the filters sheet opens and closes without disturbing the current list

## Performance Notes

- Top-10 content should appear within 2 seconds on a normal connection after the app shell mounts.
- Search should feel smooth while typing, with only one remote request after 1000 ms of idle input.
- Use Expo's performance monitor or device logs if the first paint or search interaction feels sluggish on lower-end phones.
