import * as styles from "./App.module.css";
import Home from "./Home";
import LightBulb from "./LightBulb";
import Menu from "./Menu";
import { usePage } from "./router";
import UnderConstruction from "./UnderConstruction";
import VersionSwitcher from "./VersionSwitcher";

export default function App() {
  const { path, name } = usePage();
  return (
    <div className={styles.app}>
      {path === "/" ? <Home /> : <UnderConstruction title={name} />}
      <LightBulb />
      <VersionSwitcher />
      <Menu currentPath={path} />
    </div>
  );
}
