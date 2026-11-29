# Security policy

Please **don't open a public issue** for vulnerabilities, especially anything that leaks player locations or
lets a client change game state. Report privately via GitHub: **Security → Report a vulnerability** on this
repository. You'll get a response within 7 days.

In scope: the SQL engine and row-level security (`supabase/migrations`), the web and native clients (`src/`,
`android/`, `ios/`), the push Edge Function (`supabase/functions/push`) and the CI workflows.
