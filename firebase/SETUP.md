# Setting up sign-in and saved progress

The app stays on GitHub Pages. Firebase only handles sign-in and stores each learner's results.
Until step 4 is done, the app has no sign-in button and works as before.

## 1. Create the project

1. Open <https://console.firebase.google.com> and create a project. Google Analytics is not needed.
2. On the project overview page, add a **Web** app (`</>`). Don't turn on Firebase Hosting.
3. Keep the `firebaseConfig` values it shows: you need them in step 4.

## 2. Database

1. **Firestore Database → Create database**. Choose the Standard edition, a location near your learners
   (for example `asia-southeast1`, Singapore; it can't be changed later) and **production mode**.
2. Open the **Rules** tab, replace everything with the contents of `firestore.rules` in this folder, and **Publish**.
   Without these rules, saving does not work. Never use "test mode" rules: they let anyone read everything.

## 3. Sign-in

1. **Authentication → Get started → Sign-in method → Google → Enable**, choose a support email, and save.
2. **Authentication → Settings → Authorized domains → Add domain**: `ductuyen1997.github.io`
   (only the domain, without `https://` or the folder).
3. Facebook takes a little longer:
   1. Create an app at <https://developers.facebook.com/apps> with the use case for Facebook Login.
   2. In Firebase, enable **Facebook** and paste the **App ID** and **App secret** there. The secret belongs only in
      the Firebase console: never put it in this repository.
   3. Firebase shows an **OAuth redirect URI** (`https://<project>.firebaseapp.com/__/auth/handler`).
      Add it in the Facebook app under Facebook Login → Settings → Valid OAuth Redirect URIs.
   4. In the Facebook app, make sure the permissions `public_profile` and `email` are added.
   5. Under App settings → Basic, set the privacy policy address to
      `https://ductuyen1997.github.io/english-listening/privacy.html` and the user data deletion instructions to
      `https://ductuyen1997.github.io/english-listening/privacy.html#delete`.
   6. Publish the app. Until then, only people with a role in the Facebook app can sign in with it.

## 4. Connect the app

In `js/firebase-config.js`, replace `App.firebaseConfig = null;` with your values from step 1. They are not secret.
If Facebook isn't ready yet, use `App.signInWith = ['google'];` and add `'facebook'` later.

## 5. Try it

Commit, push, and open the site on GitHub Pages. Sign in, finish a lesson, then look in
**Firestore Database → users**: there should be one document, named after your user id in **Authentication → Users**.
Sign in on a second device to see the same progress.

| Problem | Likely cause |
|---|---|
| "Something went wrong" after choosing an account | The domain is missing from Authorized domains, or that sign-in method is not enabled |
| Signed in, but "Your latest results are saved on this device" stays | The database was not created, or the rules were not published |
| Facebook says the app is not available | The Facebook app is not published yet |

## Good to know

- To update the Firebase library, change the version in `SDK` in `js/account.js`.
- What is stored: `users/<user id>` = `{ done, quiz, mock, at }`, with the same results as in `js/store.js`.
- If you store anything else, update `firestore.rules` and `privacy.html` too.
