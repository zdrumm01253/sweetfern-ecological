'use client';

import {useState} from 'react';
import {analysisGroups, analysisMaps} from '@/lib/landscape-analysis';
import {Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle} from '@/components/ui/dialog';

export default function LandscapeAnalysisMaps() {
  const [selected, setSelected] = useState(analysisMaps[0].id);
  const [enlarged, setEnlarged] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const active = analysisMaps.find(map => map.id === selected)!;
  const related = analysisMaps.filter(map => map.group === active.group);
  const image = `/studies/landscape-analysis/${active.id}`;

  return (
    <section className="analysis-atlas" id="analysis-maps" aria-labelledby="atlas-title">
      <div className="atlas-intro">
        <div><p className="eyebrow">TYRINGHAM / LANDSCAPE ASSESSMENT</p><h2 id="atlas-title">One place.<br /><em>Many ways of seeing.</em></h2></div>
        <div><p>Water, soils, canopy, access, and history overlap on the ground. These studies bring the layers together to explain how the landscape works and where design and care can make a difference.</p><p>Explore {analysisMaps.length} maps from a connected site assessment. Each pairs the evidence with its design implications and the questions still to investigate.</p></div>
      </div>

      <div className="atlas-groups" role="group" aria-label="Analysis theme">
        {analysisGroups.map(group => <button type="button" key={group.id} aria-pressed={active.group === group.id} aria-controls="atlas-current-map" onClick={() => setSelected(analysisMaps.find(map => map.group === group.id)!.id)}>{group.label}</button>)}
      </div>
      <div className="atlas-choices" role="group" aria-label="Choose a study map">
        {related.map(map => <button type="button" key={map.id} aria-pressed={selected === map.id} aria-controls="atlas-current-map" onClick={() => setSelected(map.id)}>{map.title}</button>)}
      </div>

      <div id="atlas-current-map" className="atlas-current">
        <div className="atlas-map-heading">
          <div aria-live="polite" aria-atomic="true"><p className="eyebrow">{active.date}</p><h3>{active.title}</h3></div>
          <button type="button" className="line-link" onClick={() => {setZoomed(false);setEnlarged(true);}}>Enlarge map <span aria-hidden="true">↗</span></button>
        </div>
        <figure>
          <button type="button" className="atlas-map-open" aria-label={`Enlarge ${active.title} map`} onClick={() => {setZoomed(false);setEnlarged(true);}}>
            <img key={active.id} src={`${image}.jpg`} alt={active.alt} width={1600} height={active.id === 'existing-trails' ? 1237 : 1036} loading="lazy" />
          </button>
          <figcaption><span>Sweetfern Ecological Design</span><span>{active.sources}</span></figcaption>
        </figure>
        <div className="atlas-reading">
          <div><p className="eyebrow">WHAT THE STUDY REVEALS</p><p>{active.description}</p></div>
          <div><p className="eyebrow">HOW IT INFORMS THE WORK</p><p>{active.implication}</p></div>
        </div>
        <p className="atlas-note"><strong>Reading this map</strong>{active.note}</p>
        {active.group === 'history' && <a className="line-link" href="#historical-references">Read the historical-reference study</a>}
      </div>

      <div className="atlas-footer"><p>Source dates and field verification matter. These examples show how GIS and research guide investigation and design; mapped property lines are approximate.</p><a className="line-link" href="/stewardship/#landscape-assessment">From assessment to ongoing care</a></div>

      <Dialog open={enlarged} onOpenChange={setEnlarged}>
        <DialogContent className="atlas-dialog" showCloseButton={false}>
          <div className="atlas-dialog-toolbar">
            <DialogTitle>{active.title}</DialogTitle>
            <div><button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>{zoomed ? 'Fit map' : 'Zoom in'}</button><DialogClose>Close</DialogClose></div>
          </div>
          <DialogDescription>{zoomed ? 'Scroll across the enlarged map to read its labels and legend.' : 'View the complete layout, or zoom in to read the details.'}</DialogDescription>
          <div key={`${active.id}-${zoomed}`} className={`atlas-dialog-stage${zoomed ? ' is-zoomed' : ''}`} tabIndex={0} role="region" aria-label="Map viewing area">
            <img src={`${image}-large.jpg`} alt={active.alt} />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
