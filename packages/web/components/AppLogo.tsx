import { cn } from '../lib/utils'

/**
 * The app's mark: the "smile" face the miner hunts for (see `MOUTHS` in core's templates.ts),
 * drawn on the same 8x8 grid a blockie uses, inside a one-cell margin. Eyes at row 2, mouth
 * corners at row 5 dipping to the centre at row 7, mirrored across the middle like every blockie.
 *
 * Fixed colours rather than theme tokens on purpose: a logo should look the same on both themes,
 * and green-on-dark has contrast on either background. Kept in sync with app/icon.svg (favicon).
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
      <rect width="10" height="10" rx="2" fill="#12FF80" />
      <path
        fill="#121312"
        d="M3 3h1v1H3zM6 3h1v1H6zM2 6h1v1H2zM7 6h1v1H7zM3 7h1v1H3zM6 7h1v1H6zM4 8h2v1H4z"
      />
    </svg>
  )
}
