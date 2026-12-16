import Image from 'next/image'
import type { CSSProperties } from 'react'
import { assets, type AssetName } from '@/content/assets'

export function Media({asset,sizes='100vw',ratio='3 / 2',priority=false,className='',parallax=0,transitionName}:{asset:AssetName;sizes?:string;ratio?:string;priority?:boolean;className?:string;parallax?:number;transitionName?:string}) {
  const item=assets[asset]
  return <div className={`media-window ${className}`} data-parallax={parallax || undefined} style={{aspectRatio:ratio,'--focal':item.focal,'--focal-mobile':item.mobileFocal,viewTransitionName:transitionName} as CSSProperties}>
    <div className="media-parallax"><div className="media-hover"><Image src={`/images/v2/${asset}.webp`} alt={item.alt} fill sizes={sizes} preload={priority} /></div></div>
  </div>
}

export function MediaNote({children}:{children:React.ReactNode}) {return <figcaption className="media-note">{children}</figcaption>}
