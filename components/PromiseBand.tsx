import { promises } from "@/lib/content";
import Icon from "@/components/Icon";

export default function PromiseBand() {
  const row = promises.map((p) => (
    <span key={p} className="band-item">
      {p}
      <Icon name="shield" className="band-mark" />
    </span>
  ));
  return (
    <div className="band" aria-label={promises.join("، ")}>
      <div className="band-track" aria-hidden="true">
        <div className="band-row">{row}</div>
        <div className="band-row">{row}</div>
      </div>
    </div>
  );
}
