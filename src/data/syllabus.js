// Exact User-Specified NEET UG Syllabus (67 Units: 32 Biology [Botany/Zoology], 22 Physics, 13 Chemistry)
const SYLLABUS_UNITS = [
  // ==================== CLASS XII BIOLOGY (13 Units) ====================
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-01',
    title: 'Sexual Reproduction in Flowering Plants (p. 3)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 1,
    guidance_summary: 'Unit VI – Reproduction (Class XII NCERT p. 3). Master microsporogenesis, 7-celled 8-nucleate embryo sac, outbreeding devices, double fertilization, and apomixis.',
    key_points: [
      'Typical angiosperm anther: bilobed, dithecous, 4 microsporangia; Tapetum nourishes pollen',
      'Embryo sac: 3 antipodals + 2 synergids + 1 egg + 1 central cell (2 polar nuclei) = 7 cells, 8 nuclei',
      'Double fertilization = Syngamy (2n zygote) + Triple fusion (3n PEN)',
      'Apomixis: seed formation without fertilization (Asteraceae, grasses)'
    ],
    common_traps: [
      'Mixing up microsporogenesis (1 meiosis → 4 pollen) vs megasporogenesis (only 1 functional megaspore survives)',
      'Confusing perisperm (persistent nucellus: black pepper, beet) with endosperm'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '12',
    code: 'BIO-12-02',
    title: 'Human Reproduction (p. 37)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 2,
    guidance_summary: 'Unit VI – Reproduction (Class XII p. 37). Drill spermatogenesis vs oogenesis, menstrual cycle hormone peaks, cleavage/implantation, and placenta hormones.',
    key_points: [
      'Spermatogenesis: 1 primary spermatocyte (2n) → 4 sperms (n); Oogenesis: 1 primary oocyte → 1 ovum + polar bodies',
      'LH surge at day 14 triggers ovulation (secondary oocyte arrested at Metaphase II)',
      'Placenta secretes hCG, hPL, estrogens, progestogens; Relaxin also secreted by ovary',
      'Sperm acrosome contains hyaluronidase; middle piece has spiral mitochondria'
    ],
    common_traps: [
      'Saying sperm fertilizes a mature ovum (it enters secondary oocyte at Metaphase II, triggering Meiosis II)',
      'Mixing up Leydig cells (testosterone) vs Sertoli cells (nutrition & inhibin)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '12',
    code: 'BIO-12-03',
    title: 'Reproductive Health (p. 79)',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 3,
    guidance_summary: 'Unit VI – Reproduction (Class XII p. 79). Memorize contraceptive classification (copper-releasing vs hormone-releasing IUDs), STIs, and ART techniques.',
    key_points: [
      'Non-medicated IUD: Lippes loop; Copper-releasing: CuT, Cu7, Multiload 375 (suppresses sperm motility)',
      'Hormone-releasing IUDs: Progestasert, LNG-20 (makes uterus unsuitable for implantation)',
      'ZIFT (≤8 blastomeres → fallopian tube) vs IUT (>8 blastomeres → uterus)',
      'GIFT: transfer of ovum from donor into fallopian tube of another female'
    ],
    common_traps: [
      'Confusing ZIFT with IUT blastomere cutoff (8 blastomeres)',
      'Forgetting Hepatitis-B, genital herpes, and HIV are NOT completely curable STIs'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-04',
    title: 'Principles of Inheritance and Variation (p. 105)',
    weightage_pct: 6.5,
    priority: 'High',
    study_order: 4,
    guidance_summary: 'Unit VII – Genetics and Evolution (Class XII p. 105). Highest ROI Biology chapter! Practice Mendel dihybrid ratios, incomplete/co-dominance, linkage, and pedigree analysis.',
    key_points: [
      'Incomplete dominance (Snapdragon): 1:2:1 phenotypic & genotypic ratio; Co-dominance: AB blood group',
      'Pleiotropy: Phenylketonuria; Polygenic inheritance: Human skin colour, height',
      'Sex determination: XO (grasshopper), ZW (birds — female heterogametic), Haplodiploidy (honeybee)',
      'X-linked recessive (Haemophilia, Colour blindness): criss-cross inheritance, never father-to-son'
    ],
    common_traps: [
      'Assuming father can pass X-linked trait to son (father gives Y to son!)',
      'Confusing Down syndrome (trisomy 21) with Klinefelter (47, XXY) and Turner (45, XO)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-05',
    title: 'Molecular Basis of Inheritance (p. 141)',
    weightage_pct: 6.5,
    priority: 'High',
    study_order: 5,
    guidance_summary: 'Unit VII – Genetics and Evolution (Class XII p. 141). Master Hershey-Chase, Meselson-Stahl, DNA replication polarity, transcription strands, genetic code, and Lac Operon.',
    key_points: [
      'DNA Pol III polymerizes 5\'→3\' only (leading strand continuous, lagging strand Okazaki fragments)',
      'Template strand (3\'→5\') is transcribed; mRNA matches coding strand (with U instead of T)',
      'Lac Operon: Inducible; Lactose/Allolactose inactivates repressor; z=β-gal, y=permease, a=transacetylase',
      'Stop codons: UAA, UAG, UGA; Start codon: AUG (Methionine); VNTRs in DNA fingerprinting'
    ],
    common_traps: [
      'Reading coding strand vs template strand backwards in transcription MCQs',
      'Forgetting RNA Pol I (rRNA), RNA Pol II (hnRNA/mRNA), RNA Pol III (tRNA, 5srRNA, snRNA)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '12',
    code: 'BIO-12-06',
    title: 'Evolution (p. 179)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 6,
    guidance_summary: 'Unit VII – Genetics and Evolution (Class XII p. 179). Drill homologous vs analogous examples, Hardy-Weinberg calculations, adaptive radiation, and human evolution cranial capacities.',
    key_points: [
      'Hardy-Weinberg: p + q = 1; p² + 2pq + q² = 1 (5 factors disrupt equilibrium)',
      'Homologous (divergent): whale/bat/cheetah/human forelimbs, Bougainvillea thorns & Cucurbita tendrils',
      'Analogous (convergent): butterfly & bird wings, penguin & dolphin flippers, potato & sweet potato',
      'Human evolution: Homo habilis (650-800 cc) → Homo erectus (900 cc) → Neanderthal (1400 cc)'
    ],
    common_traps: [
      'Confusing homologous (same origin, divergent) with analogous (different origin, convergent)',
      'Forgetting Founder effect is a type of genetic drift'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '12',
    code: 'BIO-12-07',
    title: 'Human Health and Disease (p. 213)',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 7,
    guidance_summary: 'Unit VIII – Biology in Human Welfare (Class XII p. 213). Memorize pathogen/vector table (Typhoid Widal test, Malaria life cycle), antibodies, HIV replication, and drug sources.',
    key_points: [
      'Malaria: Sporozoite = infective stage for human; haemozoin causes chills/fever; Gametocyte enters mosquito',
      'IgA in colostrum (passive immunity); IgE in allergy; IgG crosses placenta; IgM early response',
      'HIV is a retrovirus using reverse transcriptase inside macrophages (HIV factory) & T-helper cells',
      'Opioids (Papaver somniferum), Cannabinoids (Cannabis sativa), Coca alkaloid (Erythroxylum coca)'
    ],
    common_traps: [
      'Mixing up active immunity (vaccination) with passive immunity (colostrum, anti-tetanus serum)',
      'Confusing ringworm (fungi: Microsporum, Trichophyton, Epidermophyton) with helminths'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-08',
    title: 'Microbes in Human Welfare (p. 249)',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 8,
    guidance_summary: 'Unit VIII – Biology in Human Welfare (Class XII p. 249). Pure NCERT table chapter! Memorize every microbe-product pair (statins, cyclosporin A, citric acid, biogas, BOD, biocontrol).',
    key_points: [
      'Cyclosporin A (immunosuppressant) ← Trichoderma polysporum; Statins (blood-cholesterol lowering) ← Monascus purpureus',
      'Streptokinase (clot buster) ← Streptococcus; Citric acid ← Aspergillus niger',
      'Secondary sewage treatment is biological (flocs = bacteria + fungal filaments reduce BOD)',
      'Baculoviruses (Nucleopolyhedrovirus) are species-specific narrow-spectrum bio-insecticides'
    ],
    common_traps: [
      'Confusing Statins (Monascus purpureus) with Cyclosporin A (Trichoderma polysporum)',
      'Forgetting anaerobic sludge digesters produce CH₄, H₂S, and CO₂ (biogas)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-09',
    title: 'Biotechnology: Principles and Processes (p. 277)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 9,
    guidance_summary: 'Unit IX – Biotechnology (Class XII p. 277). Drill EcoRI palindrome, gel electrophoresis (ethidium bromide + UV), pBR322 antibiotic sites, insertional inactivation, and PCR.',
    key_points: [
      'EcoRI cuts between G and A in 5\'-GAATTC-3\' palindrome producing sticky ends',
      'Gel electrophoresis: DNA (-ve) moves to anode; stained with Ethidium Bromide → bright orange under UV',
      'pBR322 markers: amp^R (PstI, PvuI) and tet^R (BamHI, SalI); rop codes for proteins in replication',
      'PCR: Denaturation (94°C) → Annealing (50-60°C) → Extension (72°C, Taq polymerase)'
    ],
    common_traps: [
      'Mixing up BamHI/SalI (inside tet^R) with PstI/PvuI (inside amp^R)',
      'Thinking agarose gel moves DNA toward cathode (DNA is negatively charged, moves to ANODE)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-10',
    title: 'Biotechnology and its Applications (p. 313)',
    weightage_pct: 4.0,
    priority: 'High',
    study_order: 10,
    guidance_summary: 'Unit IX – Biotechnology (Class XII p. 313). Focus on Bt cotton Cry genes, RNAi in Meloidegyne incognitia, Eli Lilly insulin C-peptide, ADA gene therapy, and biopiracy.',
    key_points: [
      'cryIAc & cryIIAb control cotton bollworms; cryIAb controls corn borer (protoxin activated by alkaline gut pH)',
      'RNAi silences specific mRNA via dsRNA complementary to nematode Meloidegyne incognitia',
      'Pro-insulin has A, B, and C chains; mature insulin (Eli Lilly) lacks C-peptide',
      'First clinical gene therapy (1990) given to 4-year-old girl with ADA deficiency'
    ],
    common_traps: [
      'Confusing cryIAc/cryIIAb (cotton bollworm) with cryIAb (corn borer)',
      'Saying mature insulin contains C-peptide (C-peptide is removed during maturation!)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-11',
    title: 'Organisms and Populations (p. 343)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 11,
    guidance_summary: 'Unit X – Ecology (Class XII p. 343). Master age pyramids, exponential vs logistic growth equations, and the 6 population interactions table.',
    key_points: [
      'Population density: N_(t+1) = N_t + [(B + I) - (D + E)]',
      'Exponential growth: dN/dt = rN (J-shaped); Logistic (Verhulst-Pearl): dN/dt = rN((K-N)/K) (S-shaped)',
      'Mutualism (+,+): Lichens, Mycorrhizae, Fig-Wasp; Commensalism (+,0): Orchid on mango, Barnacles on whale',
      'Amensalism (-,0): Penicillium inhibiting bacteria; Brood parasitism: Cuckoo (koel) & crow'
    ],
    common_traps: [
      'Confusing Commensalism (+,0) with Amensalism (-,0)',
      'Forgetting Gause Competitive Exclusion Principle applies when resources are limiting'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-12',
    title: 'Ecosystem (p. 377)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 12,
    guidance_summary: 'Unit X – Ecology (Class XII p. 377). Focus on GPP vs NPP, decomposition steps (leaching, catabolism, humification), Lindeman 10% law, and ecological pyramids.',
    key_points: [
      'NPP = GPP - R (Respiration losses); Oceans cover 70% area but contribute only 55 billion tons out of 170',
      'Decomposition steps: Fragmentation → Leaching → Catabolism → Humification → Mineralisation',
      '10% law (Lindeman): only 10% energy transfers to next trophic level',
      'Pyramid of Energy is ALWAYS upright; Pyramid of Biomass in sea is INVERTED'
    ],
    common_traps: [
      'Thinking Pyramid of Biomass in sea is upright (fishes biomass > phytoplankton → inverted!)',
      'Confusing Detritus Food Chain (begins with dead organic matter) with Grazing Food Chain'
    ]
  },
  {
    subject: 'Botany',
    class_level: '12',
    code: 'BIO-12-13',
    title: 'Biodiversity and Conservation (p. 405)',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 13,
    guidance_summary: 'Unit X – Ecology (Class XII p. 405). Memorize Robert May 7M estimate, species-area relationship log S = log C + Z log A, Evil Quartet, and In-situ vs Ex-situ conservation.',
    key_points: [
      'India has 2.4% of world land area but 8.1% of global species diversity; Insects > 70% of animals',
      'Species-area relationship (Alexander von Humboldt): S = CA^Z; normal Z = 0.1–0.2 (frugivorous birds/mammals Z = 1.15)',
      'Evil Quartet: Habitat loss & fragmentation (most important), Over-exploitation, Alien species, Co-extinctions',
      'In-situ: Biosphere reserves, National parks, Sacred groves, 34 Hotspots; Ex-situ: Cryopreservation, Seed banks, Zoos'
    ],
    common_traps: [
      'Calling Sacred groves or Hotspots ex-situ (they are IN-SITU conservation!)',
      'Mixing up Z = 0.1–0.2 (small region) vs Z = 0.6–1.2 (entire continent)'
    ]
  },

  // ==================== CLASS XI BIOLOGY (19 Units) ====================
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-01',
    title: 'The Living World (p. 3)',
    weightage_pct: 2.0,
    priority: 'Medium',
    study_order: 14,
    guidance_summary: 'Unit I – Diversity in the Living World (Class XI p. 3). Master binomial nomenclature rules (Carlous Linnaeus) and the 7 obligate taxonomic categories.',
    key_points: [
      'Taxonomic hierarchy (ascending): Species → Genus → Family → Order → Class → Phylum/Division → Kingdom',
      'Binomial Nomenclature: Genus (Capital) + specific epithet (small), Latinized & italicized/underlined separately',
      'Mangifera indica Linn. (Linn. = described by Linnaeus)',
      'Lower the taxa, more are the characteristics shared; higher the category, greater difficulty in determining relationships'
    ],
    common_traps: [
      'Writing specific epithet with capital letter or omitting separate underlines when handwritten',
      'Confusing Division (plants) with Phylum (animals)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-02',
    title: 'Biological Classification (p. 25)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 15,
    guidance_summary: 'Unit I – Diversity in the Living World (Class XI p. 25). Line-by-line NCERT! Focus on Whittaker 5 Kingdoms, Archaebacteria, Protista, 4 Fungi classes, Viruses/Viroids/Prions.',
    key_points: [
      'Archaebacteria differ in cell wall structure (survive extreme habitats: Methanogens, Halophiles, Thermoacidophiles)',
      'Diatoms (Chrysophytes): indestructible silica cell walls ("diatomaceous earth"); Dinoflagellates: 2 flagella, red tides (Gonyaulax)',
      'Fungi: Phycomycetes (coenocytic), Ascomycetes (sac fungi, Neurospora), Basidiomycetes (bracket/mushroom, no sex organs), Deuteromycetes (imperfect fungi)',
      'Viroids (T.O. Diener): free low-MW RNA without protein coat; Prions: abnormally folded infectious proteins'
    ],
    common_traps: [
      'Saying viroids have high MW RNA (it is LOW molecular weight RNA)',
      'Confusing Deuteromycetes (only asexual/vegetative phases known) with Ascomycetes'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-03',
    title: 'Plant Kingdom (p. 55)',
    weightage_pct: 4.0,
    priority: 'High',
    study_order: 16,
    guidance_summary: 'Unit I – Diversity in the Living World (Class XI p. 55). Memorize NCERT Algae Table 3.1, Bryophyte amphibians, Pteridophyte heterospory, and Gymnosperm haploid endosperm.',
    key_points: [
      'Chlorophyceae (Chl a,b; Starch), Phaeophyceae (Chl a,c, fucoxanthin; Mannitol/Laminarin), Rhodophyceae (Chl a,d, phycoerythrin; Floridean starch, NO flagella)',
      'Bryophytes: amphibians of plant kingdom; dominant phase is haploid gametophyte (moss protonema)',
      'Pteridophytes: first terrestrial plants with xylem & phloem; heterosporous examples: Selaginella, Salvinia',
      'Gymnosperms: naked seeds, haploid (n) endosperm formed before fertilization'
    ],
    common_traps: [
      'Thinking red algae have flagella (flagella are completely ABSENT)',
      'Calling gymnosperm endosperm triploid (it is HAPLOID; angiosperm endosperm is triploid)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-04',
    title: 'Animal Kingdom (p. 87)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 17,
    guidance_summary: 'Unit I – Diversity in the Living World (Class XI p. 87). Master symmetry, coelom, segmentation, non-chordate unique features, and Cyclostomata–Mammalia distinctions.',
    key_points: [
      'Porifera: choanocytes, water canal system; Cnidaria: cnidoblasts, metagenesis (Obelia); Ctenophora: comb plates, bioluminescence',
      'Platyhelminthes: acoelomate, flame cells; Aschelminthes: pseudocoelomate; Annelida+: true coelom',
      'Echinodermata: adults radial, larvae bilateral, water vascular system; Hemichordata: stomochord',
      'Chordata: Notochord, dorsal hollow nerve cord, pharyngeal gill slits, post-anal tail'
    ],
    common_traps: [
      'Confusing water canal system (Porifera) with water vascular system (Echinodermata)',
      'Thinking all chordates are vertebrates (Urochordata & Cephalochordata lack vertebral column)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-05',
    title: 'Morphology of Flowering Plants (p. 123)',
    weightage_pct: 4.0,
    priority: 'High',
    study_order: 18,
    guidance_summary: 'Unit II – Structural Organisation (Class XI p. 123). Memorize aestivation, placentation, ovary position (hypogynous/perigynous/epigynous), and family floral formulas.',
    key_points: [
      'Placentation: Marginal (Pea), Axile (China rose, Tomato, Lemon), Parietal (Mustard, Argemone), Free central (Dianthus, Primrose), Basal (Sunflower, Marigold)',
      'Ovary: Superior/Hypogynous (Mustard, Brinjal), Half-inferior/Perigynous (Plum, Rose, Peach), Inferior/Epigynous (Guava, Cucumber, Sunflower ray florets)',
      'Aestivation: Valvate (Calotropis), Twisted (China rose, Lady\'s finger, Cotton), Imbricate (Cassia, Gulmohar), Vexillary (Pea, Bean)',
      'Adhesion: Epipetalous (Brinjal), Epiphyllous (Lily); Cohesion: Monoadelphous (China rose), Diadelphous (Pea), Polyadelphous (Citrus)'
    ],
    common_traps: [
      'Mixing up hypogynous (superior ovary) with epigynous (inferior ovary)',
      'Forgetting floral diagram mother axis dot & bract position'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-06',
    title: 'Anatomy of Flowering Plants (p. 159)',
    weightage_pct: 3.0,
    priority: 'Medium',
    study_order: 19,
    guidance_summary: 'Unit II – Structural Organisation (Class XI p. 159). Focus on epidermal appendages, vascular bundle types (radial/conjoint, open/closed), bulliform cells, and dicot vs monocot stem/root.',
    key_points: [
      'Stomata in dicots: bean-shaped guard cells; in grasses/monocots: dumb-bell shaped guard cells',
      'Dicot stem: conjoint, collateral, open vascular bundles in a ring; Monocot stem: scattered, closed, bundle sheath',
      'Casparian strips (suberin) in root endodermis; Bulliform cells in grasses curl leaves during water stress',
      'Spring wood (early, wider vessels, lighter) vs Autumn wood (late, narrower, darker)'
    ],
    common_traps: [
      'Mixing up endarch (stem) and exarch (root) protoxylem arrangement',
      'Calling monocot stem bundles open (they lack cambium → CLOSED)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-07',
    title: 'Structural Organisation in Animals (p. 197)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 20,
    guidance_summary: 'Unit II – Structural Organisation (Class XI p. 197). Master epithelial tissues, connective tissue junctions (tight, adhering, gap), and frog/cockroach anatomy.',
    key_points: [
      'Tight junctions stop leaking; Adhering junctions cement cells; Gap junctions facilitate rapid ion/molecule transfer',
      'Ciliated epithelium: bronchioles & fallopian tubes; Brush-border cuboidal: PCT of nephron',
      'Frog (Rana tigrina): 3-chambered heart (2 atria, 1 ventricle), renal portal & hepatic portal systems, nucleated RBCs',
      'Cockroach: Malpighian tubules (excretion), mosaic vision (ommatidia), 10 pairs of spiracles'
    ],
    common_traps: [
      'Thinking frog RBCs are enucleated (amphibian RBCs are oval, biconvex, and NUCLEATED)',
      'Confusing gap junctions (communication) with tight junctions (leak prevention)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-08',
    title: 'Cell: The Unit of Life (p. 229)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 21,
    guidance_summary: 'Unit III – Cell: Structure and Functions (Class XI p. 229). Master prokaryotic 70S ribosomes & mesosomes, fluid mosaic model, endomembrane system, and chromosome centromere types.',
    key_points: [
      'Prokaryotes: 70S ribosomes (50S + 30S), polysomes, mesosomes, naked circular DNA + plasmids',
      'Endomembrane system: ER, Golgi, Lysosomes, Vacuoles (Mitochondria & Chloroplast NOT included)',
      'Mitochondria & Chloroplast: double membrane, circular DNA, 70S ribosomes (semi-autonomous)',
      'Chromosomes: Metacentric (V), Sub-metacentric (L), Acrocentric (J), Telocentric (I)'
    ],
    common_traps: [
      'Including Mitochondria/Peroxisomes in the endomembrane system',
      'Forgetting Eukaryotic mitochondria/chloroplasts contain 70S ribosomes (not 80S)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-09',
    title: 'Biomolecules (p. 263)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 22,
    guidance_summary: 'Unit III – Cell: Structure and Functions (Class XI p. 263). Memorize secondary metabolites table, competitive inhibition (malonate), collagen vs RuBisCO, and lipid acid-insoluble anomaly.',
    key_points: [
      'Acid-insoluble pool contains macromolecules + lipids (MW < 800 Da, trapped in membrane vesicles)',
      'Collagen = most abundant protein in animal world; RuBisCO = most abundant in whole biosphere',
      'Competitive inhibitor (malonate on succinic dehydrogenase): K_m increases, V_max unchanged',
      'Zwitterion amino acids; Phosphodiester bond in DNA; Glycosidic bond in polysaccharides'
    ],
    common_traps: [
      'Calling lipids strictly biomacromolecules (MW < 800 Da)',
      'Saying competitive inhibition decreases V_max (V_max stays constant!)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-10',
    title: 'Cell Cycle and Cell Division (p. 295)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 23,
    guidance_summary: 'Unit III – Cell: Structure and Functions (Class XI p. 295). Track 2C/4C DNA & 2n/n chromosome count across every phase and memorize Prophase I (L-Z-P-D-D).',
    key_points: [
      'S phase: DNA doubles (2C → 4C), chromosome number stays SAME (2n → 2n)',
      'G0 (Quiescent stage): cells metabolically active but do not proliferate unless called on',
      'Prophase I: Leptotene → Zygotene (synapsis) → Pachytene (crossing over, recombinase) → Diplotene (chiasmata) → Diakinesis',
      'Anaphase I separates homologous chromosomes; Anaphase II splits centromeres & separates sister chromatids'
    ],
    common_traps: [
      'Saying chromosome number doubles in S phase (ONLY DNA content doubles!)',
      'Confusing Pachytene (crossing over) with Diplotene (dissolution of synaptonemal complex)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-11',
    title: 'Photosynthesis in Higher Plants (p. 325)',
    weightage_pct: 4.0,
    priority: 'High',
    study_order: 24,
    guidance_summary: 'Unit IV – Plant Physiology (Class XI p. 325). Master Z-scheme vs cyclic photophosphorylation, chemiosmotic proton gradient, Calvin cycle ATP/NADPH cost, and C4 Kranz anatomy.',
    key_points: [
      'Non-cyclic (PS II + PS I): makes ATP + NADPH + O₂; Cyclic (only PS I, stroma lamellae): ONLY ATP',
      '1 CO₂ in Calvin cycle needs 3 ATP + 2 NADPH (18 ATP + 12 NADPH per glucose)',
      'C4 plants: PEP (3C) + CO₂ → OAA (4C) via PEPcase in mesophyll; Calvin cycle in bundle sheath → NO photorespiration',
      'RuBisCO shows oxygenase activity when O₂/CO₂ ratio is high (photorespiration in C3)'
    ],
    common_traps: [
      'Confusing primary CO₂ acceptor in C4 (PEP, 3C) with first stable product (OAA, 4C)',
      'Forgetting cyclic photophosphorylation produces NO NADPH and NO O₂'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-12',
    title: 'Respiration in Plants (p. 359)',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 25,
    guidance_summary: 'Unit IV – Plant Physiology (Class XI p. 359). Memorize Glycolysis regulatory enzymes, Krebs cycle intermediates & substrate-level phosphorylation, ETS complexes I–V, and RQ values.',
    key_points: [
      'Glycolysis (cytoplasm): 1 Glucose → 2 Pyruvate + net 2 ATP + 2 NADH (10 steps, occurs in all living organisms)',
      'Krebs cycle (mitochondrial matrix): 2 turns per glucose → 6 NADH + 2 FADH₂ + 2 GTP (ATP)',
      'ETS Complex IV = Cytochrome c oxidase (contains Cu & Fe); Final electron acceptor = O₂',
      'Respiratory Quotient (RQ = CO₂ evolved / O₂ consumed): Carbohydrates = 1, Fats ≈ 0.7, Proteins ≈ 0.9'
    ],
    common_traps: [
      'Forgetting Succinate dehydrogenase (Complex II) is embedded in inner mitochondrial membrane (rest of Krebs is in matrix)',
      'Thinking fermentation yields 2 NADH net (NADH is re-oxidized to NAD⁺, net gain = only 2 ATP)'
    ]
  },
  {
    subject: 'Botany',
    class_level: '11',
    code: 'BIO-11-13',
    title: 'Plant Growth and Development (p. 391)',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 26,
    guidance_summary: 'Unit IV – Plant Physiology (Class XI p. 391). Drill the 5 Plant Growth Regulators (PGRs), their chemical natures, discovery experiments, and physiological effects.',
    key_points: [
      'Auxin (IAA, indole): apical dominance, parthenocarpy in tomatoes, 2,4-D kills dicot weeds',
      'Gibberellins (GA₃, terpene): bolting in rosette plants, increases sugarcane yield by 20 tonnes/acre, malting',
      'Cytokinin (adenine derivative, kinetin/zeatin): cell division, overcomes apical dominance, delays senescence',
      'Ethylene (gaseous): fruit ripening, respiratory climactic, triple response; ABA: stress hormone, stomatal closure'
    ],
    common_traps: [
      'Confusing Auxin (promotes apical dominance) with Cytokinin (overcomes apical dominance)',
      'Forgetting Ethylene is both a promoter and inhibitor (largely fits inhibitor group)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-14',
    title: 'Breathing and Exchange of Gases (p. 417)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 27,
    guidance_summary: 'Unit V – Human Physiology (Class XI p. 417). Master respiratory volumes/capacities, partial pressure table, O₂-Hb dissociation curve (Bohr shift), and CO₂ transport (70% bicarbonate).',
    key_points: [
      'TV = 500 mL, IRV = 2500-3000 mL, ERV = 1000-1100 mL, RV = 1100-1200 mL; VC = TV + IRV + ERV',
      'O₂ transport: 97% as oxyhaemoglobin, 3% dissolved; CO₂: 70% as HCO₃⁻, 20-25% carbamino-Hb, 7% dissolved',
      'Right shift of O₂-Hb curve (dissociation): ↑pCO₂, ↑H⁺ (low pH), ↑Temp (Bohr effect)',
      'Pneumotaxic centre in pons moderates respiratory rhythm centre in medulla'
    ],
    common_traps: [
      'Confusing Residual Volume (never expired, cannot be measured by simple spirometer) with ERV',
      'Mixing up alveoli conditions (high pO₂, low pCO₂, low H⁺, low temp) vs tissue conditions'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-15',
    title: 'Body Fluids and Circulation (p. 447)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 28,
    guidance_summary: 'Unit V – Human Physiology (Class XI p. 447). Master WBC percentages, ABO/Rh incompatibility, coagulation cascade, cardiac cycle (0.8s), and standard ECG waves.',
    key_points: [
      'WBC count order (Never Let Monkeys Eat Bananas): Neutrophils (60-65%) > Lymphocytes > Monocytes > Eosinophils > Basophils',
      'SAN (pacemaker, 70-75/min) → AVN → Bundle of His → Purkinje fibres',
      'Stroke volume = 70 mL; Cardiac output = ~5000 mL/min; LUB = AV valves close, DUB = semilunar valves close',
      'ECG: P = atrial depolarization, QRS = ventricular depolarization, T = ventricular repolarization'
    ],
    common_traps: [
      'Saying T-wave marks systole end (end of T-wave marks end of ventricular systole)',
      'Forgetting Ca²⁺ ions play a crucial role in blood clotting (thrombokinase converts prothrombin → thrombin)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-16',
    title: 'Excretory Products and their Elimination (p. 479)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 29,
    guidance_summary: 'Unit V – Human Physiology (Class XI p. 479). Master nitrogenous waste toxicity order, nephron segment transport, counter-current gradient (300→1200 mOsmol/L), and RAAS vs ANF.',
    key_points: [
      'Ammonotelic (bony fishes, aquatic amphibians), Ureotelic (mammals, marine fishes), Uricotelic (birds, reptiles, insects)',
      'PCT reabsorbs nearly all essential nutrients and 70-80% of electrolytes & water',
      'Henle descending limb: permeable to water; Ascending limb: impermeable to water, transports NaCl',
      'JGA releases Renin (↑BP via Angiotensin II & Aldosterone); Atrial Natriuretic Factor (ANF) opposes RAAS (vasodilation)'
    ],
    common_traps: [
      'Thinking DCT reabsorbs most water/electrolytes (PCT does 70-80%!)',
      'Confusing ANF (lowers blood pressure) with RAAS/ADH (raises blood pressure/water retention)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-17',
    title: 'Locomotion and Movement (p. 511)',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 30,
    guidance_summary: 'Unit V – Human Physiology (Class XI p. 511). Drill sarcomere structure (A-band constant!), sliding filament Ca²⁺/ATP steps, axial vs appendicular bones, and synovial joints.',
    key_points: [
      'During contraction: I-band & H-zone shorten, Z-lines move closer, A-band length stays CONSTANT',
      'Ca²⁺ binds Troponin (TpC) unmasking active sites on actin for myosin cross-bridge (uses ATPase on myosin head)',
      '206 bones: 80 axial (29 skull/ear/hyoid, 26 vertebral, 1 sternum, 24 ribs) + 126 appendicular',
      'Ribs: 1–7 true, 8–10 vertebrochondral (false), 11–12 floating; Glenoid cavity (scapula), Acetabulum (pelvic)'
    ],
    common_traps: [
      'Saying A-band shortens during contraction (it NEVER changes length!)',
      'Mixing up Myasthenia gravis (autoimmune NMJ) with Muscular dystrophy (genetic progressive degeneration)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-18',
    title: 'Neural Control and Coordination (p. 543)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 31,
    guidance_summary: 'Unit V – Human Physiology (Class XI p. 543). Master resting membrane potential (−70 mV, Na⁺/K⁺ pump 3:2), depolarization/repolarization ion gates, synapse types, and brain parts.',
    key_points: [
      'Resting membrane: Na⁺/K⁺ pump transports 3 Na⁺ outwards for 2 K⁺ inwards (more permeable to K⁺)',
      'Action potential: Depolarisation = rapid Na⁺ influx; Repolarisation = K⁺ efflux',
      'Electrical synapse (gap junction, rare, faster) vs Chemical synapse (neurotransmitter across synaptic cleft)',
      'Hypothalamus controls body temp, hunger, thirst; Limbic system + amygdala = emotions/sexual behaviour; Medulla = respiration/CV'
    ],
    common_traps: [
      'Reversing Na⁺/K⁺ pump stoichiometry (3 Na⁺ OUT, 2 K⁺ IN)',
      'Confusing Corpora quadrigemina (midbrain) with Corpus callosum (connects cerebral hemispheres)'
    ]
  },
  {
    subject: 'Zoology',
    class_level: '11',
    code: 'BIO-11-19',
    title: 'Chemical Coordination and Integration (p. 567)',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 32,
    guidance_summary: 'Unit V – Human Physiology (Class XI p. 567). Memorize every gland, hormone, target, disorder, and membrane-bound vs intracellular receptor mechanism.',
    key_points: [
      'Hypothalamus synthesizes Oxytocin & ADH (posterior pituitary only stores & releases them)',
      'Thyroid: T₃/T₄ (BMR, RBC formation) & TCT (lowers blood Ca²⁺); Parathyroid: PTH (raises blood Ca²⁺)',
      'Adrenal cortex: Mineralocorticoids (Aldosterone), Glucocorticoids (Cortisol), Sex corticoids; Medulla: Epinephrine/NE',
      'Steroid & iodothyronines → intracellular receptors (gene expression); Peptide/epinephrine → 2nd messengers (cAMP, IP₃, Ca²⁺)'
    ],
    common_traps: [
      'Thinking posterior pituitary synthesizes ADH/Oxytocin (synthesized by Hypothalamus!)',
      'Confusing TCT (hypocalcemic) with PTH (hypercalcemic)'
    ]
  },

  // ==================== PHYSICS (22 Exact User Chapters) ====================
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-01',
    title: '1. Magnetism & Matter',
    weightage_pct: 2.5,
    priority: 'Medium',
    study_order: 1,
    guidance_summary: 'Target weightage: ~1 Q. Focus on bar magnet dipole equivalence, Earth magnetism elements (dip angle), and Dia/Para/Ferromagnetic properties & Curie law.',
    key_points: [
      'Torque τ = MB sinθ; Potential energy U = −MB cosθ',
      'Dia (χ < 0, μ_r < 1, repelled), Para (χ > 0 small, χ ∝ 1/T Curie law), Ferro (χ >> 1, hysteresis)',
      'Gauss Law in magnetism: ∮B·dA = 0 (monopoles do not exist)'
    ],
    common_traps: [
      'Confusing temperature dependence of diamagnetic (independent of T) vs paramagnetic (χ ∝ 1/T)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-02',
    title: '2. EMI',
    weightage_pct: 2.5,
    priority: 'Medium',
    study_order: 2,
    guidance_summary: 'Target weightage: ~1 Q. Master Faraday Law, Lenz Law (energy conservation), motional EMF (Blv), and self/mutual inductance.',
    key_points: [
      'Faraday Law: ε = −dΦ/dt; Induced charge Δq = ΔΦ / R (independent of time!)',
      'Motional EMF: ε = B l v (rod moving ⊥ to B); Rotating rod: ε = ½ B ω L²',
      'Self inductance energy: U = ½ L I²; Mutual inductance M = √(L₁L₂) (ideal coupling)'
    ],
    common_traps: [
      'Thinking induced charge depends on speed/time of flux change (Δq = ΔΦ/R depends only on flux change & R)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-03',
    title: '3. AC',
    weightage_pct: 4.0,
    priority: 'High',
    study_order: 3,
    guidance_summary: 'Target weightage: ~1 (or) 2 Qs. Drill RMS vs peak values, phasor diagrams, series LCR resonance, quality factor, and average AC power.',
    key_points: [
      'I_rms = I₀ / √2; X_L = ωL (current lags V by 90°); X_C = 1/(ωC) (current leads V by 90°)',
      'LCR Resonance: ω₀ = 1/√(LC), Z = R, power factor cosφ = R/Z = 1',
      'Average power P = V_rms I_rms cosφ (wattless current when φ = 90°)'
    ],
    common_traps: [
      'Using peak values V₀, I₀ instead of RMS values in AC power formula',
      'Forgetting transformer works ONLY on AC, never DC'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-04',
    title: '4. Dual Nature',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 4,
    guidance_summary: 'Target weightage: ~1 Q. Guaranteed high-ROI! Master Einstein photoelectric equation, stopping potential graphs, and de Broglie wavelength.',
    key_points: [
      'K_max = eV₀ = hν − φ₀; Photon energy E(eV) ≈ 12400 / λ(Å)',
      'Stopping potential V₀ depends ONLY on frequency; Saturation current ∝ intensity',
      'De Broglie wavelength: λ = h / √(2mK); Electron accelerated by V volts: λ ≈ 12.27 / √V Å'
    ],
    common_traps: [
      'Expecting photoelectric emission when ν < ν₀ by increasing intensity (emission stops completely if ν < ν₀!)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-05',
    title: '5. EM Waves',
    weightage_pct: 3.5,
    priority: 'High',
    study_order: 5,
    guidance_summary: 'Target weightage: ~1 (or) 2 Qs. Easiest full marks in Physics! Master displacement current, E/B = c, E × B propagation direction, and EM spectrum wavelength order.',
    key_points: [
      'Speed c = 1/√(μ₀ε₀) = E₀ / B₀; Energy density u_E = u_B = ½ ε₀ E_rms²',
      'Direction of propagation is along E × B; E and B are in phase and perpendicular',
      'Spectrum (λ decreasing): Radio > Micro > IR > Visible > UV > X-rays > Gamma'
    ],
    common_traps: [
      'Reversing E × B right-hand rule for propagation direction',
      'Thinking E and B have a 90° phase difference in EM waves (they are in SAME phase!)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-06',
    title: '6. Atoms',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 6,
    guidance_summary: 'Target weightage: ~1 Q. Master Bohr postulates, r_n, v_n, E_n scaling with n and Z, and Hydrogen spectral series (Lyman, Balmer, Paschen).',
    key_points: [
      'Bohr radius r_n = 0.529 (n²/Z) Å; Velocity v_n = 2.18×10⁶ (Z/n) m/s; Energy E_n = −13.6 (Z²/n²) eV',
      'Angular momentum L = n h / (2π); KE = −E, PE = 2E',
      '1/λ = R Z² (1/n₁² − 1/n₂²): Lyman (UV, n₁=1), Balmer (Visible, n₁=2), Paschen (IR, n₁=3)'
    ],
    common_traps: [
      'Forgetting Z² factor for He⁺ (Z=2) or Li²⁺ (Z=3) energy levels'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-07',
    title: '7. Nuclei',
    weightage_pct: 3.0,
    priority: 'High',
    study_order: 7,
    guidance_summary: 'Target weightage: ~1 Q. Focus on nuclear radius R = R₀A^(1/3), constant nuclear density, mass defect & binding energy/nucleon curve, and α/β/γ decay.',
    key_points: [
      'Nuclear radius R = R₀ A^(1/3) (R₀ ≈ 1.2 fm); Nuclear density is independent of mass number A!',
      '1 amu = 931.5 MeV; Binding energy = Δm × 931.5 MeV; Q-value = BE_products − BE_reactants',
      'α decay: Z−2, A−4; β⁻ decay: Z+1, A same; β⁺ decay: Z−1, A same'
    ],
    common_traps: [
      'Thinking heavier nuclei have higher nuclear density (nuclear density is CONSTANT across nuclei)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-08',
    title: '8. Semiconductors',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 8,
    guidance_summary: 'Target weightage: ~1 (or) 2 Qs. Guaranteed NEET question from Logic Gates truth tables, p-n junction depletion layer, Zener voltage regulator, or rectifiers.',
    key_points: [
      'Mass action law: n_e n_h = n_i²; Intrinsic: n_e = n_h; p-type (trivalent, n_h >> n_e); n-type (pentavalent, n_e >> n_h)',
      'Forward bias: depletion width decreases, barrier lowers; Reverse bias: Zener diode acts as voltage regulator',
      'Universal gates: NAND and NOR; De Morgan: (A+B)\' = A\'·B\' and (A·B)\' = A\'+B\''
    ],
    common_traps: [
      'Thinking n-type semiconductor is negatively charged (all doped semiconductors are electrically NEUTRAL!)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-09',
    title: '9. Charge & Field',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 9,
    guidance_summary: 'Target weightage: ~2 Qs. Master Coulomb superposition, electric dipole torque & field (axial = 2 × equatorial), and Gauss Law symmetry.',
    key_points: [
      'Coulomb force: F = k q₁q₂ / r² (in medium K: F_med = F_air / K)',
      'Dipole: E_axial = 2kp/r³, E_equatorial = kp/r³ (opposite to p); Torque τ = p × E',
      'Gauss Law: Φ = q_in / ε₀; Hollow charged sphere E = 0 inside, kQ/r² outside'
    ],
    common_traps: [
      'Assuming E = 0 inside hollow sphere means V = 0 (V is non-zero constant kQ/R!)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-10',
    title: '10. Ray Optics (Prism, Lenses, Optical Instruments)',
    weightage_pct: 4.5,
    priority: 'High',
    study_order: 10,
    guidance_summary: 'Target weightage: ~1 (or) 2 Qs. Cartesian sign convention solves 90% of mirror/lens problems; drill TIR critical angle, prism minimum deviation, and telescope/microscope magnification.',
    key_points: [
      'Mirror: 1/v + 1/u = 1/f; Lens: 1/v − 1/u = 1/f; Lens Maker: 1/f = (μ_rel − 1)(1/R₁ − 1/R₂)',
      'Prism minimum deviation (i = e, r₁ = r₂ = A/2): μ = sin((A + δ_m)/2) / sin(A/2); Thin prism δ = (μ−1)A',
      'TIR: sin(i_c) = 1/μ_rel (denser → rarer); Telescope M = f_o / f_e, length = f_o + f_e'
    ],
    common_traps: [
      'Wrong Cartesian sign for u, v, f in concave vs convex lenses/mirrors',
      'Forgetting power of lens combination P = P₁ + P₂ (convex +, concave −)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-11',
    title: '11. Potential & Capacitance',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 11,
    guidance_summary: 'Target weightage: ~2 Qs. Master equipotential surfaces, dipole potential energy, capacitor combinations, and dielectric insertion (battery connected vs disconnected).',
    key_points: [
      'E = −dV/dr; Equipotential surfaces are perpendicular to E; work done moving charge on equipotential = 0',
      'Parallel plate capacitor: C = ε₀A/d; With slab thickness t: C = ε₀A / (d − t + t/K)',
      'Dielectric K: Battery connected → V const, C↑, Q↑, U↑; Disconnected → Q const, V↓, U↓'
    ],
    common_traps: [
      'Mixing up capacitor series (1/C_eq = 1/C₁ + 1/C₂) with resistor series rules'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-12',
    title: '12. Wave Optics',
    weightage_pct: 4.0,
    priority: 'High',
    study_order: 12,
    guidance_summary: 'Target weightage: ~1 (or) 2 Qs. Focus on YDSE fringe width, intensity ratio (I_max/I_min), single-slit diffraction central maximum width, and Brewster polarization.',
    key_points: [
      'YDSE fringe width β = λD/d; In medium μ: β_med = β_air / μ',
      'Intensity ratio: I_max / I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)²',
      'Diffraction central max angular width = 2λ/a; Brewster angle tan(i_p) = μ (reflected & refracted 90° apart)'
    ],
    common_traps: [
      'Confusing YDSE fringe width (λD/d) with single-slit central maximum linear width (2λD/a)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-13',
    title: '13. Units & Measurements',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 13,
    guidance_summary: 'Target weightage: ~2 Qs. Master dimensional analysis (eliminates wrong NEET options fast!), percentage error propagation, and Vernier/Screw gauge least count.',
    key_points: [
      'Percentage error: Z = A^a B^b / C^c → ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C) (errors ALWAYS add)',
      'Dimensional homogeneity: only quantities with same dimensions can be added or subtracted',
      'Least count: Vernier = 1 MSD − 1 VSD; Screw gauge = Pitch / Total circular scale divisions'
    ],
    common_traps: [
      'Subtracting percentage errors in the denominator instead of adding them'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-14',
    title: '14. Laws of Motion',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 14,
    guidance_summary: 'Target weightage: ~2 Qs. Draw clean Free Body Diagrams (FBDs), master pseudo force in accelerating lifts, pulley constraints, friction, and banked circular roads.',
    key_points: [
      'Impulse J = Δp = ∫F dt; Conservation of momentum when F_ext = 0',
      'Limiting friction f_max = μ_s N; Kinetic friction f_k = μ_k N; Angle of repose tanθ = μ_s',
      'Banked road with friction: v_max = √(Rg (μ + tanθ)/(1 − μ tanθ))'
    ],
    common_traps: [
      'Assuming N = mg everywhere (on incline N = mg cosθ; in lift N = m(g ± a))',
      'Treating static friction as always equal to μ_s N instead of self-adjusting up to μ_s N'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-15',
    title: '15. Work, Energy, Power',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 15,
    guidance_summary: 'Target weightage: ~2 Qs. Apply Work-Energy Theorem cleanly for variable forces, master vertical circular motion critical speeds, and 1D elastic/inelastic collisions.',
    key_points: [
      'Work-Energy Theorem: W_all = ΔK; Spring potential energy U = ½kx²',
      'Vertical circular motion: v_bottom ≥ √(5gR), v_top ≥ √(gR)',
      'Power P = F · v = dW/dt; 1D elastic collision: v_approach = v_separation'
    ],
    common_traps: [
      'Using mechanical energy conservation when non-conservative friction is doing work'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-16',
    title: '16. System of Particles',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 16,
    guidance_summary: 'Target weightage: ~3 Qs (HIGHEST Physics weightage in your plan!). Master Centre of Mass, Moment of Inertia table, Parallel/Perpendicular axis theorems, torque, angular momentum, and rolling motion.',
    key_points: [
      'Parallel Axis: I = I_cm + Md²; Perpendicular Axis (planar lamina): I_z = I_x + I_y',
      'MI: Ring MR², Disc ½MR², Hollow sphere (2/3)MR², Solid sphere (2/5)MR², Rod (about CM) ML²/12',
      'Rolling: KE_total = ½mv²(1 + k²/R²); Incline acceleration a = g sinθ / (1 + k²/R²)'
    ],
    common_traps: [
      'Applying Perpendicular Axis Theorem to 3D bodies like spheres or cylinders',
      'Forgetting rotational KE ½Iω² during rolling motion problems'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-17',
    title: '17. Gravitation',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 17,
    guidance_summary: 'Target weightage: ~2 Qs. Compare directly with Electrostatics! Master variation of g with height & depth, escape vs orbital velocity, and Kepler 3rd law.',
    key_points: [
      'g(h) = g(R/(R+h))² ≈ g(1 − 2h/R) for h << R; g(d) = g(1 − d/R)',
      'Escape velocity v_e = √(2gR) = √2 × v_orbital; Total satellite energy E = −GMm/(2r)',
      'Kepler 3rd Law: T² ∝ r³; Kepler 2nd Law: dA/dt = L/(2m) = constant'
    ],
    common_traps: [
      'Using approximate g(1 − 2h/R) when h is comparable to Earth radius R (must use exact GM/(R+h)²)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-18',
    title: '18. Thermal Properties',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 18,
    guidance_summary: 'Target weightage: ~3 Qs! High-scoring block: thermal expansion (α:β:γ = 1:2:3), calorimetry mixing, steady-state heat conduction (thermal resistance), Newton cooling, and Wien/Stefan laws.',
    key_points: [
      'Linear/Area/Volume expansion: β = 2α, γ = 3α; Thermal stress = Y α ΔT',
      'Calorimetry: Q = m s ΔT (sensible) + m L (latent); Heat current H = k A ΔT / L',
      'Stefan-Boltzmann: P = e σ A T⁴; Wien Displacement: λ_m T = b (constant)'
    ],
    common_traps: [
      'Using °C instead of Kelvin in Stefan T⁴ or Wien λ_m T formulas',
      'Forgetting latent heat when ice melts or steam condenses during calorimetry'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-19',
    title: '19. Thermodynamics',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 19,
    guidance_summary: 'Target weightage: ~3 Qs! Master Physics 1st Law sign convention, PV/VT/PT graphs, adiabatic vs isothermal slopes, and Carnot engine/refrigerator.',
    key_points: [
      'First Law (Physics): ΔQ = ΔU + ΔW, where ΔW = +PΔV (work BY gas); ΔU = n C_v ΔT (always!)',
      'Adiabatic: PV^γ = const, TV^(γ−1) = const; Adiabatic slope = γ × isothermal slope',
      'Carnot η = 1 − T_sink/T_source (T in Kelvin!); Refrigerator COP β = (1 − η)/η'
    ],
    common_traps: [
      'Substituting °C instead of Kelvin in Carnot efficiency',
      'Confusing Physics work convention (+PΔV) with Chemistry (−PΔV)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '11',
    code: 'PHY-20',
    title: '20. KTG',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 20,
    guidance_summary: 'Target weightage: ~3 Qs! Easy formula marks: ideal gas equation, RMS/average/most probable speeds, degrees of freedom, C_p/C_v/γ mixtures, and mean free path.',
    key_points: [
      'v_rms = √(3RT/M), v_avg = √(8RT/πM), v_mp = √(2RT/M) → v_rms > v_avg > v_mp',
      'Degrees of freedom f: Monoatomic = 3, Diatomic (rigid) = 5, Polyatomic = 6; γ = 1 + 2/f',
      'Mean free path λ = 1 / (√2 π d² n)'
    ],
    common_traps: [
      'Using Celsius instead of Kelvin when scaling v_rms ∝ √T'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-21',
    title: '21. Moving Charges',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 21,
    guidance_summary: 'Target weightage: ~2 Qs. Master Biot-Savart shapes (circular arc, straight wire), Ampere circuital law, Lorentz force (circular/helical radius & time period), and galvanometer conversion.',
    key_points: [
      'Circular arc at center: B = (μ₀ I θ)/(4πR); Infinite straight wire: B = μ₀I/(2πd)',
      'Charged particle in uniform B: r = mv/(qB), T = 2πm/(qB) (independent of speed!)',
      'Galvanometer → Ammeter (low shunt in parallel); → Voltmeter (high R in series)'
    ],
    common_traps: [
      'Thinking magnetic force changes speed/kinetic energy (magnetic force does ZERO work!)'
    ]
  },
  {
    subject: 'Physics',
    class_level: '12',
    code: 'PHY-22',
    title: '22. Electric Current',
    weightage_pct: 5.0,
    priority: 'High',
    study_order: 22,
    guidance_summary: 'Guaranteed NEET scoring block! Practice drift velocity, stretched wire R\' = n²R, Kirchhoff loop rules, cells in series/parallel, Wheatstone/meter bridge, and bulb power.',
    key_points: [
      'Drift velocity v_d = I/(neA); Stretching n times → R\' = n²R',
      'Bulb power: Series P_eq = P₁P₂/(P₁+P₂) (lower wattage glows brighter!); Parallel P_eq = P₁+P₂',
      'Terminal voltage V = E − Ir (discharging); Kirchhoff junction (charge) & loop (energy)'
    ],
    common_traps: [
      'Using P = V²/R in series circuits where current is constant (use I²R!)'
    ]
  },

  // ==================== CHEMISTRY (13 Exact User Chapters I-XIII) ====================
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-01',
    title: 'I. Chemical Bonding',
    weightage_pct: 8.5,
    priority: 'High',
    study_order: 1,
    guidance_summary: 'Backbone of Chemistry! Master VSEPR shapes & lone pair repulsions, MOT bond order & magnetism (C₂, O₂, N₂), dipole moment vectors, Fajan rules, and H-bonding.',
    key_points: [
      'Hybridization Steric Number = ½(V + M − C + A)',
      'MOT: Up to 14 e⁻ → σ2p_z above π2p; Above 14 e⁻ → σ2p_z below π2p; Bond order = ½(N_b − N_a)',
      'C₂ (12 e⁻): BO = 2, diamagnetic, 2 π bonds only; O₂ (16 e⁻): BO = 2, paramagnetic',
      'Intramolecular H-bonding in o-nitrophenol makes it steam volatile'
    ],
    common_traps: [
      'Assuming CO⁺ has bond order 2.5 (it is 3.5!)',
      'Confusing NH₃ (1.47 D) vs NF₃ (0.24 D) dipole moment'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '12',
    code: 'CHE-02',
    title: 'II. Coordination Compounds',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 2,
    guidance_summary: 'Stick strictly to NCERT examples & tables! Master IUPAC naming, CFT splitting (Δ_o vs Δ_t), spectrochemical series, magnetic moment μ = √(n(n+2)), and isomerism.',
    key_points: [
      'Spin-only magnetic moment μ = √(n(n+2)) BM',
      'Strong field ligands (CO, CN⁻, en, NH₃) pair 3d e⁻ in octahedral complexes',
      '[Ni(CN)₄]²⁻: dsp² square planar, diamagnetic; [NiCl₄]²⁻: sp³ tetrahedral, 2 unpaired e⁻',
      'Δ_t = (4/9) Δ_o → tetrahedral complexes are almost always high spin'
    ],
    common_traps: [
      'Calling [Ni(CN)₄]²⁻ tetrahedral (it is square planar dsp²!)',
      'Missing facial-meridional (fac-mer) geometrical isomerism in [Ma₃b₃]'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-03',
    title: 'III. Organic (General)',
    weightage_pct: 9.0,
    priority: 'High',
    study_order: 3,
    guidance_summary: 'Foundation of ALL Organic Chemistry! Master IUPAC naming, homologous series, structural/stereoisomerism, Inductive/Resonance/Hyperconjugation, aromaticity, and carbocation/carbanion stability.',
    key_points: [
      'Homologous series: same functional group, members differ by −CH₂− (14 u)',
      'Stability order: Aromaticity > Resonance > Hyperconjugation > Inductive',
      'Acidic strength ∝ Conjugate base stability (−M, −I increase acidity; ortho effect in benzoic acid)',
      'Hückel aromaticity: planar, cyclic, conjugated, (4n+2) π electrons'
    ],
    common_traps: [
      'Missing hydride/methyl shift rearrangements in carbocation reactions',
      'Assuming benzyl carbocation is more stable than (CH₃)₃C⁺ (9 α-H gives 3° butyl higher stability)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '12',
    code: 'CHE-04',
    title: 'IV. Aldehydes, Ketones and Carboxylic Acids',
    weightage_pct: 8.5,
    priority: 'High',
    study_order: 4,
    guidance_summary: 'High-yield named reactions & tests! Master nucleophilic addition reactivity, Tollens/Fehling/Iodoform tests, Aldol vs Cannizzaro, Clemmensen/Wolff-Kishner, and HVZ reaction.',
    key_points: [
      'Aldol needs α-H (dil. NaOH); Cannizzaro happens when NO α-H is present (HCHO, PhCHO)',
      'Nucleophilic addition reactivity: Aldehydes > Ketones (HCHO > CH₃CHO > CH₃COCH₃)',
      'Iodoform positive: CH₃-CO- or CH₃-CH(OH)- group gives yellow CHI₃ ppt with I₂/NaOH',
      'HVZ reaction: R-CH₂-COOH + X₂ / Red P → α-halo carboxylic acid'
    ],
    common_traps: [
      'Saying Benzaldehyde gives Fehling test (aromatic aldehydes give Tollens, NOT Fehling!)',
      'Confusing Aldol (needs α-H) with Cannizzaro (no α-H)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '12',
    code: 'CHE-05',
    title: 'V. Electrochemistry',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 5,
    guidance_summary: 'Numerical goldmine! Master Nernst equation, ΔG° = −nFE°_cell, Kohlrausch law of independent migration, Faraday electrolysis laws, and electrode products.',
    key_points: [
      'Nernst Eq (298 K): E_cell = E°_cell − (0.0591 / n) log Q; ΔG° = −nFE° = −2.303 RT log K_c',
      'Molar conductivity Λ_m = κ × 1000 / M (increases on dilution; κ decreases on dilution)',
      'Kohlrausch Law: Λ°_m = ν₊λ°₊ + ν₋λ°₋',
      'Faraday 1st Law: w = ZIt = E·I·t / 96500'
    ],
    common_traps: [
      'Using wrong n (number of electrons transferred) in Nernst equation',
      'Confusing conductivity κ (decreases on dilution) with molar conductivity Λ_m (increases on dilution)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-06',
    title: 'VI. p-Block',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 6,
    guidance_summary: 'Strictly NCERT trends & structures! Master inert pair effect (Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺), diborane banana bonds, oxoacids of P/S/Cl, and Xenon fluorides.',
    key_points: [
      'Inert pair effect increases down group: Tl⁺, Pb²⁺, Bi³⁺ are more stable in lower oxidation states',
      'Diborane (B₂H₆): four 2c-2e terminal B–H bonds + two 3c-2e banana B–H–B bonds',
      'H₃PO₂ (monobasic, 2 P-H bonds), H₃PO₃ (dibasic, 1 P-H), H₃PO₄ (tribasic, 0 P-H)',
      'Noble gas fluorides: XeF₂ (linear, sp³d), XeF₄ (square planar, sp³d²), XeF₆ (distorted octahedral)'
    ],
    common_traps: [
      'Calling H₃PO₃ tribasic (it has only 2 −OH groups → dibasic!)',
      'Forgetting NCl₃ hydrolyzes differently from PCl₃ (gives NH₃ + HOCl vs H₃PO₃ + HCl)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-07',
    title: 'VII. Thermodynamics',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 7,
    guidance_summary: 'Watch IUPAC Chemistry sign convention (w = −P_ext ΔV)! Master ΔH = ΔU + Δn_g RT, Hess Law / bond enthalpies, and ΔG = ΔH − TΔS spontaneity table.',
    key_points: [
      'First Law (Chemistry): ΔU = q + w, where w = −P_ext (V₂ − V₁)',
      'ΔH = ΔU + Δn_g RT (only count gaseous moles!)',
      'Spontaneity: ΔG = ΔH − TΔS < 0; ΔG° = −2.303 RT log K_eq',
      'Entropy ΔS increases during melting, vaporization, mixing, and ↑n_g'
    ],
    common_traps: [
      'Including solids/liquids in Δn_g calculation',
      'Using Physics work sign (+PΔV) in Chemistry IUPAC questions'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-08',
    title: 'VIII. Equilibrium',
    weightage_pct: 8.0,
    priority: 'High',
    study_order: 8,
    guidance_summary: 'Covers Chemical + Ionic Equilibrium. Master K_p = K_c(RT)^Δn_g, Le Chatelier shifts, pH of weak acids/salts, Henderson buffer equation, and K_sp common ion effect.',
    key_points: [
      'K_p = K_c (RT)^(Δn_g); Equilibrium constant changes ONLY with temperature',
      'Acidic buffer: pH = pK_a + log([Salt]/[Acid]); Basic buffer: pOH = pK_b + log([Salt]/[Base])',
      'Salt hydrolysis: Strong base + weak acid → pH > 7; Weak base + strong acid → pH < 7',
      'Precipitation occurs when ionic product Q_sp > K_sp'
    ],
    common_traps: [
      'Thinking catalyst changes K_eq (catalyst speeds up both forward & reverse equally)',
      'Assuming pH + pOH = 14 at all temperatures (only at 25°C; at 90°C neutral pH < 7!)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '12',
    code: 'CHE-09',
    title: 'IX. Alcohols, Phenols & Ethers',
    weightage_pct: 7.5,
    priority: 'High',
    study_order: 9,
    guidance_summary: 'Master Lucas test (3° > 2° > 1°), acidic strength of substituted phenols, Reimer-Tiemann, Kolbe reaction, dehydration of alcohols, and Williamson ether synthesis.',
    key_points: [
      'Lucas test (conc. HCl + anhyd. ZnCl₂): 3° immediate turbidity, 2° ~5 min, 1° no turbidity at room temp',
      'Phenol reactions: Reimer-Tiemann (CHCl₃ + NaOH → Salicylaldehyde); Kolbe (CO₂ + NaOH → Salicylic acid)',
      'Williamson synthesis: R-X (1° best!) + R\'-O⁻Na⁺ → R-O-R\' (3° halide gives alkene elimination!)',
      'Alcohol dehydration (conc. H₂SO₄): 3° > 2° > 1° (carbocation intermediate, rearrangement possible)'
    ],
    common_traps: [
      'Using 3° alkyl halide with alkoxide in Williamson synthesis (undergoes E2 elimination to alkene!)',
      'Forgetting HI cleavage of C₆H₅-O-CH₃ ALWAYS gives Phenol + CH₃I (never iodobenzene!)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '12',
    code: 'CHE-10',
    title: 'X. Biomolecules',
    weightage_pct: 6.5,
    priority: 'High',
    study_order: 10,
    guidance_summary: 'Direct NCERT overlap with Biology! Memorize reducing vs non-reducing sugars (sucrose!), glycosidic linkages, essential amino acids, protein structures, DNA vs RNA bases, and vitamins.',
    key_points: [
      'All monosaccharides, maltose & lactose are reducing sugars; Sucrose (α-D-glucose C1 – β-D-fructose C2) is NON-reducing',
      'Starch = Amylose (α-1,4, soluble) + Amylopectin (α-1,4 & α-1,6, branched); Cellulose = β-1,4',
      'Essential amino acids (PVT TIM HALL): Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys',
      'Fat-soluble vitamins: A, D, E, K; Water-soluble: B-complex, C (B₁₂ stored in liver!)'
    ],
    common_traps: [
      'Calling Sucrose a reducing sugar (both anomeric carbons are locked in glycosidic bond!)',
      'Confusing Uracil (RNA only) with Thymine (DNA only)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-11',
    title: 'XI. Hydrocarbons',
    weightage_pct: 8.5,
    priority: 'High',
    study_order: 11,
    guidance_summary: 'Master Wurtz reaction, halogenation selectivity, Markovnikov vs Peroxide effect (HBr only!), ozonolysis, acidic terminal alkyne H, and benzene electrophilic substitution.',
    key_points: [
      'Markovnikov: carbocation intermediate (watch for rearrangement!); Peroxide effect: ONLY HBr (anti-Markovnikov)',
      'Reductive ozonolysis (O₃, Zn/H₂O): cleaves C=C into aldehydes/ketones',
      'Terminal alkynes (R-C≡CH) are acidic (react with Na, ammoniacal AgNO₃ / Cu₂Cl₂)',
      'o/p-directors (+M / +I, halogens are o/p but deactivating); m-directors (−NO₂, −CN, −CHO, −COOH)'
    ],
    common_traps: [
      'Applying peroxide effect to HCl or HI (ONLY works with HBr!)',
      'Forgetting halogens on benzene are deactivating yet ortho/para-directing'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '12',
    code: 'CHE-12',
    title: 'XII. f-Block',
    weightage_pct: 6.0,
    priority: 'High',
    study_order: 12,
    guidance_summary: 'High-yield NCERT memorization! Master Lanthanoid contraction & consequences (Zr/Hf radii, basicity drop), common +3 oxidation state + exceptions (Ce⁴⁺, Eu²⁺, Yb²⁺), Gd configuration, and Actinoids.',
    key_points: [
      'Lanthanoids common oxidation state = +3; Ce⁴⁺ (4f⁰, strong oxidant), Eu²⁺ & Yb²⁺ (4f⁷ & 4f¹⁴, strong reductants)',
      'Gadolinium (Gd, Z=64): [Xe] 4f⁷ 5d¹ 6s² (half-filled 4f stability)',
      'Lanthanoid contraction (poor shielding by 4f e⁻): causes Zr (4d) and Hf (5d) to have nearly identical atomic radii; hydroxide basicity decreases La(OH)₃ → Lu(OH)₃',
      'Actinoids show wider range of oxidation states (+3 to +7) because 5f, 6d, 7s energies are comparable'
    ],
    common_traps: [
      'Putting 8 electrons in 4f for Gadolinium instead of [Xe] 4f⁷ 5d¹ 6s²',
      'Saying Lu(OH)₃ is more basic than La(OH)₃ (basicity DECREASES across lanthanoids!)'
    ]
  },
  {
    subject: 'Chemistry',
    class_level: '11',
    code: 'CHE-13',
    title: 'XIII. Periodic Table',
    weightage_pct: 7.0,
    priority: 'High',
    study_order: 13,
    guidance_summary: 'Essential foundation! Master atomic/ionic radii (isoelectronic species), Ionization Enthalpy exceptions, Electron Gain Enthalpy exceptions (Cl > F), and oxide nature.',
    key_points: [
      'Isoelectronic radii: more negative charge → larger radius; more positive → smaller (N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺)',
      'IE₁ exceptions: Be > B (2s² full subshell), N > O (2p³ half-filled)',
      'Electron gain enthalpy (most negative): Cl > F > Br > I; S > O; Noble gases have +ve Δ_eg H',
      'Oxides: Metals basic, Non-metals acidic; Amphoteric: Al₂O₃, ZnO, PbO, SnO, BeO; Neutral: CO, NO, N₂O'
    ],
    common_traps: [
      'Saying Fluorine has more negative electron gain enthalpy than Chlorine (Chlorine is highest!)',
      'Forgetting N₂O, NO, and CO are neutral oxides (not acidic!)'
    ]
  }
];

module.exports = { SYLLABUS_UNITS };
