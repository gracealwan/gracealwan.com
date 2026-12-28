import * as styles from "./App.module.css";
import DiveArrow from "./DiveArrow";
import LightBulb from "./LightBulb";
import Pool from "./Pool";
import Title, { TITLE_ENTRANCE_STEPS } from "./Title";
import Toast from "./Toast";
import VersionSwitcher from "./VersionSwitcher";

const UNDER_CONSTRUCTION_TOAST_ID = "under-construction-toast";

export default function App() {
  return (
    <div
      className={styles.app}
      style={{ "--title-entrance-steps": TITLE_ENTRANCE_STEPS }}
    >
      <Title />
      {/* Lowercase attributes: React 18 has no popover support and passes these through as-is. */}
      <button
        type="button"
        className={styles.cta}
        popovertarget={UNDER_CONSTRUCTION_TOAST_ID}
        popovertargetaction="show"
      >
        Let’s dive in
        <DiveArrow className={styles.arrow} />
      </button>
      <Pool />
      <LightBulb />
      <VersionSwitcher />
      <Toast id={UNDER_CONSTRUCTION_TOAST_ID} message="Under construction!" />
    </div>
  );
}
