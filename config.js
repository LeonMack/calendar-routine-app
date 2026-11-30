// Awoke settings. Account sync is off while these are empty.
// The Supabase anon key is meant to be public: the database rules (RLS) keep each person's data private.
window.AWOKE_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  siteUrl: "https://leonmack.github.io/calendar-routine-app/"
};
// load the sync library only when sync is set up
if (window.AWOKE_CONFIG.supabaseUrl) document.write('<script src="vendor/supabase.js"><\/script>');
