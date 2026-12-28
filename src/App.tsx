import * as styles from "./App.module.css";
import LightBulb from "./LightBulb";
import Menu from "./Menu";
import PageFade from "./PageFade";
import { usePage } from "./router";
import VersionSwitcher from "./VersionSwitcher";

export default function App() {
  const page = usePage();
  return (
    <div className={styles.app}>
      <PageFade page={page} />
      <LightBulb />
      <VersionSwitcher />
      <Menu currentPath={page.path} />
    </div>
  );
}
