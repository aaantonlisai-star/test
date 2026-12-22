"use client";
import { useEffect, useRef } from "react";
export function CalculatorFrame({auction,lotId,engine}:{auction:string;lotId:string;engine:"fuel"|"hybrid"|"bev"|"unknown"}) {
  const ref=useRef<HTMLIFrameElement>(null);
  useEffect(()=>{let observer:ResizeObserver|undefined;const frame=ref.current;if(!frame)return;const resize=()=>{try{const doc=frame.contentDocument;if(!doc)return;frame.style.height=Math.max(doc.documentElement.scrollHeight,doc.body.scrollHeight)+"px";}catch{}};const ready=()=>{resize();try{const body=frame.contentDocument?.body;if(body){observer?.disconnect();observer=new ResizeObserver(resize);observer.observe(body)}}catch{}};frame.addEventListener("load",ready);ready();return ()=>{frame.removeEventListener("load",ready);observer?.disconnect()};},[]);
  return <iframe ref={ref} className="calculator-frame" title="Калькулятор стоимости автомобиля" src={`/calculator/?${new URLSearchParams({lotembed:"1",auction,lot:lotId,engine}).toString()}`} />;
}
