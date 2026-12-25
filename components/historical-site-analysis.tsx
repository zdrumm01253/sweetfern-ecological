const studies = [
  {
    title: 'A foundation in the landform.',
    image: 'red-shop',
    alt: 'Lidar detail of the Red Shop foundation and lower dam, with documented features in red and an inferred pipe alignment in purple.',
    status: 'Documented + interpreted',
    text: 'The historic-feature study relates the recorded Red Shop foundation to a straight wall visible in the terrain. The lower dam and a recorded water connection help explain how the ravine once supported a working landscape.',
    question: 'The pipe alignment is inferred, and part of the lower wall may be road retaining work. These distinctions guide what to examine on site.',
  },
  {
    title: 'Water leaves a lasting trace.',
    image: 'upper-dam',
    alt: 'Lidar detail showing a probable upper dam in orange, a nearby lane and search area in blue, and the hollow behind the bank.',
    status: 'Probable · field check pending',
    text: 'A bank and hollow farther up the ravine may correspond to one of the additional dams described in the historic record. The adjacent lane offers another clue to how water and access were organized.',
    question: 'A road crossing or culvert is another possible explanation. Stonework, outlets, and ground conditions need to be checked before assigning a historic function.',
  },
  {
    title: 'A route worth understanding.',
    image: 'upper-ravine',
    alt: 'Lidar detail of a probable breached dam in orange and a possible track running beside it in blue.',
    status: 'Probable + terrain evidence',
    text: 'A higher bank cut by the stream is another probable dam. A straight trace beside it could be an old route, but terrain alone does not establish its purpose or age.',
    question: 'The trail assessment carries this uncertainty forward: investigate the ground before reopening a route or bringing equipment into the ravine.',
  },
];

export default function HistoricalSiteAnalysis() {
  return (
    <section className="history-study" id="historical-references" aria-labelledby="history-title">
      <header className="history-intro">
        <div>
          <p className="eyebrow">SITE ANALYSIS / HISTORICAL REFERENCES</p>
          <h2 id="history-title">Read the past.<br /><em>Design with the land.</em></h2>
        </div>
        <div className="history-intro-copy">
          <p>Old lanes, stone walls, drainage channels, and former gardens are part of a property’s present-day ecology. Understanding how they came to be helps explain the land we work with now.</p>
          <p>Historical research sits alongside wetlands, water movement, existing and proposed trails, canopy, and habitat analysis. Together, these layers inform what to retain, where to intervene, and how to care for the landscape over time.</p>
        </div>
      </header>

      <div className="history-method" aria-label="From historical reference to design">
        <article><span className="eyebrow">01 / RESEARCH</span><h3>Look back.</h3><p>Compare historic maps, inventories, written accounts, and past land uses. Ask what each source actually establishes—and what it leaves unresolved.</p></article>
        <article><span className="eyebrow">02 / READ THE TERRAIN</span><h3>Connect the layers.</h3><p>Read lidar-derived landform alongside water, vegetation, and circulation. A subtle bank or hollow may reveal a relationship that is difficult to see beneath the canopy.</p></article>
        <article><span className="eyebrow">03 / GROUND THE DESIGN</span><h3>Check, then respond.</h3><p>Use field observations to test the interpretation. Let the evidence guide routes, planting, drainage, and protection of features that give the site its character.</p></article>
      </div>

      <div className="history-case-heading">
        <div><p className="eyebrow">TYRINGHAM / A SHAKER WORKING LANDSCAPE</p><h3>From historic record<br />to questions on the ground.</h3></div>
        <p>A December 2026 study compares Shaker settlement records with April 2024 lidar. A foundation, possible dams, and traces of old lanes reveal how the history of water and work can inform contemporary site assessment.</p>
      </div>
      <p className="history-study-status">Desk-based assessment · These interpretations have not yet been field verified.</p>

      <div className="history-evidence-grid">
        {studies.map(study => (
          <figure key={study.image}>
            <img src={`/studies/historic-landscape/${study.image}.png`} alt={study.alt} width={1000} height={955} loading="lazy" />
            <figcaption>
              <p className="eyebrow">{study.status}</p>
              <h4>{study.title}</h4>
              <p>{study.text}</p>
              <p className="history-open-question">{study.question}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="history-map-key" aria-label="Lidar study legend">
        <span><i className="history-key-documented" aria-hidden="true" />Documented + seen in lidar</span>
        <span><i className="history-key-probable" aria-hidden="true" />Probable</span>
        <span><i className="history-key-possible" aria-hidden="true" />Terrain evidence only</span>
        <span><i className="history-key-inferred" aria-hidden="true" />Inferred position</span>
      </div>
      <p className="history-map-note">Details from the historic-feature study · USGS lidar, April 2024. Labels correspond to the study’s feature inventory. Mapped interpretations guide investigation; they do not establish a feature’s age or condition.</p>

      <div className="history-design">
        <div className="history-design-heading"><p className="eyebrow">WHAT THIS CHANGES IN THE DESIGN</p><h3>History becomes<br /><em>a practical design layer.</em></h3></div>
        <div className="history-design-grid">
          <article><h4>Locate paths with care.</h4><p>An old lane can offer a useful alignment, but reuse depends on grade, drainage, habitat, and historic features. In this study, a gentler field-edge lane emerged as a candidate to investigate, while routes beside possible dams need further review.</p></article>
          <article><h4>Understand inherited water systems.</h4><p>Ditches, impoundments, and former outlets may still influence how water moves. Read these traces with current hydrology and wetland conditions before changing drainage or shaping new planting areas.</p></article>
          <article><h4>Retain the landscape’s character.</h4><p>Former orchards, field edges, and stonework can inform garden structure and stewardship. Preserve meaningful traces while allowing planting, habitat, and access to respond to present-day conditions.</p></article>
        </div>
      </div>

      <details className="history-sources">
        <summary>Study basis &amp; next steps</summary>
        <div>
          <p>Prepared from the supplied historic-feature assessment dated December 23, 2026, its companion lidar feature maps, and the existing-trails assessment dated December 24, 2026.</p>
          <p>The historic study draws on the 1987 Tyringham Shaker Settlement Historic District nomination, published Shaker histories, state historic inventory data, historic USGS maps, and April 2024 USGS lidar. The trail study adds recent aerial observations and route analysis.</p>
          <p>Features are distinguished as documented, probable, terrain-only, or inferred. Historic associations and route conditions remain subject to field review. Later construction, erosion, and stone moving can obscure or alter earlier traces. The next step is to document conditions on the ground before design work proceeds around these features.</p>
        </div>
      </details>
      <a className="line-link" href="/contact/">Discuss your property’s history and possibilities</a>
    </section>
  );
}
