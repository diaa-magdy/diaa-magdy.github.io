/* Lingo Planet settings */
window.LP_CONFIG = {
  adminEmail: 'diaamagdy4112000@gmail.com',   // teacher account: approves students + sees the dashboard
  lockUnits: true,                            // next unit opens after passing the previous unit test
  accentLive: false,                          // American Accent course: false = students see "Coming soon"; true = they can subscribe. The admin can open it for any student either way
  whatsapp: '',                               // academy WhatsApp number (e.g. 2010xxxxxxxx) for sending results
  speakModels: ['gemini-4-hydrogen','gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.6-flash','gemini-3.8-flash'], // speaking marker (free Gemini models, tried in this order; each model has its own free daily limit, the flash-lite ones the biggest; gemini-3.8-flash hung on Dec 17, so it is last)
  talkTriesPerDay: 2,                         // Let's Talk: reports a student can get per calendar day (all 30 days are open)
  speakHedgeSec: 30,                          // speaking: if a model hasn't answered after this many seconds, the next model starts too (first answer wins)
  videoTasks: { a1p: 'admin' },               // video speaking tasks (js/video/<level>.js): 'admin' = only the owner and admins see them, 'all' = students too
  speakTriesPerDay: 3,                        // speaking test: marked tries per unit per student per day (saves the free daily limit)
  appCheck: { provider: 'recaptcha-enterprise', siteKey: '6LfYv0kuAAAAANR5y2jbiktIxttmS8lVHXMA0kiY' }, // speaking test: App Check is enforced on Firebase AI Logic; this is the public reCAPTCHA (Fraud Defense) SITE key, never the secret
  firebase: {                                 // online database (Firebase project: lingo-planet)
    apiKey: "AIzaSyCtuI4ID7jVpBCGsRij4b-T8vaniSTL8h0",
    authDomain: "lingo-planet.firebaseapp.com",
    projectId: "lingo-planet",
    storageBucket: "lingo-planet.firebasestorage.app",
    messagingSenderId: "480687769420",
    appId: "1:480687769420:web:6e3087fb7e998e968071e9"
  }
};
