# Beta Ops Checklist

## Before opening the beta
- Run the SQL schema in Supabase and confirm the `product-images` bucket exists.
- Set `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in production.
- Log in once with a founder account and create the first organization.
- Verify a product can be created with and without a photo.
- Verify `create_stock_movement` blocks a stock-out that would go negative.
- Install the PWA on Android Chrome and confirm the offline page appears when navigation fails.

## Weekly founder review
- Count how many users reached `organization_created`.
- Count how many users reached `first_product_added`.
- Count how many users reached `first_movement_logged`.
- Check whether `second_session_return` is happening for at least half of the onboarded users.
- Review the 3 most common support questions and turn them into onboarding or UX fixes.

## Manual support workflow
- Answer inbound WhatsApp messages in under 24 hours.
- Ask every beta user what they used before the app and what still feels slower than paper or Excel.
- Record friction in a single backlog and only prioritize changes that reduce time to first useful stock update.
