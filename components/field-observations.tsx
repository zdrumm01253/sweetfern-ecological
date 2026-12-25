type FieldView = {
  image: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  title: string;
  text: string;
};

const analysisViews: FieldView[] = [
  {
    image: 'pond-landform', width: 2400, height: 564,
    alt: 'A pond bordered by woodland, planted slopes, and stone paths in autumn',
    label: 'WATER + LANDFORM', title: 'Read the relationships.',
    text: 'Pond, banks, woodland, and paths are considered together. Field assessment looks at how water meets the land, where routes cross changes in grade, and which existing features should guide the design.',
  },
  {
    image: 'woodland-slope', width: 1800, height: 1350,
    alt: 'Autumn sunlight crossing a wooded slope with leaf litter and low vegetation',
    label: 'CANOPY + TERRAIN', title: 'Walk the slope.',
    text: 'Walking the ground brings scale to lidar and canopy studies. Changes in grade, tree spacing, understory, and footing help refine access routes and identify areas for closer investigation.',
  },
  {
    image: 'pond-edge', width: 1800, height: 1350,
    alt: 'Standing vegetation around a pond, with evergreen woodland beyond',
    label: 'WATER + VEGETATION', title: 'Follow the water’s edge.',
    text: 'Vegetation transitions, bank conditions, and seasonal water levels add context to mapped water and wetlands. These observations guide where more detailed assessment is needed.',
  },
  {
    image: 'vegetation-structure', width: 1800, height: 1350,
    alt: 'Dense shrub and climbing growth surrounded by grasses on an open hillside',
    label: 'VEGETATION + COMPETITION', title: 'Look closely at what is growing.',
    text: 'Dense growth calls for a closer reading. Field surveys identify the plants present, their condition, and how they interact before deciding what to retain, release, or manage. Those observations give vegetation mapping a practical basis.',
  },
  {
    image: 'soil-and-bedrock', width: 1800, height: 1350,
    alt: 'An exposed rock outcrop beside bare soil and stone steps on a hillside during site work',
    label: 'SOIL + EXISTING ROCK', title: 'Work with the ground.',
    text: 'Site work can expose rock and changes in ground conditions that mapping alone cannot resolve. Recording these features helps refine grading, planting areas, and routes as the landscape takes shape.',
  },
];

const stewardshipViews: FieldView[] = [
  {
    image: 'summer-meadow', width: 1800, height: 1350,
    alt: 'Yellow, pink, and white summer flowers among meadow grasses, with woodland and hills beyond',
    label: 'SUMMER + ESTABLISHMENT', title: 'Follow the meadow as it grows.',
    text: 'Summer visits reveal where flowering plants are establishing, where grasses are thickening, and where gaps or competition need attention. These observations guide selective care and the timing of the next intervention.',
  },
  {
    image: 'meadow-management', width: 1800, height: 1350,
    alt: 'Curving mowing patterns on an open hillside framed by autumn trees and wooded hills',
    label: 'MEADOWS + ACCESS', title: 'Mow with a purpose.',
    text: 'Mowing patterns shape access, views, and the transition between open ground and woodland. Timing and extent can be adjusted to balance use with the needs of the meadow and its wildlife.',
  },
  {
    image: 'seed-heads', width: 1080, height: 1440,
    alt: 'An open milkweed pod releasing silky seeds among standing meadow plants',
    label: 'SEED + REGENERATION', title: 'Leave room for the next season.',
    text: 'Seed heads and standing stems are part of the landscape’s seasonal cycle. Observing when plants set and release seed helps guide selective cutting, regeneration, and habitat care.',
  },
  {
    image: 'winter-structure', width: 1080, height: 1440,
    alt: 'Red stems, standing seed heads, and bare trees rising from a snow-covered garden',
    label: 'WINTER + CONTINUITY', title: 'Care beyond the growing season.',
    text: 'Winter reveals the structure of trees, shrubs, and retained stems. Seasonal visits help assess what to leave standing, where to intervene, and how the garden will carry into spring.',
  },
];

export default function FieldObservations({ context }: { context: 'analysis' | 'stewardship' }) {
  const isAnalysis = context === 'analysis';
  const views = isAnalysis ? analysisViews : stewardshipViews;
  const id = isAnalysis ? 'field-observations' : 'seasonal-stewardship';

  return (
    <section className={`field-observations field-observations--${context}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="field-observations-intro">
        <div>
          <p className="eyebrow">{isAnalysis ? 'FIELD RESEARCH / READING EXISTING CONDITIONS' : 'STEWARDSHIP / A SEASONAL PRACTICE'}</p>
          <h2 id={`${id}-title`}>{isAnalysis ? <>From the map.<br /><em>To the ground.</em></> : <>Care through<br /><em>the seasons.</em></>}</h2>
        </div>
        <p>{isAnalysis
          ? 'A terrain model becomes more useful when it is read alongside the landscape itself. Site walks connect slope, water, vegetation, and access with the patterns found through GIS and historical research.'
          : 'A care plan extends beyond the growing season. Repeat visits reveal when to mow, what to retain, and where to adjust—working with the changing character of meadows, gardens, and woodland edges.'}</p>
      </div>
      <div className="field-observations-grid">
        {views.map(view => (
          <figure key={view.image} className={view.image === 'summer-meadow' ? 'field-observations-feature' : undefined}>
            <img
              src={`/images/field-observations/${view.image}.webp`}
              srcSet={`/images/field-observations/${view.image}-small.webp 640w, /images/field-observations/${view.image}.webp ${view.width}w`}
              sizes={view.image === 'pond-landform' || view.image === 'summer-meadow' ? '88vw' : isAnalysis ? '(max-width: 700px) 88vw, 43vw' : '(max-width: 700px) 88vw, 28vw'}
              width={view.width}
              height={view.height}
              alt={view.alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <p className="eyebrow">{view.label}</p>
              <h3>{view.title}</h3>
              <p>{view.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <a className="line-link" href={isAnalysis ? '#analysis-maps' : '/landscape-design/site-analysis/#field-observations'}>
        {isAnalysis ? 'Explore the assessment maps' : 'Connect field observations with site analysis'}
      </a>
    </section>
  );
}
