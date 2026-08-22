import { Bolt, HeartHandshake, LockKeyhole, RefreshCw } from "lucide-react";
import content from "../../data/content.json";
const icons = [Bolt, LockKeyhole, RefreshCw, HeartHandshake];
export function FeatureGrid() {
  return (
    <div className="features-grid">
      {content.features.map(({ title, text }, index) => {
        const Icon = icons[index];
        return (
          <div className="feature-item" key={title}>
            <Icon size={25} />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        );
      })}
    </div>
  );
}
