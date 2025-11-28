# Next-intl and Cache Components Example(s)

This repo is a minimal reproduction of using [Next-intl](https://next-intl.dev/) with [Cache Components](https://nextjs.org/docs/app/getting-started/cache-components) in a Next.js 16 application.

Specifically it highlights the issues with Timezone detection when using Cache Components with Next-intl.

## Setup

1. Clone the repository
2. Run `pnpm install` to install dependencies
3. Run `pnpm dev` to start the development server
4. Open your browser and navigate to `http://localhost:3000/`

## How it Works

There is a single component that displays various bits of information and is rendered in 2\*2 different contexts.

### Contexts

1. **Server Rendered Provider** - When the provider is rendered on the server and inherits the timezone from the request.
2. **Client Rendered Provider** - When the provider is rendered on the client and uses a hook to get the users timezone.

3. **Non-Streamed** - The component is rendered as part of the initial server render or client render.
4. **Streamed** - The component is rendered as a streamed component using React Suspense.

### Tests

1. `t() with datetime` - Using the `t()` function to format a date/time string that is part of a message (most common use case as different languagess require the text in different parts of the message, and may break or sort day/time differently)
2. `static translation (en-US)` - Just translates the word "English"
3. `usedTimezone()` - Validates what comes back from the hook
4. `f.dateTime` - Using the formatter directly to format a date/time string.
5. `f.date` - Using the formatter directly to format a date string with an overridden datetime (if possible, retrived from cookies, otherwise hardcoded to UTC).

## Observed Behavior

-   If `t()` _from useTranslations_ is used with a datetime **_outside of a provider_** it will use the server timezone.

    -   If a client rendered provider is used on the same page (lower down) with a streamed child component it will update and cause a hydration warning. (see the /out page)

-   If `t()` is used with a datetime **inside a server rendered provider** it will render the servers timezone (mocked to UTC in this example).

-   If `t()` is used with a datetime **inside a client rendered provider** it will render the clients timezone (detected via hook). However if the component is not streamed (part of the cached build) it will render the servers timezone on first render and then update to the clients timezone **_without a hydration warning_**.
