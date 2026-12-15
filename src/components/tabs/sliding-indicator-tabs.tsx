import { useState } from "react";
import { motion } from "motion/react";
export function SlidingIndicatorTabs(){const [active,setActive]=useState(0);const items=["Overview","Signals","Archive"];return <div className="ax-tabs"><div className="ax-tabs__list">{items.map((item,i)=><button key={item} className="ax-tabs__button" aria-selected={active===i} onClick={()=>setActive(i)}>{item}{active===i&&<motion.span layoutId="ax-slide" style={{position:"absolute",inset:0,zIndex:-1,borderRadius:11,background:"#bbf34f"}}/>}</button>)}</div></div>}
