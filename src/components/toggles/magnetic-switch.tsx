import { useState } from "react";
export function MagneticSwitch(){const [on,setOn]=useState(false);return <div className="ax-toggle-demo"><button className="ax-toggle" aria-pressed={on} onClick={()=>setOn(!on)}><span className="ax-toggle__knob"/></button><span>{on?"Magnetic on":"Magnetic off"}</span></div>}
