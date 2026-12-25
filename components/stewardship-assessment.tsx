const methods = [
  {
    label: '01 / LIDAR + LANDFORM',
    title: 'Understand the ground.',
    text: 'State and locally obtained lidar data, together with public USGS elevation data where available, support a detailed reading of the landscape. Ground-surface models, shaded terrain, contours, and slope analysis help reveal subtle banks, hollows, old lanes, and drainage patterns beneath the canopy. These clues inform route selection, erosion assessment, and where to investigate water movement.',
  },
  {
    label: '02 / GIS + SHARED DATA',
    title: 'See the relationships.',
    text: 'A geographic information system (GIS) brings terrain together with soils, mapped wetlands and streams, habitat, vegetation, and parcel context. State sources such as MassGIS, local mapping, aerial imagery, drone surveys, and existing plans contribute different pieces. Comparing dates helps distinguish established features from recent change; comparing layers reveals where access, restoration, and habitat priorities overlap.',
  },
  {
    label: '03 / FIELD RESEARCH',
    title: 'Test the interpretation.',
    text: 'Desktop findings guide what to look for on the ground. Walking routes, recording plants and habitat, checking crossings, and observing wet areas, erosion, and seasonal water conditions can confirm or revise the map. Georeferenced observations create a baseline for repeat visits, so management responds to what is actually happening on the site.',
  },
  {
    label: '04 / HISTORICAL RESEARCH',
    title: 'Understand what came before.',
    text: 'Historic maps, inventories, written accounts, and records of earlier land use help explain old field edges, stonework, foundations, and water systems. Read alongside lidar and field evidence, these sources can reveal opportunities to reuse a route or retain a meaningful feature. Documented history, probable interpretations, and unanswered questions remain distinct.',
  },
];

export default function StewardshipAssessment() {
  return (
    <section className="stewardship-assessment" id="landscape-assessment" aria-labelledby="assessment-title">
      <div className="assessment-intro">
        <div>
          <p className="eyebrow">LANDSCAPE ASSESSMENT / THE BASIS FOR CARE</p>
          <h2 id="assessment-title">Read the land.<br /><em>Plan its care.</em></h2>
        </div>
        <div>
          <p>Good stewardship begins with a deeper understanding of a place. Sweetfern brings lidar, GIS mapping, field research, and historical research together to assess how a landscape works, how it has changed, and what it needs next.</p>
          <p>Each source contributes a different view. Together, they help set priorities for habitat, access, restoration, and long-term care—from a single wet crossing to the larger pattern of woods, meadows, and water.</p>
        </div>
      </div>

      <div className="assessment-methods">
        {methods.map(method => (
          <article key={method.label}>
            <p className="eyebrow">{method.label}</p>
            <h3>{method.title}</h3>
            <p>{method.text}</p>
          </article>
        ))}
      </div>

      <div className="assessment-connections">
        <div><p className="eyebrow">CONNECTED STUDIES</p><h3>Many layers.<br /><em>One landscape.</em></h3></div>
        <div>
          <p>Wetland and water assessment informs planting and protection. Existing and proposed trail studies connect access with grade, drainage, and habitat. Canopy analysis considers cover, gaps, and woodland structure where suitable data is available. Historical research adds the longer view.</p>
          <p className="assessment-source-note">Data is read with its date, resolution, and coverage in mind. Mapped conditions guide investigation; field verification and specialist assessment refine decisions where needed. Repeat observations then help track change and adjust the care plan.</p>
          <div className="analysis-jump-links"><a className="line-link" href="/landscape-design/site-analysis/#analysis-maps">Explore the landscape assessment maps</a><a className="line-link" href="/landscape-design/site-analysis/#historical-references">Explore historical references</a></div>
        </div>
      </div>
    </section>
  );
}
