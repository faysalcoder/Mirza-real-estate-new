// Where Cloudflare Turnstile mounts (spec 7.1, plan Global Constraints). Empty until Plan 3 adds the site key,
// the widget script and the server-side token check in submitLead; until then it renders nothing visible.
export function TurnstileSlot() {
  return <div data-turnstile-slot className="mt-4 empty:hidden" />;
}
