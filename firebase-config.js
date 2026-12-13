// Firebase se mili hui config yahan paste karein (setup guide dekhein)
firebase.initializeApp({
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  projectId: "PASTE_HERE",
  appId: "PASTE_HERE"
});
const auth = firebase.auth(), db = firebase.firestore();
const ADMIN_EMAIL = "apni-email@gmail.com"; // sirf ye email admin page use kar sakti hai
const $ = id => document.getElementById(id);
