# SubTrack

SubTrack is a mobile application for tracking recurring subscriptions and monthly and yearly expenses. It currently uses mock data; adding subscriptions and persistent storage are planned for later labs.

## Technologies

- React Native
- Expo SDK 58
- TypeScript
- Expo Router
- Supabase (planned)

## Run the Project

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   `npm install`

4. Start the Expo development server:

   `npx expo start`

5. Open the application using Expo Go on Android.

## Features

### Completed in Lab 4

- Expo project setup
- TypeScript subscription type
- Five mock subscriptions
- Reusable SubscriptionCard component
- Scrollable subscription list
- Reusable SubscriptionDetails component
- Press feedback and console logging

### Completed in Lab 5

- Shared light and dark theme
- Automatic theme switching based on device settings
- Safe-area support
- Responsive subscription cards
- Custom subscription logos with first-letter fallback
- Monthly and yearly billing badges
- Dynamic spending summary
- Responsive layout for phones and tablets
- Themed Subscription Details component

### Completed in Lab 6

- Responsive FlatList with a scrolling header and spending summaries
- Reusable empty state with billing-cycle-specific messages
- Simulated API with loading, error and retry states
- Pull-to-refresh with a themed spinner while existing cards stay visible
- All, Monthly and Yearly filter chips
- Newest and Highest monthly cost sorting without changing the source array
- Long-press deletion with confirmation and updated summaries
- Card accessibility descriptions and Android ripple feedback
- Successfully tested scrolling through 200 temporary mock subscriptions on a phone

Deletion only changes local state for now. Refreshing restores the six mock subscriptions.

### Completed in Lab 7

- Themed stack headers with an About link and app description screen
- Dynamic `/subscription/[id]` route opened by tapping a card
- Details with service artwork, cost summaries, renewal date and optional notes
- Header titles taken from the selected subscription
- Shared date formatting for cards and details
- Unknown subscription and unmatched-address empty states
- Back button with a safe fallback for directly opened addresses
- Typed routes to catch invalid navigation paths during typechecking
- Existing list filters, scroll position and long-press deletion retained on return

### Navigation checks

Start `npx expo start --web`, then check `/`, `/about` and `/_sitemap`.
Open `/subscription/1` and `/subscription/4` for valid details, `/subscription/99`
for an unknown subscription, and `/subscriptions/4` for an unmatched address.
Open a valid details address in a new tab and use **Back to the list**.
On a phone, verify header back and the platform back gesture after opening a card,
and check long-press deletion and both colour schemes.
Run `npx tsc --noEmit` for type checks.

## Screenshots

### Light Mode

![SubTrack Light Mode](docs/home-light.png)

### Dark Mode

![SubTrack Dark Mode](docs/home-dark.png)

## Development Status

This project is being developed for the IT 3003 Cross-Platform Development semester assignment at International Burch University.
