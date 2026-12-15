import { useState } from "react";
export function SegmentedToggle(){const [value,setValue]=useState("Grid");return <div className="ax-toggle-demo"><div className="ax-toggle ax-toggle--segments">{["Grid","List","Flow"].map(item=><button key={item} className="ax-toggle__option" aria-pressed={value===item} onClick={()=>setValue(item)}>{item}</button>)}</div></div>}
