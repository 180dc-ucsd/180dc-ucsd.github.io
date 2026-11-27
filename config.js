// Public settings for the portal. Nothing here is secret: Firebase web config is meant to be public,
// and access is enforced by the database rules (firestore.rules).
window.PORTAL_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyAoDtjZTsPx_x1q-5s3G_ba34zSoY-ie9U',
    authDomain: 'dc-ucsd-portal.firebaseapp.com',
    projectId: 'dc-ucsd-portal',
    storageBucket: 'dc-ucsd-portal.firebasestorage.app',
    messagingSenderId: '1065208300829',
    appId: '1:1065208300829:web:7bfc8769e7390cbd6e0df4'
  },
  // The club account is always exec, even before it's on the member list.
  owners: ['ucsd@180dc.org']
};
