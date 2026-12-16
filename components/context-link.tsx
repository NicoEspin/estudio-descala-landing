'use client'
export function ContextLink({context,children,className='text-link'}:{context:string;children:React.ReactNode;className?:string}) {
  return <a href={`/?interes=${encodeURIComponent(context)}#contacto`} className={className} onClick={event=>{
    if (event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || location.pathname!=='/') return
    event.preventDefault()
    history.replaceState(null,'',`?interes=${encodeURIComponent(context)}#contacto`)
    window.dispatchEvent(new CustomEvent('descala:contact',{detail:context}))
    const target=document.getElementById('contacto')
    target?.focus({preventScroll:true})
    target?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }}>{children}</a>
}
