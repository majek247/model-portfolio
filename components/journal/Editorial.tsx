import Image from 'next/image';
import styles from './JournalEditorial.module.css';
export function Figure({src,alt,caption}:{src:string;alt:string;caption:string}) {return <figure className="post-figure"><Image src={src} alt={alt} width={1200} height={800} sizes="(max-width:900px) 100vw, 900px" style={{width:'100%',height:'auto'}}/><figcaption className="post-caption">{caption}</figcaption></figure>}
export function ArticleCTA({href,label}:{href:string;label:string}) {return <div className={styles.cta}><a href={href}>{label} ↗</a></div>}
