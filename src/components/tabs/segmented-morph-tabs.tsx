import { useState } from "react";
import { motion } from "motion/react";
export function SegmentedMorphTabs(){const [active,setActive]=useState("Build");return <div className="ax-tabs"><div className="ax-tabs__list">{["Build","Test","Ship"].map(item=><button key={item} className="ax-tabs__button" aria-selected={active===item} onClick={()=>setActive(item)}>{active===item&&<motion.span layoutId="ax-segment" style={{position:"absolute",inset:0,zIndex:-1,borderRadius:11,background:"#6c78ff"}}/>}{item}</button>)}</div></div>}
