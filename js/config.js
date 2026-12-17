/* Lingo Planet settings */
window.LP_CONFIG = {
  adminEmail: 'diaamagdy4112000@gmail.com',   // teacher account: approves students + sees the dashboard
  lockUnits: true,                            // next unit opens after passing the previous unit test
  whatsapp: '',                               // academy WhatsApp number (e.g. 2010xxxxxxxx) for sending results
  speakModels: ['gemini-3.8-flash','gemini-4-hydrogen','gemini-3.5-flash-lite'], // speaking test marker (free Gemini models, tried in this order)
  speakTriesPerDay: 3,
  appCheck: { provider: 'recaptcha-enterprise', siteKey: '' }, // speaking test: only if App Check is enforced on Firebase AI Logic (provider: 'recaptcha-enterprise' or 'recaptcha-v3')                        // speaking test: marked tries per unit per student per day (saves the free daily limit)
  firebase: {                                 // online database (Firebase project: lingo-planet)
    apiKey: "AIzaSyCtuI4ID7jVpBCGsRij4b-T8vaniSTL8h0",
    authDomain: "lingo-planet.firebaseapp.com",
    projectId: "lingo-planet",
    storageBucket: "lingo-planet.firebasestorage.app",
    messagingSenderId: "480687769420",
    appId: "1:480687769420:web:6e3087fb7e998e968071e9"
  }
};
