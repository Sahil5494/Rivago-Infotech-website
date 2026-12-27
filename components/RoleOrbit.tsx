import type { CSSProperties } from "react";
import RoleIcon from "./RoleIcon";

/* The closing card's picture: the page's roles going slowly round the
 * client's team, the way the evaluation circle has seven criteria round the hire.
 * Decoration only. The rings turn and each icon turns back, so it stays
 * upright; with reduced motion nothing moves. */
const RINGS = [{ r: 130, from: 30 }, { r: 216, from: 0 }];

/* `icons`: RoleIcon names, the inner ring's and the outer ring's. */
export default function RoleOrbit({ icons }: { icons: readonly [string[], string[]] }) {
  return (
    <div className="orbit" aria-hidden="true">
      <span className="orbit-c">Your team</span>
      {RINGS.map((ring, k) => (
        <div className={`orbit-r o${k}`} style={{ "--r": `${ring.r}px` } as CSSProperties} key={ring.r}>
          {icons[k].map((name, i) => {
            const a = ((ring.from + (i / icons[k].length) * 360) * Math.PI) / 180;
            return (
              <span className="orbit-n" style={{ "--x": Math.sin(a).toFixed(4), "--y": (-Math.cos(a)).toFixed(4) } as CSSProperties} key={name}>
                <span><RoleIcon name={name} /></span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
