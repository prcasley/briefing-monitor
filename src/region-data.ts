/**
 * Mirrored region/keyword data from Woodmont Industrial News Briefing.
 * Keep in sync with: Woodmont-Industrial-News-Briefing/src/shared/region-data.ts
 */

export const TARGET_REGIONS = [
    ', NJ', ' NJ ', 'NJ ', 'NEW JERSEY', 'PENNSYLVANIA', ', PA ', ' PA ',
    ', FL', ' FL ', 'FLORIDA',
    'PHILADELPHIA', 'NEWARK', 'JERSEY CITY', 'TRENTON', 'CAMDEN',
    'MIAMI', 'ORLANDO', 'TAMPA', 'JACKSONVILLE', 'FORT LAUDERDALE',
    'LEHIGH VALLEY', 'ALLENTOWN', 'BETHLEHEM',
    'EDISON', 'ELIZABETH', 'PATERSON', 'WOODBRIDGE', 'TOMS RIVER', 'CLIFTON', 'PASSAIC',
    'BAYONNE', 'HOBOKEN', 'UNION CITY', 'NEW BRUNSWICK', 'PERTH AMBOY', 'HACKENSACK',
    'SAYREVILLE', 'VINELAND', 'LINDEN', 'SECAUCUS', 'KEARNY', 'CARTERET',
    'SOUTH BRUNSWICK', 'EAST BRUNSWICK', 'PISCATAWAY',
    'CENTRAL JERSEY', 'NORTH JERSEY', 'SOUTH JERSEY', 'RARITAN', 'MONROE', 'MIDDLESEX',
    'BERGEN', 'ESSEX', 'HUDSON', 'UNION', 'MORRIS', 'SOMERSET', 'MERCER',
    'MONMOUTH', 'OCEAN', 'BURLINGTON', 'GLOUCESTER', 'ATLANTIC', 'CUMBERLAND',
    'MEADOWLANDS', 'EXIT 8A', 'I-95 CORRIDOR', 'TURNPIKE', 'GARDEN STATE PARKWAY',
    'PITTSBURGH', 'HARRISBURG', 'SCRANTON', 'READING', 'LANCASTER', 'ERIE',
    'WILKES-BARRE', 'CHESTER', 'NORRISTOWN', 'KING OF PRUSSIA', 'PLYMOUTH MEETING',
    'CONSHOHOCKEN', 'BLUE BELL', 'EXTON', 'MALVERN', 'WAYNE',
    'DELAWARE VALLEY', 'BUCKS COUNTY', 'CHESTER COUNTY', 'MONTGOMERY COUNTY',
    'DELAWARE COUNTY', 'BERKS COUNTY', 'LANCASTER COUNTY', 'YORK COUNTY', 'DAUPHIN COUNTY',
    'GREATER PHILADELPHIA', 'PHILLY', 'PENNSYLVANIA TURNPIKE',
    'WEST PALM', 'BOCA RATON', 'ST. PETERSBURG', 'HIALEAH', 'TALLAHASSEE',
    'PORT ST. LUCIE', 'CAPE CORAL', 'PEMBROKE PINES', 'HOLLYWOOD', 'MIRAMAR',
    'GAINESVILLE', 'CORAL SPRINGS', 'CLEARWATER', 'PALM BAY', 'POMPANO BEACH',
    'DORAL', 'CORAL GABLES', 'SUNRISE', 'PLANTATION', 'DAVIE', 'WESTON',
    'SOUTH FLORIDA', 'CENTRAL FLORIDA', 'BROWARD', 'MIAMI-DADE', 'PALM BEACH',
    'HILLSBOROUGH', 'ORANGE COUNTY', 'DUVAL', 'PINELLAS', 'LEE COUNTY', 'POLK COUNTY',
    'BREVARD', 'PORT EVERGLADES', 'PORT OF MIAMI', 'TRI-COUNTY',
    'ST. JOHNS COUNTY', 'MEDLEY', 'DANIA', 'OCALA', 'WINTER HAVEN',
    'POMPANO', 'HILLSBORO BEACH', 'WYNWOOD',
    'PORT NEWARK', 'ELIZABETH PORT', 'SEAGIRT', 'PORTSIDE'
];

export const CRE_COMPANY_NAMES = [
    'PROLOGIS', 'DUKE REALTY', 'BLACKSTONE', 'CBRE', 'JLL', 'CUSHMAN', 'COLLIERS',
    'NEWMARK', 'MARCUS & MILLICHAP', 'EASTDIL', 'HFF', 'BRIDGE INDUSTRIAL', 'DERMODY',
    'FIRST INDUSTRIAL', 'STAG INDUSTRIAL', 'REXFORD', 'TERRENO', 'MONMOUTH REAL ESTATE',
];

export const MAJOR_EXCLUDE_REGIONS = [
    'HOUSTON', 'DALLAS', 'AUSTIN', 'SAN ANTONIO', 'FORT WORTH', 'TEXAS', ', TX',
    ', GA', ', AL', ', AZ', ', CA', ', IL', ', OH', ', TN', ', KY', ', IN', ', MI',
    ', NC', ', SC', ', VA', ', MD', ', CO', ', MN', ', WI', ', MO', ', OR', ', WA',
    ', NV', ', UT', ', CT', ', MA', ', LA', ', AR', ', MS', ', OK', ', KS', ', NE',
    ', IA', ', ID', ', MT', ', WY', ', ND', ', SD', ', WV', ', HI', ', AK', ', ME',
    ', NH', ', VT', ', RI', ', DC', ', DE',
    'ATLANTA', 'LOS ANGELES', 'SAN FRANCISCO', 'CHICAGO', 'BOSTON', 'SEATTLE', 'DENVER', 'PHOENIX',
    'CHARLOTTE', 'NASHVILLE', 'BALTIMORE', 'SAN DIEGO', 'PORTLAND', 'DETROIT', 'MINNEAPOLIS',
    'COLUMBUS', 'INDIANAPOLIS', 'MEMPHIS', 'RALEIGH', 'RICHMOND', 'MILWAUKEE', 'KANSAS CITY',
    'ST. LOUIS', 'CLEVELAND', 'CINCINNATI', 'LAS VEGAS', 'SALT LAKE', 'BOISE', 'SACRAMENTO',
    'OKLAHOMA CITY', 'TUCSON', 'ALBUQUERQUE', 'NEW ORLEANS', 'MESA, ARIZONA', 'ARIZONA',
    'TENNESSEE', 'KENTUCKY', 'LOUISVILLE', 'ALABAMA', 'ARKANSAS',
    'CALIFORNIA', 'FREMONT', 'SAN JOSE', 'SILICON VALLEY', 'BAY AREA',
    'OREGON', 'WASHINGTON STATE', 'HAWAII', 'IOWA', 'NEBRASKA', 'MONTANA', 'WYOMING',
    'NORTH DAKOTA', 'SOUTH DAKOTA', 'IDAHO', 'UTAH', 'MISSISSIPPI', 'WEST VIRGINIA',
    'WASHINGTON, DC', 'WASHINGTON, D.C.', 'WASHINGTON DC', 'D.C.',
    'GEORGIA', 'SOUTH CAROLINA', 'NORTH CAROLINA', 'VIRGINIA', 'MARYLAND',
    'COLORADO', 'MINNESOTA', 'WISCONSIN', 'MICHIGAN', 'OHIO', 'MISSOURI',
    'FORT PAYNE', 'DEKALB COUNTY, AL',
    'EL PASO', 'NORFOLK', 'VIRGINIA BEACH', 'ROANOKE',
    'TEMPE', 'SCOTTSDALE', 'CHANDLER', 'GLENDALE, AZ', 'OTAY MESA',
    'DENTON', 'PLANO', 'IRVING', 'ARLINGTON, TX', 'FRISCO', 'MCKINNEY',
    'DTLA', 'DOWNTOWN LOS ANGELES', 'SOCAL', 'CHINO', 'ONTARIO, CA', 'INLAND EMPIRE',
    'LAKE FOREST', 'IRVINE', 'ANAHEIM', 'LONG BEACH', 'RIVERSIDE', 'SAN BERNARDINO',
    'OPELIKA', 'PORTSMOUTH',
    'NEW HAVEN', 'ALBANY', 'BUFFALO', 'NEW LENOX', 'JOLIET',
    'OMAHA', 'DES MOINES', 'MOBILE', 'LITTLE ROCK', 'BATON ROUGE', 'TULSA',
    'CHEYENNE', 'BEE CAVE', 'BOZEMAN', 'CHESTERFIELD COUNTY',
    'LEXINGTON', 'BIRMINGHAM', 'CHARLESTON', 'COLUMBIA, SC', 'PROVIDENCE', 'HARTFORD',
    'NEW YORK CITY', 'MANHATTAN', 'BROOKLYN', 'QUEENS', 'LONG ISLAND',
    'CONNECTICUT', 'MASSACHUSETTS', 'NEW HAMPSHIRE', 'VERMONT', 'MAINE', 'RHODE ISLAND',
    'DFW', 'DALLAS-FORT WORTH', 'EL SEGUNDO', 'RANCHO DOMINGUEZ', 'RANCHO CUCAMONGA',
    'PERRIS', 'HESPERIA', 'CORONA', 'FONTANA', 'REDLANDS', 'RIALTO', 'MORENO VALLEY',
    'CADDO PARISH', 'SHREVEPORT', 'NILES', 'LOUISIANA',
    'TEMPLE, TX', 'TEMPLE BATTERY', 'COSTA MESA', 'PINELLAS PARK',
    'SOHO', 'MIDTOWN', 'TRIBECA', 'CHELSEA', 'FLATIRON',
    'HERMISTON', 'SEVIERVILLE', 'DONEGAL',
    'WEST VILLAGE', 'EAST VILLAGE', 'GREENWICH VILLAGE', 'DUMBO', 'WILLIAMSBURG',
    'HARLEM', 'NOHO', 'NOLITA', 'RED HOOK', 'LOWER EAST SIDE',
    'BRONX', 'STATEN ISLAND',
    'SUFFERN', 'WESTCHESTER', 'WESTCHESTER COUNTY', 'ROCKLAND COUNTY',
    'PORT WASHINGTON', 'BROOKSHIRE', 'EAST BAY',
    'WEST 37TH STREET', 'WEST 37TH ST'
];

export const INTERNATIONAL_EXCLUDE = [
    'EUROPE', 'EUROPEAN', 'UK ', 'U.K.', 'UNITED KINGDOM', 'BRITAIN',
    'ASIA', 'ASIAN', 'PACIFIC', 'APAC', 'CHINA', 'JAPAN', 'INDIA', 'SINGAPORE', 'HONG KONG',
    'AUSTRALIA', 'CANADA', 'CANADIAN', 'MONTREAL', 'VANCOUVER', 'LATIN AMERICA', 'MIDDLE EAST',
    'AFRICA', 'GLOBAL OUTLOOK', 'GLOBAL MARKET', 'WORLD MARKET', 'GERMANY', 'FRANCE', 'KOREA',
    'VIETNAM', 'BRAZIL', 'MEXICO', 'LONDON', 'TOKYO', 'SHANGHAI', 'BEIJING', 'SYDNEY',
    'TORONTO', 'DUBAI', 'OTTAWA', 'CALGARY', 'EDMONTON', 'EMEA',
    'TAIWAN', 'INDONESIA', 'MALAYSIA', 'THAILAND', 'PHILIPPINES', 'SAUDI ARABIA',
    'PUERTO RICO', 'GUAM', 'U.S. VIRGIN ISLANDS',
    'MELBOURNE, VIC', 'SYDNEY, NSW', 'BRISBANE, QLD', 'PERTH, WA',
    'BROADMEADOWS', 'DRYSDALE', 'BYRON BAY', 'STAWELL', 'SOUTH NOWRA', 'COWES',
    'BOTANY, NSW', 'AUBURN, NSW', 'DONEGAL', 'PRAYAGRAJ',
    'NEW SOUTH WALES', 'QUEENSLAND', 'VICTORIA, AU',
    'BRAESIDE', 'SEYMOUR, VIC', 'CHELMSFORD',
    'UNITED KINGDOM', ' UK,', ', UK ', 'ENGLAND', 'SCOTLAND', 'WALES',
    ', 2019 ', ', 2144 ', ', 2481 ', ', 2541 ', ', 3047 ', ', 3195 ', ', 3222 ', ', 3380 ', ', 3660 ', ', 3922 ',
    'DONEGAL TOWN', 'COUNTY DONEGAL', 'IRELAND',
    'IMDB', '- IMDB', 'IMDB.COM'
];

export const EXCLUDE_POLITICAL = [
    'trump', 'biden', 'president elect', 'congress', 'senate', 'election',
    'political', 'white house', 'democrat', 'republican', 'governor',
    'legislation', 'tariff', 'border', 'immigration', 'gop',
    'executive order', 'administration', 'campaign', 'ballot', 'voting',
    'supreme court', 'cabinet', 'impeach', 'partisan', 'bipartisan',
    'elon musk', 'musk', 'spacex', 'doge', 'jeff bezos',
    'mark zuckerberg', 'zuckerberg', 'bill gates',
    'shutdown', 'debt ceiling', 'stimulus', 'government spending',
    'foreign policy', 'military', 'defense budget', 'pentagon',
    'nato', 'sanctions', 'diplomatic',
    'killed', 'dead', 'injured', 'crash', 'collapsed', 'collapse', 'explosion',
    'helicopter', 'shooting', 'homicide', 'murder', 'arson', 'fire kills',
    'trapped', 'fatal', 'died'
];

export const EXCLUDE_NON_INDUSTRIAL = [
    'office lease', 'office building', 'office tower', 'office space', 'offices', 'coworking', 'co-working',
    'class a office', 'class b office', 'office campus', 'office portfolio', 'office property',
    'multifamily', 'multi-family', 'apartment', 'residential', 'condo', 'condominium',
    'single-family', 'single family', 'townhouse', 'townhome', 'homebuilder', 'home builder',
    'penthouse', 'luxury home', 'luxury condo', 'luxury residence',
    'active adult', '55+', '55 and older', 'age-restricted',
    'senior living', 'assisted living', 'nursing home', 'memory care',
    'student housing', 'dormitory',
    'retail', 'restaurant', 'shopping center', 'mall', 'strip mall', 'outlet',
    'bookstore', 'grocery store', 'supermarket', 'convenience store',
    'bank branch',
    'hotel', 'hospitality', 'resort', 'motel', 'airbnb',
    'self-storage', 'self storage', 'mini storage',
    'car dealer', 'auto dealer', 'car dealership', 'auto dealership',
    'medical office', 'medical center', 'hospital',
    'gym ', 'fitness center', 'boxing gym', 'yoga studio',
    'church', 'religious', 'museum', 'library',
    'charter school', 'public school',
    'bid-rigging', 'pleads guilty', 'guilty plea', 'indicted', 'sentenced',
    'foreclosure', 'bankruptcy filing',
    'mixed-use residential', 'mixed use residential',
    'mixed-use', 'mixed use',
    'mansion', 'estate sale', 'penthouse sale', 'townhouse sale',
    'realtor',
    'social work', 'university', 'crisis response', 'disaster relief', 'humanitarian',
    'aid network', 'nonprofit logistics', 'charity',
    'bank debuts', 'bank opens', 'bank branch', 'credit union',
    'industrial heir', 'lakefront home', 'waterfront home', 'beachfront home',
    'polo field', 'polo club', 'golf course', 'country club',
    'boardwalk', 'pavilion', 'community destination', 'amusement',
    'convention center', 'arena',
];

export const INDUSTRIAL_PROPERTY_KEYWORDS = [
    'industrial', 'warehouse', 'logistics', 'distribution', 'manufacturing', 'cold storage',
    'last-mile', 'last mile', 'industrial outdoor storage', 'ios', 'industrial land',
    'fulfillment', 'flex space', 'spec industrial', 'industrial park', 'loading dock',
    'supply chain', 'freight', 'trucking', 'shipping', 'cargo',
    'e-commerce', 'ecommerce', 'automation', 'robotics',
    'data center', 'cross-dock', 'cross dock',
    'build-to-suit', 'vacancy rate',
];

export const APPROVED_DOMAINS = [
    'bisnow.com', 'globest.com', 'costar.com', 'reuters.com', 'apnews.com',
    'bloomberg.com', 'wsj.com', 'cbre.com', 'jll.com', 'cushwake.com', 'colliers.com',
    'bizjournals.com', 'traded.co', 're-nj.com', 'njbiz.com', 'lvb.com', 'naiop.org',
    'naiopnj.org', 'cpexecutive.com', 'commercialcafe.com', 'freightwaves.com',
    'areadevelopment.com', 'connectcre.com', 'therealdeal.com', 'rejournals.com',
    'credaily.com', 'supplychaindive.com',
    'rebusinessonline.com', 'mhlnews.com', 'dcvelocity.com',
    'inboundlogistics.com', 'supplychainbrain.com', 'ttnews.com',
    'logisticsviewpoints.com', 'commercialobserver.com', 'roi-nj.com',
    'njspotlightnews.org', 'connect.media', 'constructiondive.com',
    'naikeystone.com', 'naiplatform.com', 'prologis.com', 'retaildive.com',
    'prnewswire.com', 'globenewswire.com', 'businesswire.com',
    'joc.com', 'loopnet.com', 'propertyshark.com', 'commercialsearch.com'
];

export const REGIONAL_SOURCES = [
    're-nj.com', 'njbiz.com', 'lvb.com',
    'bisnow.com/new-jersey', 'bisnow.com/philadelphia', 'bisnow.com/south-florida',
    'therealdeal.com/miami'
];

export const RELEVANT_KEYWORDS = [
    'interest rate', 'fed ', 'federal reserve', 'inflation', 'cpi', 'lending', 'financing', 'capital markets',
    'freight', 'shipping', 'trucking', 'supply chain', 'port', 'cargo', 'container',
    'construction cost', 'material cost', 'steel', 'concrete', 'lumber', 'labor cost', 'labor market',
    'insurance', 'insurance cost', 'property insurance',
    'industrial', 'warehouse', 'distribution', 'fulfillment', 'cold storage', 'logistics', 'flex space',
    'manufacturing', 'last mile', 'e-commerce', 'spec development', 'industrial park',
    'approved', 'approves', 'approval', 'zoning', 'rezoning', 'entitlement', 'permits', 'planning board',
    'groundbreaking', 'under construction', 'development', 'project', 'proposed', 'planned',
    'sustainable industrial', 'esg property', 'net zero', 'green building', 'leed',
    'last mile delivery', 'automation', 'robotics', 'automated warehouse',
    'workforce development', 'skilled trades', 'labor shortage',
    'reshoring', 'nearshoring', 'supply chain resilience', 'onshoring',
    'data center', 'flex warehouse', 'cross-dock', 'cross dock',
    'last-mile facility', 'micro-fulfillment', 'micro fulfillment',
    'agri-tech', 'agritech', 'food processing', 'food facility',
    'advanced manufacturing', 'contract manufacturing',
    'commercial real estate', 'cre', 'vacancy', 'absorption', 'rent growth', 'cap rate'
];

export const TRANSACTION_ACTION_WORDS = [
    'acquired', 'acquisition', 'purchased', 'purchase', 'sold', 'sale of', 'sells',
    'leased', 'lease', 'signed', 'closes', 'closed', 'financing', 'refinanc',
    'arranges', 'arranged', 'brokered', 'negotiated', 'completed',
    'bought', 'buying', 'invested', 'investment in', 'joint venture',
    'recapitalization', 'disposition', 'capitalization'
];

export const EXCLUDE_CITIES_EXTRA = [
    'EL SEGUNDO', 'DFW', 'DALLAS-FORT WORTH', 'INLAND EMPIRE', 'SOCAL',
    'NORCAL', 'BAY AREA', 'SILICON VALLEY', 'RESEARCH TRIANGLE',
    'RANCHO DOMINGUEZ', 'RANCHO CUCAMONGA', 'PERRIS', 'HESPERIA',
    'CORONA', 'FONTANA', 'REDLANDS', 'RIALTO', 'MORENO VALLEY',
    'CADDO PARISH', 'SHREVEPORT', 'NILES', 'WALKER, LOUISIANA', 'LOUISIANA',
    'TEMPLE, TX', 'COSTA MESA', 'OTAY MESA', 'CHINO', 'ONTARIO, CA',
    'NORTH CAROLINA', 'SOUTH CAROLINA',
    'NEW YORK', 'BROOKLYN', 'MANHATTAN', 'LONG ISLAND', 'QUEENS', 'BRONX', 'STATEN ISLAND',
    'WEST VILLAGE', 'EAST VILLAGE', 'GREENWICH VILLAGE', 'DUMBO', 'WILLIAMSBURG',
    'HARLEM', 'NOHO', 'NOLITA', 'RED HOOK', 'LOWER EAST SIDE',
    'CONNECTICUT', 'MASSACHUSETTS', 'BOSTON',
    'ROCKAWAY BOULEVARD', 'ROCKAWAY BLVD', 'JAMAICA, NY', 'JAMAICA, NEW YORK',
    'OZONE PARK', 'FAR ROCKAWAY', 'HOWARD BEACH',
];
