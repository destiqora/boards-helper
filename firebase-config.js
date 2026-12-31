// Firebase console > Project settings se config yahan paste karo
firebase.initializeApp({apiKey:"AIzaSyDzK7b58kLAtWQdUgM6U9_l_YBF7RbtIrQ",authDomain:"boards-helper.firebaseapp.com",projectId:"boards-helper",storageBucket:"boards-helper.firebasestorage.app",messagingSenderId:"130587539872",appId:"1:130587539872:web:8c2cd87043b04f3d934cc5"});
const auth=firebase.auth(), db=firebase.firestore();
const $=id=>document.getElementById(id), say=t=>$('msg').textContent=t;
const run=f=>async()=>{say('');try{await f()}catch(e){say(e.message)}};
