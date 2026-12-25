export const analysisGroups = [
  {id: 'water', label: 'Water + wetlands'},
  {id: 'habitat', label: 'Habitat'},
  {id: 'ground', label: 'Soils + terrain'},
  {id: 'canopy', label: 'Canopy'},
  {id: 'access', label: 'Trails + meadows'},
  {id: 'history', label: 'History'},
] as const;

type AnalysisGroup = typeof analysisGroups[number]['id'];
export type AnalysisMap = {
  id: string;
  group: AnalysisGroup;
  title: string;
  date: string;
  description: string;
  implication: string;
  note: string;
  sources: string;
  alt: string;
};

export const analysisMaps: AnalysisMap[] = [
  {
    id: 'wetlands', group: 'water', title: 'Wetlands & water', date: 'State resource mapping',
    description: 'Ponds, streams, marshes, and wooded wetlands form a connected water landscape. Reading these mapped resources together brings the relationship between upland gardens and the lower brook corridor into view.',
    implication: 'Locate areas needing closer wetland investigation early, and consider water and surrounding habitat when planning planting, access, and restoration.',
    note: 'The wetland layer is state mapping, and the flood layer comes from older FEMA paper maps. Site boundaries and wetland edges require field verification; this is a planning study.',
    sources: 'MassGIS · MassDEP · FEMA Q3 · USGS',
    alt: 'Wetlands and water layout showing ponds, wetland types, streams, mapped buffers, and an older flood-zone layer within the study landscape.',
  },
  {
    id: 'drainage', group: 'water', title: 'Drainage & crossings', date: 'April 2024 lidar',
    description: 'The terrain model traces potential surface-flow paths and low spots where water may collect. Different line weights distinguish smaller contributing areas from larger channels, while marked road crossings identify places to investigate.',
    implication: 'Use the model to focus field visits on crossings, wet hollows, and possible erosion points before choosing routes or changing drainage.',
    note: 'Flow paths are modeled. Culverts and buried drains are not represented in the terrain, so actual connections and water movement must be checked on site.',
    sources: 'MassGIS · USGS lidar',
    alt: 'Drainage layout with blue modeled flow paths, shaded low spots, and orange road-crossing markers over lidar terrain.',
  },
  {
    id: 'low-ground', group: 'water', title: 'Low ground near Hop Brook', date: 'Relative terrain height',
    description: 'Ground height above the nearby brook surface reveals the low-lying meadow in relation to the watercourse. The route overlay makes it possible to examine proposed access alongside subtle changes in elevation.',
    implication: 'Identify low sections to inspect for seasonal wetness and consider how route location and mowing respond to ground conditions.',
    note: 'This is a relative-height study, not a flood map or a prediction of flood depth. Field observations are needed to understand when and where the ground is wet.',
    sources: 'MassGIS · USGS · meadow route plan',
    alt: 'Hop Brook relative-height layout with blue elevation bands, modeled channels, and yellow proposed meadow routes.',
  },
  {
    id: 'habitat', group: 'habitat', title: 'Habitat connections', date: 'State habitat layers',
    description: 'Priority Habitat, mapped natural communities, and BioMap forest, wetland, and aquatic cores place the property within a wider ecological setting. The layers reveal relationships that extend beyond the study boundary.',
    implication: 'Consider connected habitat when setting management priorities, choosing access routes, and deciding where restoration can support existing ecological value.',
    note: 'These are mapped planning layers. They guide further ecological investigation and project review; they do not establish the presence or absence of a species on the ground.',
    sources: 'MassGIS · NHESP · BioMap · USGS',
    alt: 'Habitat layout showing Priority Habitat hatching, natural communities, and forest, wetland, and aquatic core areas.',
  },
  {
    id: 'soils', group: 'ground', title: 'Soils & landform', date: 'Soil survey + 2024 lidar',
    description: 'NRCS soil units are read over the lidar terrain and ten-foot contours. Stony upland slopes and lower silt-loam areas show why one approach to planting, access, or care will not suit the whole property.',
    implication: 'Match proposed uses to the ground, and target soil observations where slope, drainage, or mapped soil conditions suggest a change in approach.',
    note: 'Soil survey units describe broader patterns. Local soil depth, texture, compaction, and wetness need to be checked before detailed design.',
    sources: 'NRCS soil survey · MassGIS · USGS lidar',
    alt: 'Soil survey layout with colored soil units and ten-foot contours over the lidar landform.',
  },
  {
    id: 'terrain', group: 'ground', title: 'Reading the bare ground', date: 'April 2024 lidar',
    description: 'A terrain view makes the underlying landform easier to read beneath woodland cover. Ravines, banks, hollows, and traces of earlier use become starting points for a closer investigation.',
    implication: 'Study possible alignments and drainage relationships before walking the site, then compare the terrain clues with actual surface conditions.',
    note: 'The model records the land at the time of collection. Later earthwork and features too subtle to register may be absent, and terrain alone cannot establish a feature’s purpose.',
    sources: 'MassGIS · USGS lidar, April 2024',
    alt: 'Unannotated lidar terrain layout showing the study boundary across wooded slopes, ravines, and the lower meadow.',
  },
  {
    id: 'canopy-height', group: 'canopy', title: 'Canopy height', date: 'April 2024 lidar',
    description: 'Vegetation-height classes distinguish open ground, shrubs, and taller canopy. Read across the whole landscape, they describe the pattern of meadow, woodland, edges, and gaps.',
    implication: 'Use vegetation structure to frame field surveys and consider where to retain canopy, support regeneration, or maintain an open landscape.',
    note: 'Height is a measure of structure, not a tree-health assessment or species inventory. The map reflects the April 2024 data collection.',
    sources: 'MassGIS · USGS lidar',
    alt: 'Canopy-height layout with six classes from open ground under 1.5 feet to canopy over 90 feet.',
  },
  {
    id: 'canopy-change', group: 'canopy', title: 'Canopy change', date: '2015–2024 comparison',
    description: 'Comparing two lidar collections highlights areas of lower and higher measured canopy. These patterns help focus questions about disturbance, growth, and changes in landscape structure.',
    implication: 'Prioritize areas for ground review and compare findings with site history before drawing conclusions about canopy loss or recovery.',
    note: 'Some apparent gain may reflect denser 2024 sampling. The map shows measured differences; it does not by itself establish their cause.',
    sources: 'MassGIS · USGS lidar, 2015 and 2024',
    alt: 'Canopy-change layout with pink areas of lower measured canopy and green areas of higher measured canopy between 2015 and 2024.',
  },
  {
    id: 'evergreen-canopy', group: 'canopy', title: 'Evergreen canopy', date: 'Spring 2025 aerial survey',
    description: 'A first interpretation of leaf-off imagery separates likely evergreen canopy from leafless cover. It adds a seasonal perspective to the height and change studies.',
    implication: 'Guide field observations of woodland composition and consider the role of evergreen cover within the larger planting and habitat strategy.',
    note: 'This interpretation has not been field checked. Leafless cover may be deciduous or dead; the map cannot distinguish those conditions on its own.',
    sources: 'Spring 2025 aerial imagery · MassGIS · USGS',
    alt: 'Evergreen-canopy layout with likely evergreen cover in green and leafless canopy in tan.',
  },
  {
    id: 'existing-trails', group: 'access', title: 'Existing trails & old lanes', date: 'December 2026 trail assessment',
    description: 'The route inventory distinguishes tracks appearing in use, old lanes visible in lidar, paths that have grown in, and possible tracks that may instead be drainage lines.',
    implication: 'Look for opportunities to reconnect existing routes while checking grade, crossings, erosion, and historic features before reopening them.',
    note: 'Routes are approximate and have not been field verified. The blue meadow route is the earlier December 2 proposal; use the revised meadow plan for the updated pipeline setback.',
    sources: '2024 lidar · 2025 aerial imagery · supplied existing-trails assessment',
    alt: 'Trail inventory showing routes appearing in use, historic lanes, grown-in paths, uncertain tracks, and the earlier Hop Brook meadow proposal.',
  },
  {
    id: 'meadow-plan', group: 'access', title: 'Meadow access & mowing', date: 'Revised December 23, 2026',
    description: 'The revised meadow plan connects a proposed mown route with small openings while identifying a break in mowing at the approximate pipeline corridor. Brook buffers provide additional context for the route.',
    implication: 'Coordinate access and meadow care with wet ground, habitat, and utility constraints, keeping the proposed route distinct from work already completed.',
    note: 'This is the corrected proposal. The utility alignment is approximate, and the proposed setback requires confirmation before work. Map lines and buffers are planning references.',
    sources: 'December 2 route plan, revised December 23 · MassGIS · USGS',
    alt: 'Corrected mowing layout with yellow proposed paths, hatched openings, a red no-mowing corridor, and blue brook buffers.',
  },
  {
    id: 'historic-maps', group: 'history', title: 'Earlier maps, present questions', date: 'USGS maps, 1945–1946',
    description: 'Historic topographic maps and state inventory points place today’s landscape alongside earlier roads, settlement patterns, and land uses.',
    implication: 'Use the older record to frame questions about what persists and what has changed, then compare it with lidar and field evidence.',
    note: 'Historic mapping can be displaced by a hundred feet or more. It provides context rather than a precise location for work on the ground.',
    sources: 'USGS historic maps · MassGIS historic inventory',
    alt: '1945 and 1946 USGS mapping with the study boundary and state historic-inventory locations overlaid.',
  },
  {
    id: 'historic-features', group: 'history', title: 'Historic traces in the terrain', date: 'Historical records + 2024 lidar',
    description: 'Records of the Shaker working landscape are compared with foundations, possible water systems, and route traces in the terrain. Different colors keep documented, probable, possible, and inferred features distinct.',
    implication: 'Identify features to investigate before changing routes or drainage, and consider how earlier land uses can inform the character of new work.',
    note: 'These interpretations have not been field checked. Read the detailed historical-reference study below for the evidence and questions behind selected features.',
    sources: '1987 National Register nomination · Myers · Paterwic · MassGIS · USGS',
    alt: 'Historic-feature layout with evidence categories over lidar, showing possible dams, old lanes, former field edges, and recorded Shaker features.',
  },
];
