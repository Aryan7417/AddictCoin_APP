AddictCoin/
│
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   │
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── welcome.tsx
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   ├── forgot-password.tsx
│   │   └── verify-email.tsx
│   │
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── earn.tsx
│   │   ├── apps.tsx
│   │   ├── wallet.tsx
│   │   └── profile.tsx
│   │
│   ├── activities/
│   │   ├── steps.tsx
│   │   ├── location-challenge.tsx
│   │   ├── study-mode.tsx
│   │   ├── snake-game.tsx
│   │   └── phone-free.tsx
│   │
│   ├── app-management/
│   │   ├── index.tsx
│   │   ├── select-apps.tsx
│   │   └── app-rates.tsx
│   │
│   ├── wallet/
│   │   ├── transactions.tsx
│   │   └── transaction-details.tsx
│   │
│   └── settings/
│       ├── index.tsx
│       ├── account.tsx
│       ├── notifications.tsx
│       ├── privacy.tsx
│       └── about.tsx
│
├── src/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Loader.tsx
│   │   │   └── EmptyState.tsx
│   │   │
│   │   ├── cards/
│   │   │   ├── CoinCard.tsx
│   │   │   ├── ActivityCard.tsx
│   │   │   ├── AppCard.tsx
│   │   │   └── StatsCard.tsx
│   │   │
│   │   ├── navigation/
│   │   └── modals/
│   │
│   ├── features/
│   │   │
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── types.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── types.ts
│   │   │
│   │   ├── activities/
│   │   │   ├── steps/
│   │   │   ├── study-mode/
│   │   │   ├── snake-game/
│   │   │   └── phone-free/
│   │   │
│   │   ├── app-management/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── types.ts
│   │   │
│   │   └── wallet/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── services/
│   │       └── types.ts
│   │
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.service.ts
│   │   └── storage.service.ts
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useWallet.ts
│   │
│   ├── store/
│   │   ├── authStore.ts
│   │   ├── walletStore.ts
│   │   └── appStore.ts
│   │
│   ├── theme/
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   │
│   ├── constants/
│   │   ├── app.ts
│   │   ├── routes.ts
│   │   └── rewards.ts
│   │
│   ├── types/
│   │   ├── user.ts
│   │   ├── activity.ts
│   │   ├── wallet.ts
│   │   └── app.ts
│   │
│   ├── utils/
│   │   ├── formatDate.ts
│   │   └── calculations.ts
│   │
│   └── native/
│       ├── step-counter/
│       ├── app-usage/
│       ├── app-blocker/
│       ├── phone-free/
│       └── camera/
│
├── assets/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   └── animations/
│
├── plugins/
│
├── .env
├── .env.example
├── app.json
├── package.json
├── tsconfig.json
└── babel.config.js