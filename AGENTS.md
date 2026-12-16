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

## Frontend architecture
- Resolve purchase destinations by exact product and option through `purchase-links`; use shared PurchaseButton and disable unmapped options rather than guessing checkout URLs. Keep `/cart` and the removed `/shop` page as redirects to `/blends` for old links, with no internal cart state.
- Serve portable Forma logos and pouch images from repository files in `public/images` using `/images/` paths, not hosted asset pointers, so external hosts can serve them.
- Keep product data in `src/lib/products.ts` and reuse `Lineup` on home so flavor information and shopping behavior stay consistent.
- Shared header and footer belong in the root layout; content pages use shared editorial layout tokens to maintain consistent presentation.
- Scope footer presentation to `.site-footer` and its grouped navigation, with one bottom legal area, so footer refinements do not affect page content.
- Scope About reading columns, heading scale, section dividers and closing layout to `.about-page`; preserve shared star interactions and quiet packaging so cleanup stays presentation-only.
- Keep About's interactive pieces (PackagingStack, MomentCards, QualityPillars) in `AboutInteractive`, styled under `.about-packaging`/`.about-page`, reading flavor data from `products` so callouts never drift from the catalog.
- BagDrawer is informational only (no cart state); checkout always happens on external purchase links.
- Use CSS motion and IntersectionObserver for presentation effects, with reduced-motion support, to avoid heavy animation dependencies.
- Keep the shared announcement in SiteHeader and flavor-stage styling in global semantic tokens so branding applies across every route and catalog view.
- Keep StarExplorer on About and HowItWorks on How It Works, not on home; shared sections retain their dedicated-page interactions without cluttering home.
- StarExplorer's clipped SVG segments share equal center-to-arm hit areas for pointer and keyboard access.
- Keep StarExplorer's faceted artwork, energy trail, and named point buttons synchronized to one active value; respect reduced motion so all input methods share the same experience.
- Keep supplied preparation and storage values in the shared FAQ module and test numeric rules independently of presentation.

- Team roster lives in `src/lib/team.ts` with a count test so every member appears exactly once.
- Removed routes (e.g. /fundraising) stay as redirects so old links keep working; renamed product slugs resolve via `legacySlugs` so saved carts survive.
- Global bold-brand styles (gradient headings, btn-pop buttons, on-dark sections, page wipe) live in the 'Bold brand layer' of src/styles.css and PageWipe in __root so every route shares them.
- Scope home colored-surface typography with `.home-page`; keep shared Lineup behavior intact and use CSS star silhouettes for product backdrops.
- Mount PageScrollEffects in the root for shared reading progress and IntersectionObserver reveals; respect reduced motion and avoid transforming sticky layouts or controls.
- Apply scroll reveals once to below-fold editorial content; exclude existing Reveal wrappers, interactive star content and horizontal tracks to avoid stacked motion or moving controls.
- Use PouringPouch for promotional pouch images; pair poured stars through pouch-stars with no fallback flavor, SVG tear clips, and reduced-motion-safe hover/focus/touch states.

- Keep `/blends` as the catalog; redirect old `/pricing` and `/products` listing URLs there while preserving individual product detail URLs. This avoids breaking saved external links.
- Use native horizontal scrolling with pointer drag, horizontal trackpad gestures, keyboard and arrow controls for ProductShowcase; never intercept vertical wheel events, so page scrolling remains uninterrupted.
- Keep legal statements in the shared legal content module aligned with actual demo forms, external purchase links, hosting and visitor analytics; never claim an internal cart or zero technical collection.
- Ground the Blends AI helper in the shared product and FAQ modules through a server-only streamed Responses call; validate its structured answer and render only catalog-approved product links.

- Keep Contact, Returns, Warranty and FAQ in shared CarePage with scoped `.care-page` styles and active local navigation, so support pages stay consistent without changing other editorial pages.

- Add scroll accents only as pointer-transparent heading decoration in PageScrollEffects; exclude product tracks and interactive stages so existing reveals and controls retain their motion.
