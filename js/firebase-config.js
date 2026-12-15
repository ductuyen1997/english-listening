// Your Firebase project, for signing in and keeping progress in the learner's account (see firebase/SETUP.md).
// While App.firebaseConfig is null, the app has no sign-in button and works as before, on this device only.
// These values are not secret: access is controlled by firebase/firestore.rules.
'use strict';

const firebaseConfig = {
    apiKey: "AIzaSyBmC6YGpn2tBiLQ2y3ygaNeZ5cmfmVJf84",
    authDomain: "englishlistening-ce085.firebaseapp.com",
    projectId: "englishlistening-ce085",
    storageBucket: "englishlistening-ce085.firebasestorage.app",
    messagingSenderId: "220318587815",
    appId: "1:220318587815:web:67330f19315ba48d3e7482"
};

// Sign-in buttons to show, in this order. Only list the ones turned on in the Firebase console.
App.signInWith = ['google', 'facebook'];
