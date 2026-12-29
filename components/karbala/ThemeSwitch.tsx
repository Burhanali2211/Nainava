/**
 * The day and night switch, in the site's own parchment, gold and ink: a gold-edged track with a
 * gold seal that slides from the sun to the crescent.
 *
 * It is drawn from the page's "dark" class rather than from state, so it is already in the right
 * place when a page opens and only moves when pressed.
 */
export default function ThemeSwitch({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  const move = "duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";
  const sun = (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
    </>
  );
  const moon = <path d="M19.5 14.5A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z" />;
  const icon = "h-3.5 w-3.5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={onToggle}
      // The padding gives a finger-sized target around a slim switch
      className="group shrink-0 py-2 -my-2 rounded-full"
    >
      <span className={`relative flex h-[30px] w-[58px] items-center justify-between rounded-full border border-[#D1A954]/80 bg-[#F5EFE6] px-[7px] text-[#8C641E] transition-colors ${move} group-hover:border-[#D1A954] dark:bg-[#14100E] dark:text-[#D1A954]`}>
        {/* Both signs are always on the track, so it is clear what the other side does */}
        <svg aria-hidden viewBox="0 0 24 24" className={`${icon} opacity-60`}>{sun}</svg>
        <svg aria-hidden viewBox="0 0 24 24" className={`${icon} opacity-60`}>{moon}</svg>

        {/* The gold seal */}
        <span
          aria-hidden
          className={`absolute left-[2px] top-[2px] h-6 w-6 rounded-full bg-gradient-to-br from-[#E8C987] via-[#C29A48] to-[#8C641E] text-[#1E1508] shadow-[0_1px_4px_rgba(0,0,0,0.4)] transition-all ${move} group-active:scale-90 dark:translate-x-7`}
        >
          <svg viewBox="0 0 24 24" className={`${icon} absolute inset-0 m-auto transition-all ${move} dark:rotate-90 dark:scale-0 dark:opacity-0`}>{sun}</svg>
          <svg viewBox="0 0 24 24" className={`${icon} absolute inset-0 m-auto -rotate-90 scale-0 opacity-0 fill-current transition-all ${move} dark:rotate-0 dark:scale-100 dark:opacity-100`}>{moon}</svg>
        </span>
      </span>
    </button>
  );
}
