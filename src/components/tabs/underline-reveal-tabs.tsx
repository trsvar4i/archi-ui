import { useState } from "react";
export function UnderlineRevealTabs(){const [active,setActive]=useState(0);return <div className="ax-tabs"><div className="ax-tabs__list ax-tabs__list--underline">{["Latest","Popular","Saved"].map((item,i)=><button key={item} className="ax-tabs__button" aria-selected={active===i} onClick={()=>setActive(i)}>{item}</button>)}</div></div>}
