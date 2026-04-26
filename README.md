# Salon Management Appointment System

This project is an Expo + React Native mobile application scaffold for a salon management and appointment booking system. It is structured to support development for both Android and iOS using a single shared codebase.

The project follows a scalable `src`-based architecture and is intended to use **Expo Router** for navigation. The `src/app` directory is reserved for route files and layouts, while the rest of the codebase is organized by responsibility to reduce duplication and keep platform-specific code isolated. 

At the moment, the app may still render the default Expo starter screen from `App.js`, but the recommended structure below reflects the intended long-term architecture for the project.

## Tech Stack

* Expo `~54.0.33`
* React `19.1.0`
* React Native `0.81.5`
* Expo Router
* Expo Status Bar

## Project Setup

### Prerequisites

Make sure these tools are installed on your machine:

* Node.js
* npm
* Expo CLI support through `npx expo`
* Android Studio for Android emulators, Xcode for iOS simulators on macOS, or Expo Go on a physical device

### Installation

Install dependencies:

```bash
npm install
```

### Run the Project

Start the Expo development server:

```bash
npm start
```

Run on Android:

```bash
npm run android
```

Run on iOS:

```bash
npm run ios
```

Run in the browser:

```bash
npm run web
```

## Current Application Flow

The app starts from `index.js`, which registers the root component through Expo. That file loads `App.js`, and `App.js` should remain a thin root wrapper.

With the intended project structure, routing should be handled through `src/app/` using Expo Router. Shared UI, feature logic, services, and utilities should stay outside the routing layer to keep the architecture clean and maintainable across Android and iOS.

## Project Structure

```text
salon-management-appointment-system/
|-- assets/
|   |-- adaptive-icon.png
|   |-- favicon.png
|   |-- icon.png
|   `-- splash-icon.png
|-- src/
|   |-- app/
|   |-- components/
|   |-- constants/
|   |-- features/
|   |-- hooks/
|   |-- providers/
|   |-- services/
|   |-- store/
|   |-- theme/
|   `-- utils/
|-- .gitignore
|-- App.js
|-- app.json
|-- index.js
|-- package-lock.json
|-- package.json
`-- README.md
```

## Root Files and Their Usage

### `package.json`

Defines the project metadata, npm scripts, and dependencies used by the app.

Current scripts:

* `npm start`: starts the Expo dev server
* `npm run android`: opens the app in Android mode
* `npm run ios`: opens the app in iOS mode
* `npm run web`: opens the app in the browser

### `package-lock.json`

Locks the exact installed dependency versions so the project installs consistently across different machines.

### `index.js`

This is the entry point of the Expo application. It imports `App` from `App.js` and registers it using Expo's `registerRootComponent`.

Use this file when:

* you need to control how the app is bootstrapped
* you want to connect the Expo app entry to the root application component

### `App.js`

This is the main root component used by the application.

Use this file when:

* you want to keep a minimal root wrapper
* you want to connect global providers at the root level if needed
* you want to hand off rendering to the main application structure inside `src`

`App.js` should stay thin. It should not become the place where the whole app is built.

### `app.json`

Contains Expo application configuration such as:

* app name and slug
* app version
* screen orientation
* splash screen settings
* Android adaptive icon settings
* web favicon
* Expo New Architecture setting

Update this file when changing branding, splash screens, icons, package behavior, or platform-specific Expo settings.

### `.gitignore`

Specifies files and folders Git should ignore, such as dependencies, build output, and environment-specific files.

### `assets/`

Contains application images used by Expo configuration:

* `icon.png`: main app icon
* `adaptive-icon.png`: Android adaptive icon foreground
* `splash-icon.png`: splash screen image
* `favicon.png`: web browser favicon

## `src` Folder Structure and Intended Usage

The `src` directory is organized for a modular and scalable cross-platform architecture.

### `src/app/`

Use this folder for **Expo Router route files and layouts only**.

Typical contents:

* `_layout.jsx`
* route groups such as `(auth)` or `(tabs)`
* screen route files such as `index.jsx`, `login.jsx`, `appointments.jsx`
* nested route folders for detail and feature flows

Do not place general utilities, services, reusable components, or unrelated setup files here.

### `src/components/`

Use this folder for reusable UI components shared across multiple screens or features.

Examples:

* buttons
* input fields
* cards
* modals
* headers
* loaders

Only place app-wide shared components here. Feature-specific components should stay inside their feature folder.

### `src/constants/`

Use this folder for fixed values that are reused across the project.

Examples:

* route names
* app labels
* validation limits
* static enums
* shared configuration values

### `src/features/`

Use this folder for feature-based modules. This is where the main business logic and feature-specific screen code should live.

For a salon management system, likely feature folders could include:

* authentication
* appointments
* customers
* staff
* services
* payments
* dashboard

Each feature can contain its own:

* screens
* components
* hooks
* services
* schemas
* helper functions

This keeps feature logic grouped together and reduces code redundancy.

### `src/hooks/`

Use this folder for shared custom React hooks used across multiple features.

Examples:

* authentication hooks
* shared data-fetching hooks
* device or platform helpers
* reusable form behavior hooks

Feature-specific hooks should stay inside the relevant feature module.

### `src/providers/`

Use this folder for global application providers.

Examples:

* auth provider
* theme provider
* query provider
* app-level context providers

This keeps provider setup separate from route definitions.

### `src/services/`

Use this folder for shared infrastructure and communication with external systems.

Examples:

* API client setup
* authentication base services
* local storage helpers
* notification helpers
* secure storage helpers

Only cross-feature services should live here. Feature-specific API logic should stay inside the relevant feature folder.

### `src/store/`

Use this folder for global state management when needed.

Examples:

* authentication store
* app settings store
* shared session or user state

This is useful if the project uses Zustand, Redux Toolkit, or another centralized state approach.

### `src/theme/`

Use this folder for visual design configuration shared across the app.

Examples:

* colors
* typography
* spacing
* shadows
* reusable style tokens

This helps keep Android and iOS styling consistent.

### `src/utils/`

Use this folder for general-purpose helper functions that do not belong to a single feature.

Examples:

* date formatting
* time slot generation
* phone number formatting
* input sanitization
* shared calculation helpers

## Suggested Next Development Direction

A clean next step would be to move from the default Expo starter screen into a structured Expo Router-based flow such as:

1. Create route files and layouts inside `src/app/`
2. Keep `App.js` as a small root wrapper
3. Build each business domain inside `src/features/`
4. Place shared UI in `src/components/`
5. Place global providers in `src/providers/`
6. Place shared infrastructure in `src/services/`
7. keep platform-specific code isolated and minimal

## Example Development Pattern

For example, an appointment booking feature could be organized like this:

```text
src/
|-- app/
|   |-- _layout.jsx
|   |-- index.jsx
|   |-- (tabs)/
|   |   |-- _layout.jsx
|   |   |-- dashboard.jsx
|   |   `-- appointments.jsx
|   `-- appointments/
|       `-- [id].jsx
|-- components/
|   `-- ui/
|       `-- PrimaryButton.jsx
|-- features/
|   `-- appointments/
|       |-- screens/
|       |-- components/
|       |   `-- AppointmentCard.jsx
|       |-- hooks/
|       |   `-- useAppointments.js
|       `-- services/
|           `-- appointmentService.js
|-- providers/
|   `-- AuthProvider.jsx
|-- services/
|   `-- apiClient.js
|-- store/
|   `-- authStore.js
|-- theme/
|   `-- colors.js
`-- utils/
    `-- formatDate.js
```

## Notes

* the project should use Expo Router as the navigation approach
* `src/app/` should be treated as the routing layer only
* shared UI should live in `src/components/`
* business logic should be grouped by domain in `src/features/`
* global providers should live in `src/providers/`
* shared infrastructure should live in `src/services/`
* platform-specific code should be isolated and used only when necessary
* `node_modules/` exists locally but should not be edited manually

## License

Add your preferred license information here if this project will be shared or published.
