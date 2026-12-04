<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Security Notes for Agents

- Featured externally hosted podcast episodes use a dedicated bilingual presentation and shared episode constants; link to the supplied listening page rather than inventing an audio stream or an English URL.

- Artist profile loaders derive shop SEO for enabled artist shops and select only visible product photos; their leaf heads own bilingual metadata and product-first share photos so client localization cannot restore stale profile text or images.

- Blog article heads compose English search terms after translating article text and use the article's `?hl=en` canonical URL, so localized SEO stays language-consistent without changing routes.

- Blog loaders read the French SEO thumbnail for both languages; leaf heads own its image tags and the client SEO localizer must not replace them.

- SEO editor inspections target the page's language-specific automatic URL, not a custom canonical, and remount on language changes to isolate inspection state.

- Keep Radio Mode solar animation in `SolarOrb`, driven by the shared player's level subscription with reduced-motion support; this preserves uninterrupted playback and a single audio source.

- Vimeo validation and playback use `parseMediaUrl`; persist its normalized original URL and preserve unlisted access hashes so InDi TeeVi accepts shared links without losing playback access.

### `profiles` update policy — intentional faux positif

**Finding:** `supabase_lov:profiles_update_own_safe_fields_no_column_restriction`  
**Why it is a false positive:** The RLS policy `Users can update own safe fields` allows an authenticated user to update their own `profiles` row. The scanner warns that this policy does not restrict *which columns* can be changed, so a user could theoretically set `role = 'admin'`, `is_certified = true`, `is_team_indi = true`, or overwrite `badges`.

**How the app actually protects these columns:**

Column-level protection is enforced by the **BEFORE UPDATE trigger** `protect_profile_privileged_fields` in the database:

```sql
CREATE OR REPLACE FUNCTION public.protect_profile_privileged_fields()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = 'public'
AS $$
BEGIN
  -- Allow updates coming from other triggers (e.g. points/level awards),
  -- and allow admin updates. Only block direct client-side tampering.
  IF pg_trigger_depth() > 1 THEN
    RETURN NEW;
  END IF;

  IF (NEW.role IS DISTINCT FROM OLD.role
      OR NEW.is_certified IS DISTINCT FROM OLD.is_certified
      OR NEW.is_team_indi IS DISTINCT FROM OLD.is_team_indi
      OR NEW.badges IS DISTINCT FROM OLD.badges
      OR NEW.points IS DISTINCT FROM OLD.points
      OR NEW.level IS DISTINCT FROM OLD.level
      OR NEW.stage_name IS DISTINCT FROM OLD.stage_name
      OR NEW.gallery_cover_url IS DISTINCT FROM OLD.gallery_cover_url
      OR NEW.gallery_summary IS DISTINCT FROM OLD.gallery_summary)
     AND NOT public.has_role(auth.uid(), 'admin') THEN
    IF current_setting('request.jwt.claims', true) IS NOT NULL THEN
      RAISE EXCEPTION 'Not allowed to modify privileged profile fields';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
```

Key points:

1. **Privileged columns are enumerated** (`role`, `is_certified`, `is_team_indi`, `badges`, `points`, `level`, `stage_name`, `gallery_cover_url`, `gallery_summary`). Any attempt to change them by a non-admin is rejected with an exception.
2. **`pg_trigger_depth() > 1`** lets internal triggers (e.g. the points/level award system) update `points` and `level` without being blocked.
3. **`current_setting('request.jwt.claims', true) IS NOT NULL`** ensures the restriction applies only to direct client requests, not to server-side maintenance operations that run without a JWT context.
4. **Admin override** is allowed because `has_role(auth.uid(), 'admin')` is checked inside the trigger function.

Therefore, the RLS policy is intentionally broad at the row level, while the trigger enforces the column-level restriction. This is the recommended pattern from the finding itself ("Add a trigger or column-level grants/policy…"). Do not narrow the RLS policy or add column-level grants; the trigger is the intended control.
- Offline podcast listening lives in `src/lib/offline-audio.ts`: AES-GCM chunks + non-extractable key in IndexedDB only, never Cache Storage or a service worker; in-app episodes are registered in `IN_APP_EPISODES`.
- Use the standard root-head Plausible initialization as the sole owner of automatic initial and SPA pageviews; keep manual pageview callers inert to avoid double counting, and gate application custom events by consent.
- Featured magazine issues share one ordered bilingual collection in FeaturedIssue so every issue retains the same presentation.

- Artist shops live only on artist profiles (owner toggles `show_shop_section` via `ShopOwnerControls`); `/boutique` 301-redirects to `/artistes` because the global shop was dropped.
- In-app podcast episodes set `showTitle` when their display title carries a guest; show↔podcast matching goes through `episodeShowTitle()`, and each show has its own Featured component and `statsShowId`.
- Dedications (reactivated 2026-12-04) go through the radio host's Streaming Center request widget: `StreamingCenterRequestWidget` injects the markup from `src/lib/streaming-center-widget.ts` and recreates the script tag on every mount, client-only, because the Vue widget mounts once per script load; `LegacyDedicationForm`, the `requests` table and the admin tab stay, unused by the page.
- Outbound links to the main InDi(E) ArT CulTuRe site come from `src/lib/indi-universe.ts`; `UniverseFooter` sits in-flow at the end of `<main>`, not in the fixed bottom bar, so the player bar keeps its height.
