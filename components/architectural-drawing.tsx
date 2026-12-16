import { Media } from '@/components/media'
export type JourneyStage='site'|'plan'|'volume'|'material'|'space'
export function ArchitecturalDrawing({stage,animated=false}:{stage:JourneyStage;animated?:boolean}) {
  const show=(...stages:JourneyStage[])=>animated||stages.includes(stage)
  return <div className={`architectural-drawing stage-${stage}${animated?' is-animated':''}`} aria-hidden="true">
    {show('site','volume','material')?<div className="drawing-terrain" data-layer="terrain"><Media asset="terrain" ratio="3 / 2" sizes="(max-width: 700px) 100vw, 65vw" /></div>:null}
    {show('space')?<div className="drawing-photo" data-layer="photo"><Media asset="pavilion" ratio="3 / 2" sizes="(max-width: 700px) 100vw, 65vw" /></div>:null}
    {show('material')?<div className="drawing-material" data-layer="material">
      <div className="material-shadow" data-surface="shadow" />
      {(['ground','stone','glass','timber','roof'] as const).map(surface=><div className={`material-surface material-${surface}`} data-surface={surface} key={surface}><Media asset="pavilion" ratio="3 / 2" sizes="(max-width: 700px) 100vw, 65vw" /></div>)}
      <span className="material-joint joint-roof" /><span className="material-joint joint-ground" />
    </div>:null}
    <svg viewBox="0 0 1536 1024" className="drawing-svg" fill="none">
      {show('site','material')?<g data-layer="topography" className="drawing-topography"><path d="M-40 730C200 580 290 760 510 600S900 640 1100 510s350-90 510-130M-40 790C210 640 310 810 520 660S910 700 1110 570s350-90 510-130M-40 850C200 700 320 870 530 720S920 760 1120 630s350-90 510-130M-40 910C210 760 330 930 540 780S930 820 1130 690s350-90 510-130" /><path className="site-axis" d="M260 650L1260 350M260 350L1260 650" strokeDasharray="8 14"/><circle cx="760" cy="500" r="9" fill="currentColor"/><path d="M760 420v-60m-15 25 15-25 15 25"/><text x="748" y="342">N</text></g>:null}
      {show('plan')?<g data-layer="plan" className="drawing-plan"><path d="M260 350H1260V660H260Z"/><path d="M610 350V660M880 350V660M1100 350V660M610 470H880M1100 470H1260M670 470V540H740V470M1180 470V540H1260"/><path d="M270 360H600V650H270ZM620 360H1250M620 650H1250"/><path className="drawing-dimension" d="M260 720H1260M260 700v40m1000-40v40M200 350V660m-20-310h40m-40 310h40"/><path d="M690 570h125v50H690Zm275-150h70v155h-70Zm220-40h50v45h-50Z" strokeWidth="1"/><text x="665" y="790">PLANTA INTERPRETATIVA · SIN ESCALA</text><text x="380" y="520">ABRIGO</text><text x="680" y="420">ENCUENTRO</text><text x="940" y="620">DESCANSO</text></g>:null}
      {show('volume')?<g data-layer="volume" className="drawing-volume">
        <g data-piece="ground"><path d="M118 635L1377 625L1384 646L594 674L118 650Z" fill="#73786b" fillOpacity=".5"/><path d="M118 650L594 690L1384 659" opacity=".3"/></g>
        <g data-piece="walls"><path d="M118 443L596 467V637L118 635Z" fill="#a49b8d" fillOpacity=".55"/><path d="M596 467L1276 494V626L596 637Z" fill="#73786b" fillOpacity=".18"/><path d="M150 490L560 510M150 525L560 543M150 561L560 576M150 598L560 610M230 450L230 640M355 455L355 642M480 462L480 642" opacity=".3"/></g>
        <g data-piece="screens"><path d="M815 477V633M930 480V632M1070 486V630M1145 490V628" strokeWidth="5"/><path d="M830 477V633M843 478V633M856 478V633M869 479V633M882 479V633M895 479V633M908 480V633" opacity=".45"/></g>
        <g data-piece="roof"><path d="M55 445L218 386L1360 483V500L218 414L55 461Z" fill="#d2cfc5" fillOpacity=".45"/><path d="M218 386L218 414M55 461L1360 500" opacity=".5"/></g>
        <g className="drawing-assembly-guides"><path d="M218 250V440M596 325V700M1276 375V670" strokeDasharray="5 12" opacity=".35"/><text x="250" y="275">CUBIERTA</text><text x="1020" y="730">APOYOS / BASAMENTO</text></g>
      </g>:null}
      {show('material')?<g data-layer="outline" className="drawing-outline"><path data-draw-line d="M55 445L218 386L1360 483V500L218 414L55 461ZM118 443L596 467V637L118 635ZM596 467L1276 494V626L596 637ZM118 635L1377 625L1384 646L594 674L118 650Z" /></g>:null}
      <g className="drawing-compass"><path d="M1400 120v-55m-10 16 10-16 10 16M1370 120h60"/><text x="1392" y="48">N</text></g>
    </svg>
    <span className="drawing-corner corner-tl" /><span className="drawing-corner corner-br" />
  </div>
}
