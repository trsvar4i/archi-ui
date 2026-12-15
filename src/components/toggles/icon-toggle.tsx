import { useState } from "react";
export function IconToggle(){const [on,setOn]=useState(false);return <div className="ax-toggle-demo"><button className="ax-toggle ax-toggle--icon" aria-label="Toggle favorite" aria-pressed={on} onClick={()=>setOn(!on)}><span className="ax-toggle__knob">{on?"★":"☆"}</span></button></div>}
