import { Moon, Sun } from "lucide-react";

/**
 * A sliding day and night switch in the style of Xiaomi phones: the round knob carries a sun by
 * day and a moon by night, over a sky that changes with it.
 *
 * It is drawn from the page's "dark" class rather than from state, so it is already in the right
 * place when a page opens and only moves when pressed.
 */
export default function ThemeSwitch({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  const move = "duration-500 ease-[cubic-bezier(0.34,1.45,0.5,1)] motion-reduce:transition-none";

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
      <span className="relative block w-[62px] h-8 rounded-full overflow-hidden bg-[#8FD0FF] dark:bg-[#232A52] shadow-[inset_0_1px_4px_rgba(0,0,0,0.3)] transition-colors duration-500 motion-reduce:transition-none">
        {/* The sky: a cloud by day, stars by night */}
        <span aria-hidden className={`absolute right-2 top-[15px] h-2 w-4 rounded-full bg-white transition-all ${move} dark:translate-y-6 dark:opacity-0`}>
          <span className="absolute -top-1 left-1 h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <span aria-hidden className={`absolute inset-0 -translate-y-6 opacity-0 transition-all ${move} dark:translate-y-0 dark:opacity-100`}>
          <span className="absolute left-2.5 top-2 h-[3px] w-[3px] rounded-full bg-white" />
          <span className="absolute left-5 top-4 h-0.5 w-0.5 rounded-full bg-white" />
          <span className="absolute left-3 top-[22px] h-0.5 w-0.5 rounded-full bg-white/80" />
          <span className="absolute left-[26px] top-2 h-0.5 w-0.5 rounded-full bg-white/70" />
        </span>

        {/* The knob, which stretches a little while pressed */}
        <span
          aria-hidden
          className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.35)] transition-all ${move} group-active:w-7 dark:translate-x-[30px] dark:group-active:translate-x-[26px]`}
        >
          <Sun
            className={`absolute inset-0 m-auto h-4 w-4 fill-[#FFB300] text-[#F59E0B] transition-all ${move} dark:rotate-180 dark:scale-0 dark:opacity-0`}
          />
          <Moon
            className={`absolute inset-0 m-auto h-4 w-4 -rotate-180 scale-0 opacity-0 fill-[#4B55A8] text-[#4B55A8] transition-all ${move} dark:rotate-0 dark:scale-100 dark:opacity-100`}
          />
        </span>
      </span>
    </button>
  );
}
