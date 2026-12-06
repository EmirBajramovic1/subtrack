# SubTrack

SubTrack is a mobile application for tracking recurring subscriptions and monthly and yearly expenses. It uses an in-memory mock API, with Subscriptions and Statistics tabs and shared create and edit forms. Persistent storage is planned for a later lab.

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

Deletion updates shared in-memory state across the list, Statistics and details.
Refreshing retains additions, edits and deletions across all screens. Changes are
not saved after restarting the app.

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

### Completed in Lab 8

- Two native tabs with labels, SF Symbols for iOS and Material Symbols for Android
- Separate Subscriptions and Statistics Stacks using shared themed header options
- List and details routes moved into groups while preserving `/` and `/subscription/[id]`
- Statistics with spending totals, billing breakdown, average cost and highest monthly cost
- A typed link from Statistics to subscription details with the list underneath
- An Add link in the list header opening a root-level modal above the tabs
- Cancel and Done actions sharing a close function with a fallback to `/`
- Initial routes for direct links to subscription details and the modal
- A FlatList scroll-to-top hook for tapping the active Subscriptions tab
- Navigation theme matching the device's light or dark appearance

### Completed in Lab 9

- Shared create and edit form with controlled values in one state object
- Reusable themed FormField with labels, placeholders and validation messages
- Monthly/yearly choice chips and an Add notes switch
- Keyboard Next chain: service name, renewal date, optional notes, then decimal price
- Pure validation with errors shown after Save and cleared as fields are corrected
- Decimal comma support, calendar-date validation and positive prices
- KeyboardAvoidingView, header offset, scroll-to-dismiss and first-tap saving
- Mock save and update requests with a saving indicator and duplicate-submit protection
- Edit modal opened from the details header, with prefilled values and unknown-id handling
- Focus-based reloading and shared state updates for list, details and Statistics

## Screenshots

### Light Mode

![SubTrack Light Mode](docs/home-light.png)

### Dark Mode

![SubTrack Dark Mode](docs/home-dark.png)

### Subscription Tab
![SubTrack Subscription Tab](docs/subscription-tab.PNG)

### Stats Tab
![SubTrack Stats Tab](docs/stats-tab.PNG)

## Development Status

This project is being developed for the IT 3003 Cross-Platform Development semester assignment at International Burch University.
