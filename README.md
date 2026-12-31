# First Hello
An independent, AI-assisted React Native / Expo concept by Ronit Khatwani, informed by YesTonite's publicly described workflows. Not affiliated or endorsed.

## Product question
Conversation-first discovery with privacy and consent controls.

## Try the native app
Use Node 20+, npm, and an Expo SDK 54-compatible simulator or device.
```sh
npm install
npm test
npm start
```
Press a for Android or i for iOS on macOS. The app uses native React Native components, not a WebView.

## Walkthrough
1. Open Today and inspect the sample summary.
2. Search or filter the records.
3. Tap a record to inspect the details and enter a note; say hello.
4. Check Activity and the updated counts. Reopen a record to update or undo it.
5. Go to About to reset sample data.

## Verification and limitations
Node domain tests cover immutable state changes, totals, filtering, input limits, undo and reset. JavaScript source syntax checked. Native device runtime not verified in the build environment. State is local/in-memory; no real users, external service, authentication, messages, payments, synchronization or production data. All examples are synthetic. Production work would need API contracts, persistence, secure identity, accessibility/device QA and error handling.

Product research: https://yestonite.com/
