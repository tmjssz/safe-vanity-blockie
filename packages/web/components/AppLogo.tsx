import { cn } from '../lib/utils'

/**
 * The app's mark: the "smile" face the miner hunts for (see `MOUTHS` in core's templates.ts),
 * drawn on the same 8x8 grid a blockie uses, inside a one-cell margin. Eyes at row 2, mouth
 * corners at row 5 dipping to the centre at row 7, mirrored across the middle like every blockie.
 *
 * Drawn in the theme's own tokens, so it inverts with the theme the way the primary button does:
 * a dark tile with light pixels in light mode, the reverse in dark mode. Kept in sync with
 * app/icon.svg (the favicon), which follows the OS colour scheme instead.
 *
 * Decorative: it always sits beside the app name, which already says what it is.
 */
export function AppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      data-slot="app-logo"
      className={cn('size-7 shrink-0', className)}
    >
      <rect width="10" height="10" rx="2" className="fill-foreground" />
      <path
        className="fill-background"
        d="M3 3h1v1H3zM6 3h1v1H6zM2 6h1v1H2zM7 6h1v1H7zM3 7h1v1H3zM6 7h1v1H6zM4 8h2v1H4z"
      />
    </svg>
  )
}
