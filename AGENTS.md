<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application structure
- Keep the requested long-form page at `/` with in-page section navigation; privacy and legal disclosures are independent routes so they are directly accessible.
- Keep presentation roles, colors, fonts and motion in `src/styles.css` and interactive controls in the shared Button system to ensure visual consistency.
- Validate contact input using a shared Zod schema in the browser and server function; store leads server-side with no visitor read policies to protect contact data.
- Use a unique request identifier for idempotent contact writes; never report success until storage succeeds.
- Keep verified contact, video and canonical values in site configuration; absent contact details must lead to the form rather than fabricated destinations.
- Emit analytics events only after optional analytics consent; load no tracking provider without owner-supplied identifiers.
- Use CDN asset pointers for uploaded media; the portrait-derived silent demonstration video is explicitly labeled and replaced by the configured real video.
- Keep owner-approved testimonial entries in the dedicated testimonial component and use the shared Embla carousel so added entries retain touch and keyboard navigation.
