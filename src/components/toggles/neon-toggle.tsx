import { useState } from "react";
export function NeonToggle(){const [on,setOn]=useState(true);return <div className="ax-toggle-demo"><button className="ax-toggle ax-toggle--neon" aria-pressed={on} onClick={()=>setOn(!on)}><span className="ax-toggle__knob"/></button><span>Neon signal</span></div>}
