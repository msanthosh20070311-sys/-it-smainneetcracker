// 45 Original PYQ-Pattern Botany Questions mapped to the user's 19 Botany units

const BOTANY_QUESTIONS = [
  // BIO-12-01 Sexual Reproduction in Flowering Plants (3)
  {
    unit_code: 'BIO-12-01', subject: 'Botany', topic: 'Sexual Reproduction in Flowering Plants',
    question_text: 'A mature typical angiosperm embryo sac (Polygonum type) is:',
    options: ['8-celled, 8-nucleate', '7-celled, 8-nucleate', '8-celled, 7-nucleate', '7-celled, 7-nucleate'],
    correct_index: 1,
    explanation: 'It contains 3 antipodals, 2 synergids, 1 egg cell, and 1 large central cell with 2 polar nuclei = 7 cells, 8 nuclei.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Sexual Reproduction in Flowering Plants (p. 3)'
  },
  {
    unit_code: 'BIO-12-01', subject: 'Botany', topic: 'Sexual Reproduction in Flowering Plants',
    question_text: 'The innermost wall layer of a microsporangium that nourishes the developing pollen grains is:',
    options: ['Endothecium', 'Epidermis', 'Middle layers', 'Tapetum'],
    correct_index: 3,
    explanation: 'Tapetum cells possess dense cytoplasm and generally have more than one nucleus to nourish developing pollen grains.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Sexual Reproduction in Flowering Plants (p. 3)'
  },
  {
    unit_code: 'BIO-12-01', subject: 'Botany', topic: 'Sexual Reproduction in Flowering Plants',
    question_text: 'Persistent nucellus present in seeds of black pepper and beet is known as:',
    options: ['Endosperm', 'Pericarp', 'Perisperm', 'Scutellum'],
    correct_index: 2,
    explanation: 'Residual, persistent nucellus in seeds such as black pepper and beet is called perisperm.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Sexual Reproduction in Flowering Plants (p. 3)'
  },

  // BIO-12-04 Principles of Inheritance and Variation (3)
  {
    unit_code: 'BIO-12-04', subject: 'Botany', topic: 'Principles of Inheritance',
    question_text: 'A colour-blind man marries a normal-visioned woman whose father was colour-blind. What percentage of their sons are expected to be colour-blind?',
    options: ['0%', '25%', '50%', '100%'],
    correct_index: 2,
    explanation: 'The woman is a carrier (X^c X). Sons receive Y from father and either X^c (50% affected) or X (50% normal) from mother.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Medium', ncert_ref: 'Principles of Inheritance and Variation (p. 105)'
  },
  {
    unit_code: 'BIO-12-04', subject: 'Botany', topic: 'Principles of Inheritance',
    question_text: 'In Snapdragon (Antirrhinum majus), crossing a true-breeding red-flowered plant (RR) with a white-flowered plant (rr) produces F2 phenotypic ratio:',
    options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '2 : 1'],
    correct_index: 1,
    explanation: 'Due to incomplete dominance, F1 is pink (Rr) and F2 shows 1 Red : 2 Pink : 1 White.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Principles of Inheritance and Variation (p. 105)'
  },
  {
    unit_code: 'BIO-12-04', subject: 'Botany', topic: 'Principles of Inheritance',
    question_text: 'Which chromosomal disorder is characterized by 47 chromosomes with an extra X chromosome (XXY), tall stature, and gynaecomastia?',
    options: ['Down syndrome', 'Turner syndrome', 'Klinefelter syndrome', 'Phenylketonuria'],
    correct_index: 2,
    explanation: 'Klinefelter syndrome (47, XXY) results from an additional copy of the X chromosome.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Principles of Inheritance and Variation (p. 105)'
  },

  // BIO-12-05 Molecular Basis of Inheritance (3)
  {
    unit_code: 'BIO-12-05', subject: 'Botany', topic: 'Molecular Basis of Inheritance',
    question_text: 'If the coding strand of DNA has the base sequence 5\'-ATGAATG-3\', the base sequence of the mRNA transcript will be:',
    options: ['5\'-AUGAAUG-3\'', '5\'-UACUUAC-3\'', '5\'-CAUUCAU-3\'', '5\'-GUAAGUA-3\''],
    correct_index: 0,
    explanation: 'The RNA transcript has the exact same 5\'→3\' sequence as the coding strand, except T is replaced by U.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Medium', ncert_ref: 'Molecular Basis of Inheritance (p. 141)'
  },
  {
    unit_code: 'BIO-12-05', subject: 'Botany', topic: 'Molecular Basis of Inheritance',
    question_text: 'In the Lac operon of E. coli, the structural gene \'y\' encodes:',
    options: ['β-galactosidase', 'Permease', 'Transacetylase', 'Repressor protein'],
    correct_index: 1,
    explanation: 'In the Lac operon: z codes for β-galactosidase, y for permease, and a for transacetylase.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Molecular Basis of Inheritance (p. 141)'
  },
  {
    unit_code: 'BIO-12-05', subject: 'Botany', topic: 'Molecular Basis of Inheritance',
    question_text: 'In eukaryotes, which enzyme transcribes tRNA, 5srRNA, and snRNA?',
    options: ['RNA polymerase I', 'RNA polymerase II', 'RNA polymerase III', 'DNA polymerase III'],
    correct_index: 2,
    explanation: 'RNA Pol I transcribes rRNAs (28S, 18S, 5.8S); RNA Pol II transcribes hnRNA; RNA Pol III transcribes tRNA, 5srRNA, and snRNAs.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Medium', ncert_ref: 'Molecular Basis of Inheritance (p. 141)'
  },

  // BIO-12-08 Microbes in Human Welfare (2)
  {
    unit_code: 'BIO-12-08', subject: 'Botany', topic: 'Microbes in Human Welfare',
    question_text: 'Cyclosporin A (used as an immunosuppressive agent in organ transplant patients) and Statins (blood-cholesterol lowering agents) are obtained respectively from:',
    options: [
      'Monascus purpureus and Trichoderma polysporum',
      'Trichoderma polysporum and Monascus purpureus',
      'Aspergillus niger and Streptococcus',
      'Clostridium butylicum and Acetobacter aceti'
    ],
    correct_index: 1,
    explanation: 'Trichoderma polysporum produces Cyclosporin A; Monascus purpureus yeast produces Statins.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Microbes in Human Welfare (p. 249)'
  },
  {
    unit_code: 'BIO-12-08', subject: 'Botany', topic: 'Microbes in Human Welfare',
    question_text: 'Which bacterium produces streptokinase, modified via genetic engineering as a "clot buster" for myocardial infarction patients?',
    options: ['Lactobacillus', 'Streptococcus', 'Methanobacterium', 'Azospirillum'],
    correct_index: 1,
    explanation: 'Streptokinase is produced by the bacterium Streptococcus.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Microbes in Human Welfare (p. 249)'
  },

  // BIO-12-09 Biotechnology: Principles and Processes (3)
  {
    unit_code: 'BIO-12-09', subject: 'Botany', topic: 'Biotechnology Principles',
    question_text: 'During agarose gel electrophoresis, DNA fragments separated by size are stained with ______ and viewed under UV light as bright orange bands.',
    options: ['Acetocarmine', 'Methylene blue', 'Ethidium bromide', 'Safranin'],
    correct_index: 2,
    explanation: 'DNA fragments stained with ethidium bromide fluoresce bright orange under UV radiation.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biotechnology: Principles and Processes (p. 277)'
  },
  {
    unit_code: 'BIO-12-09', subject: 'Botany', topic: 'Biotechnology Principles',
    question_text: 'What is the correct sequence of steps in a Polymerase Chain Reaction (PCR) cycle?',
    options: [
      'Annealing → Denaturation → Extension',
      'Denaturation → Annealing → Extension',
      'Extension → Annealing → Denaturation',
      'Denaturation → Extension → Annealing'
    ],
    correct_index: 1,
    explanation: 'PCR proceeds via Denaturation (94°C) → Primer Annealing (50–60°C) → Extension (72°C with Taq polymerase).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biotechnology: Principles and Processes (p. 277)'
  },
  {
    unit_code: 'BIO-12-09', subject: 'Botany', topic: 'Biotechnology Principles',
    question_text: 'The restriction enzyme EcoRI recognizes the palindromic sequence 5\'-GAATTC-3\' and cuts:',
    options: [
      'Between A and A',
      'Between G and A',
      'Between T and C',
      'Exactly at the centre between A and T'
    ],
    correct_index: 1,
    explanation: 'EcoRI cuts both DNA strands slightly away from the centre, between G and A, leaving 5\' sticky overhangs.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biotechnology: Principles and Processes (p. 277)'
  },

  // BIO-12-10 Biotechnology and its Applications (2)
  {
    unit_code: 'BIO-12-10', subject: 'Botany', topic: 'Biotechnology Applications',
    question_text: 'Which Bt toxin genes are specifically used to control cotton bollworms?',
    options: ['cryIAb only', 'cryIAc and cryIIAb', 'cryIAb and cryIIAc', 'cryIIAb only'],
    correct_index: 1,
    explanation: 'Proteins encoded by cryIAc and cryIIAb control cotton bollworms; cryIAb controls corn borer.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Medium', ncert_ref: 'Biotechnology and its Applications (p. 313)'
  },
  {
    unit_code: 'BIO-12-10', subject: 'Botany', topic: 'Biotechnology Applications',
    question_text: 'In mature human insulin synthesized by Eli Lilly using E. coli, which polypeptide chain present in pro-insulin is ABSENT?',
    options: ['A-peptide', 'B-peptide', 'C-peptide', 'Both A and B'],
    correct_index: 2,
    explanation: 'Pro-insulin has an extra C-peptide stretch which is removed during maturation; mature insulin consists only of A and B chains linked by disulphide bridges.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biotechnology and its Applications (p. 313)'
  },

  // BIO-12-11 Organisms and Populations (2)
  {
    unit_code: 'BIO-12-11', subject: 'Botany', topic: 'Organisms and Populations',
    question_text: 'In the Verhulst–Pearl logistic growth equation dN/dt = rN((K − N)/K), \'K\' denotes:',
    options: ['Intrinsic rate of natural increase', 'Initial population density', 'Carrying capacity', 'Environmental resistance'],
    correct_index: 2,
    explanation: 'K is the carrying capacity of the habitat.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Organisms and Populations (p. 343)'
  },
  {
    unit_code: 'BIO-12-11', subject: 'Botany', topic: 'Organisms and Populations',
    question_text: 'An orchid growing as an epiphyte on a mango branch illustrates which population interaction?',
    options: ['Mutualism (+,+)', 'Commensalism (+,0)', 'Amensalism (−,0)', 'Parasitism (+,−)'],
    correct_index: 1,
    explanation: 'The orchid benefits (+), while the mango tree derives neither benefit nor harm (0) → Commensalism.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Organisms and Populations (p. 343)'
  },

  // BIO-12-12 Ecosystem (2)
  {
    unit_code: 'BIO-12-12', subject: 'Botany', topic: 'Ecosystem',
    question_text: 'Which ecological pyramid is ALWAYS upright and can never be inverted in any natural ecosystem?',
    options: ['Pyramid of numbers', 'Pyramid of biomass', 'Pyramid of energy', 'Pyramid of biomass in aquatic ecosystem'],
    correct_index: 2,
    explanation: 'Energy transfer follows thermodynamics (10% law); energy always decreases at higher trophic levels as heat is lost.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Ecosystem (p. 377)'
  },
  {
    unit_code: 'BIO-12-12', subject: 'Botany', topic: 'Ecosystem',
    question_text: 'What is the correct relationship between Gross Primary Productivity (GPP) and Net Primary Productivity (NPP)?',
    options: ['NPP = GPP + R', 'NPP = GPP − R', 'GPP = NPP − R', 'NPP = GPP × R'],
    correct_index: 1,
    explanation: 'NPP is GPP minus respiration losses (R): NPP = GPP − R.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Ecosystem (p. 377)'
  },

  // BIO-12-13 Biodiversity and Conservation (2)
  {
    unit_code: 'BIO-12-13', subject: 'Botany', topic: 'Biodiversity and Conservation',
    question_text: 'Which of the following is an IN-SITU conservation strategy?',
    options: ['Cryopreservation', 'Seed banks', 'Sacred groves', 'Botanical gardens'],
    correct_index: 2,
    explanation: 'Sacred groves (along with national parks, biosphere reserves, and hotspots) conserve biodiversity in its natural habitat (in-situ).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biodiversity and Conservation (p. 405)'
  },
  {
    unit_code: 'BIO-12-13', subject: 'Botany', topic: 'Biodiversity and Conservation',
    question_text: 'In Alexander von Humboldt\'s species-area relationship log S = log C + Z log A, the regression coefficient Z for small regions generally lies in the range:',
    options: ['0.1 to 0.2', '0.6 to 1.2', '1.5 to 2.0', '2.0 to 3.0'],
    correct_index: 0,
    explanation: 'Regardless of taxonomic group or region, Z typically falls in 0.1–0.2 for smaller areas (0.6–1.2 for entire continents).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Medium', ncert_ref: 'Biodiversity and Conservation (p. 405)'
  },

  // BIO-11-01 The Living World (2)
  {
    unit_code: 'BIO-11-01', subject: 'Botany', topic: 'The Living World',
    question_text: 'Which is the scientifically correct way of writing the binomial name of mango as described by Linnaeus?',
    options: ['Mangifera Indica', 'Mangifera indica Linn.', 'mangifera indica Linn.', 'Mangifera Indica Linn.'],
    correct_index: 1,
    explanation: 'Genus capitalized (Mangifera), species lowercase (indica), italicized/underlined, followed by author abbreviation Linn. in Roman script.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'The Living World (p. 3)'
  },
  {
    unit_code: 'BIO-11-01', subject: 'Botany', topic: 'The Living World',
    question_text: 'In the taxonomic hierarchy, which category comes immediately above Family and below Class?',
    options: ['Genus', 'Order', 'Phylum', 'Species'],
    correct_index: 1,
    explanation: 'Ascending hierarchy: Species → Genus → Family → Order → Class → Phylum/Division → Kingdom.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'The Living World (p. 3)'
  },

  // BIO-11-02 Biological Classification (2)
  {
    unit_code: 'BIO-11-02', subject: 'Botany', topic: 'Biological Classification',
    question_text: 'Which statement regarding Viroids (discovered by T.O. Diener) is INCORRECT?',
    options: [
      'They lack a protein coat',
      'They are smaller than viruses',
      'They cause Potato spindle tuber disease',
      'They possess high-molecular-weight RNA'
    ],
    correct_index: 3,
    explanation: 'Viroids consist of free infectious RNA of LOW molecular weight without any protein coat.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biological Classification (p. 25)'
  },
  {
    unit_code: 'BIO-11-02', subject: 'Botany', topic: 'Biological Classification',
    question_text: 'Which group of fungi is commonly known as "imperfect fungi" because only their asexual or vegetative phases are known?',
    options: ['Phycomycetes', 'Ascomycetes', 'Basidiomycetes', 'Deuteromycetes'],
    correct_index: 3,
    explanation: 'Deuteromycetes lack a known sexual phase and reproduce only by conidia (asexual spores).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Biological Classification (p. 25)'
  },

  // BIO-11-03 Plant Kingdom (3)
  {
    unit_code: 'BIO-11-03', subject: 'Botany', topic: 'Plant Kingdom',
    question_text: 'Floridean starch, the reserve food in Rhodophyceae (red algae), closely resembles:',
    options: ['Amylopectin and glycogen', 'Mannitol and laminarin', 'Cellulose and pectin', 'Chitin and starch'],
    correct_index: 0,
    explanation: 'Floridean starch is structurally very similar to amylopectin and glycogen.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Plant Kingdom (p. 55)'
  },
  {
    unit_code: 'BIO-11-03', subject: 'Botany', topic: 'Plant Kingdom',
    question_text: 'Which pair of pteridophytes produces two kinds of spores (macrospores and microspores) and is called heterosporous?',
    options: ['Dryopteris and Pteris', 'Selaginella and Salvinia', 'Equisetum and Lycopodium', 'Psilotum and Adiantum'],
    correct_index: 1,
    explanation: 'Selaginella and Salvinia are heterosporous pteridophytes (precursor to seed habit).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Plant Kingdom (p. 55)'
  },
  {
    unit_code: 'BIO-11-03', subject: 'Botany', topic: 'Plant Kingdom',
    question_text: 'What is the ploidy of the endosperm in Gymnosperms vs Angiosperms respectively?',
    options: ['Triploid (3n) and Haploid (n)', 'Haploid (n) and Triploid (3n)', 'Diploid (2n) in both', 'Haploid (n) in both'],
    correct_index: 1,
    explanation: 'Gymnosperm endosperm develops before fertilization and is haploid (n); angiosperm endosperm results from triple fusion and is triploid (3n).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Plant Kingdom (p. 55)'
  },

  // BIO-11-05 Morphology of Flowering Plants (2)
  {
    unit_code: 'BIO-11-05', subject: 'Botany', topic: 'Morphology of Flowering Plants',
    question_text: 'In which placentation do ovules develop on the inner wall of the ovary or on its peripheral part (e.g. Mustard, Argemone)?',
    options: ['Axile', 'Free central', 'Parietal', 'Basal'],
    correct_index: 2,
    explanation: 'Mustard and Argemone exhibit parietal placentation (with a false septum called replum).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Morphology of Flowering Plants (p. 123)'
  },
  {
    unit_code: 'BIO-11-05', subject: 'Botany', topic: 'Morphology of Flowering Plants',
    question_text: 'When the gynoecium occupies the highest position and other floral parts are situated below it (e.g. Mustard, Brinjal), the flower is called:',
    options: ['Epigynous', 'Perigynous', 'Hypogynous', 'Zygomorphic'],
    correct_index: 2,
    explanation: 'In hypogynous flowers, the ovary is superior (Mustard, China rose, Brinjal).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Morphology of Flowering Plants (p. 123)'
  },

  // BIO-11-06 Anatomy of Flowering Plants (2)
  {
    unit_code: 'BIO-11-06', subject: 'Botany', topic: 'Anatomy of Flowering Plants',
    question_text: 'Inward curling of grass leaves during dry weather is brought about by:',
    options: ['Tyloses in xylem', 'Flaccidity of bulliform cells', 'Suberin in casparian strips', 'Lenticel closure'],
    correct_index: 1,
    explanation: 'Large, empty, colourless bulliform cells lose turgor during water stress, causing leaves to curl inwards and reduce transpiration.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Anatomy of Flowering Plants (p. 159)'
  },
  {
    unit_code: 'BIO-11-06', subject: 'Botany', topic: 'Anatomy of Flowering Plants',
    question_text: 'Vascular bundles in a monocotyledonous stem are characteristically:',
    options: [
      'Conjoint, collateral, and open',
      'Radial and exarch',
      'Conjoint, closed, and scattered',
      'Conjoint, open, and arranged in a ring'
    ],
    correct_index: 2,
    explanation: 'Monocot stems lack cambium (closed) and have scattered conjoint vascular bundles surrounded by a sclerenchymatous bundle sheath.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Anatomy of Flowering Plants (p. 159)'
  },

  // BIO-11-08 Cell: The Unit of Life (3)
  {
    unit_code: 'BIO-11-08', subject: 'Botany', topic: 'Cell: The Unit of Life',
    question_text: 'Prokaryotic cells possess which type of ribosomes and subunits?',
    options: ['80S (60S + 40S)', '70S (50S + 30S)', '70S (40S + 30S)', '60S (40S + 20S)'],
    correct_index: 1,
    explanation: 'Prokaryotic cells have 70S ribosomes composed of 50S and 30S subunits; several attach to one mRNA forming a polysome.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Cell: The Unit of Life (p. 229)'
  },
  {
    unit_code: 'BIO-11-08', subject: 'Botany', topic: 'Cell: The Unit of Life',
    question_text: 'Which of the following organelles is NOT considered part of the eukaryotic endomembrane system?',
    options: ['Golgi apparatus', 'Lysosomes', 'Mitochondria', 'Endoplasmic reticulum'],
    correct_index: 2,
    explanation: 'The endomembrane system includes ER, Golgi, lysosomes, and vacuoles. Mitochondria, chloroplasts, and peroxisomes are excluded.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Cell: The Unit of Life (p. 229)'
  },
  {
    unit_code: 'BIO-11-08', subject: 'Botany', topic: 'Cell: The Unit of Life',
    question_text: 'Infoldings of the plasma membrane in bacteria that assist in cell wall formation, DNA replication, and respiration are called:',
    options: ['Cristae', 'Mesosomes', 'Thylakoids', 'Cisternae'],
    correct_index: 1,
    explanation: 'Mesosomes are specialized membranous extensions in prokaryotic cells.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Cell: The Unit of Life (p. 229)'
  },

  // BIO-11-10 Cell Cycle and Cell Division (3)
  {
    unit_code: 'BIO-11-10', subject: 'Botany', topic: 'Cell Cycle and Cell Division',
    question_text: 'During which substage of Prophase I of meiosis does the synaptonemal complex dissolve and chiasmata become visible?',
    options: ['Zygotene', 'Pachytene', 'Diplotene', 'Leptotene'],
    correct_index: 2,
    explanation: 'Diplotene is marked by dissolution of the synaptonemal complex and appearance of X-shaped chiasmata.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Cell Cycle and Cell Division (p. 295)'
  },
  {
    unit_code: 'BIO-11-10', subject: 'Botany', topic: 'Cell Cycle and Cell Division',
    question_text: 'If a cell in G1 phase has 2n chromosomes and 2C DNA content, what are the values after S phase?',
    options: ['4n chromosomes, 4C DNA', '2n chromosomes, 4C DNA', '4n chromosomes, 2C DNA', 'n chromosomes, 2C DNA'],
    correct_index: 1,
    explanation: 'In S phase, DNA content doubles (2C → 4C), while chromosome number stays 2n.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Cell Cycle and Cell Division (p. 295)'
  },
  {
    unit_code: 'BIO-11-10', subject: 'Botany', topic: 'Cell Cycle and Cell Division',
    question_text: 'Crossing over between non-sister chromatids of homologous chromosomes takes place during ______ catalyzed by the enzyme recombinase.',
    options: ['Zygotene', 'Pachytene', 'Diakinesis', 'Metaphase I'],
    correct_index: 1,
    explanation: 'Crossing over occurs in Pachytene via recombinase enzyme.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Cell Cycle and Cell Division (p. 295)'
  },

  // BIO-11-11 Photosynthesis in Higher Plants (2)
  {
    unit_code: 'BIO-11-11', subject: 'Botany', topic: 'Photosynthesis',
    question_text: 'In C4 plants, the primary CO₂ acceptor in mesophyll cells and the enzyme catalyzing its fixation are:',
    options: ['RuBP and RuBisCO', 'PEP and PEPcase', 'OAA and PEPcase', '3-PGA and RuBisCO'],
    correct_index: 1,
    explanation: 'PEP (3-carbon) in mesophyll cells accepts CO₂ via PEP carboxylase (PEPcase) to form 4C OAA.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Photosynthesis in Higher Plants (p. 325)'
  },
  {
    unit_code: 'BIO-11-11', subject: 'Botany', topic: 'Photosynthesis',
    question_text: 'Cyclic photophosphorylation in stroma lamellae results in the synthesis of:',
    options: ['ATP and NADPH', 'Only ATP', 'Only NADPH', 'ATP, NADPH, and O₂'],
    correct_index: 1,
    explanation: 'Stroma lamellae lack PS II and NADP reductase, so cyclic electron flow yields ONLY ATP.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Photosynthesis in Higher Plants (p. 325)'
  },

  // BIO-11-12 Respiration in Plants (2)
  {
    unit_code: 'BIO-11-12', subject: 'Botany', topic: 'Respiration in Plants',
    question_text: 'When tripalmitin (a fat) serves as the respiratory substrate, the Respiratory Quotient (RQ) is approximately:',
    options: ['1.0', '0.9', '0.7', '1.3'],
    correct_index: 2,
    explanation: 'Fats require more O₂ per CO₂ released: RQ for tripalmitin = 102/145 ≈ 0.7.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Respiration in Plants (p. 359)'
  },
  {
    unit_code: 'BIO-11-12', subject: 'Botany', topic: 'Respiration in Plants',
    question_text: 'In the mitochondrial electron transport system (ETS), which complex is cytochrome c oxidase (containing copper centres and cytochromes a and a₃)?',
    options: ['Complex I', 'Complex II', 'Complex III', 'Complex IV'],
    correct_index: 3,
    explanation: 'Complex IV is cytochrome c oxidase, passing electrons directly to the terminal acceptor O₂.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Medium', ncert_ref: 'Respiration in Plants (p. 359)'
  },

  // BIO-11-13 Plant Growth and Development (2)
  {
    unit_code: 'BIO-11-13', subject: 'Botany', topic: 'Plant Growth & Development',
    question_text: 'Spraying which plant growth regulator on sugarcane increases stem length and sugar yield by up to 20 tonnes per acre?',
    options: ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic acid'],
    correct_index: 1,
    explanation: 'Gibberellins promote internode elongation in sugarcane, dramatically increasing stem yield.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Plant Growth and Development (p. 391)'
  },
  {
    unit_code: 'BIO-11-13', subject: 'Botany', topic: 'Plant Growth & Development',
    question_text: 'Which gaseous plant hormone accelerates fruit ripening and promotes a "respiratory climactic"?',
    options: ['ABA', 'Auxin', 'Ethylene', 'Kinetin'],
    correct_index: 2,
    explanation: 'Ethylene enhances respiration rate during ripening of fruits (respiratory climactic).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Botany', difficulty: 'Easy', ncert_ref: 'Plant Growth and Development (p. 391)'
  }
];

module.exports = { BOTANY_QUESTIONS };
