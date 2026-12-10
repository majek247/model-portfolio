'use client';
import { useState, useId } from 'react';
import styles from './JournalEditorial.module.css';
type Option={label:string;price:number};
const naira=(n:number)=>'₦'+n.toLocaleString('en-NG');
export default function PricingCalculator({options}:{options:Option[]}) {
 const [choice,setChoice]=useState(0); const [costs,setCosts]=useState([0,0,0,0,0]); const id=useId();
 const labels=['Studio / location','Talent / styling / makeup','Props / equipment','Travel / logistics','Other fees / applicable taxes'];
 const total=options[choice].price+costs.reduce((a,b)=>a+b,0);
 return <div className={styles.calculator}><p><strong>Build your estimate</strong></p><label htmlFor={id}>Photography package</label><select id={id} value={choice} onChange={e=>setChoice(Number(e.target.value))}>{options.map((o,i)=><option key={o.label} value={i}>{o.label} — {naira(o.price)}</option>)}</select><div className={styles.fields}>{labels.map((label,i)=><label key={label}>{label} (₦)<input type="number" min="0" step="1000" value={costs[i]} onChange={e=>setCosts(old=>old.map((v,j)=>j===i?Math.max(0,Number(e.target.value)||0):v))}/></label>)}</div><div aria-live="polite" className={styles.total}>Estimated total <strong>{naira(total)}</strong></div><p className={styles.note}>Planning estimate only. Add confirmed production and licensing costs; zero means not yet included. This is not a booking quote.</p></div>;
}
