import { useState } from "react";
export function ScrollableTabs(){const [active,setActive]=useState(1);return <div className="ax-tabs"><div className="ax-tabs__list">{["Intro","Components","Interactions","Accessibility","Performance","Notes"].map((item,i)=><button key={item} className="ax-tabs__button" aria-selected={active===i} onClick={()=>setActive(i)}>{item}</button>)}</div></div>}
