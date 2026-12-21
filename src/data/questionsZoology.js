// 45 Original PYQ-Pattern Zoology Questions mapped to the user's 13 Zoology units

const ZOOLOGY_QUESTIONS = [
  // BIO-12-02 Human Reproduction (4)
  {
    unit_code: 'BIO-12-02', subject: 'Zoology', topic: 'Human Reproduction',
    question_text: 'Completion of the second meiotic division of a human secondary oocyte takes place:',
    options: [
      'Before ovulation inside the Graafian follicle',
      'At the moment of sperm entry into the ovum cytoplasm',
      'During implantation in the endometrium',
      'Immediately after menstruation'
    ],
    correct_index: 1,
    explanation: 'The secondary oocyte remains arrested at Metaphase II until sperm penetration triggers completion of Meiosis II.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Medium', ncert_ref: 'Human Reproduction (p. 37)'
  },
  {
    unit_code: 'BIO-12-02', subject: 'Zoology', topic: 'Human Reproduction',
    question_text: 'Which testicular cells secrete androgens (such as testosterone) upon stimulation by LH?',
    options: ['Sertoli cells', 'Leydig (interstitial) cells', 'Spermatogonia', 'Primary spermatocytes'],
    correct_index: 1,
    explanation: 'Leydig cells in the interstitial spaces synthesize and secrete testicular hormones called androgens.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Reproduction (p. 37)'
  },
  {
    unit_code: 'BIO-12-02', subject: 'Zoology', topic: 'Human Reproduction',
    question_text: 'Which hormones are secreted EXCLUSIVELY during pregnancy by the human placenta (along with ovary for relaxin)?',
    options: ['FSH, LH, Prolactin', 'hCG, hPL, and Relaxin', 'Oxytocin and TSH', 'Estrogen and Growth Hormone'],
    correct_index: 1,
    explanation: 'Human chorionic gonadotropin (hCG), human placental lactogen (hPL), and relaxin are produced in women only during pregnancy.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Reproduction (p. 37)'
  },
  {
    unit_code: 'BIO-12-02', subject: 'Zoology', topic: 'Human Reproduction',
    question_text: 'How many spermatozoa are produced from 25 primary spermatocytes and how many ova from 25 primary oocytes respectively?',
    options: ['100 sperms and 100 ova', '100 sperms and 25 ova', '50 sperms and 25 ova', '25 sperms and 25 ova'],
    correct_index: 1,
    explanation: '1 primary spermatocyte → 4 sperms (25 × 4 = 100); 1 primary oocyte → 1 functional ovum + polar bodies (25 × 1 = 25).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Reproduction (p. 37)'
  },

  // BIO-12-03 Reproductive Health (3)
  {
    unit_code: 'BIO-12-03', subject: 'Zoology', topic: 'Reproductive Health',
    question_text: 'In Assisted Reproductive Technology (ART), transferring an embryo with MORE than 8 blastomeres directly into the uterus is termed:',
    options: ['ZIFT', 'GIFT', 'IUT', 'ICSI'],
    correct_index: 2,
    explanation: 'Up to 8 blastomeres → fallopian tube (ZIFT); more than 8 blastomeres → uterus (IUT – Intra Uterine Transfer).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Reproductive Health (p. 79)'
  },
  {
    unit_code: 'BIO-12-03', subject: 'Zoology', topic: 'Reproductive Health',
    question_text: 'Which of the following is a hormone-releasing Intra-Uterine Device (IUD)?',
    options: ['Lippes loop', 'CuT', 'Multiload 375', 'LNG-20'],
    correct_index: 3,
    explanation: 'Progestasert and LNG-20 are hormone-releasing IUDs that make the uterus unsuitable for implantation.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Reproductive Health (p. 79)'
  },
  {
    unit_code: 'BIO-12-03', subject: 'Zoology', topic: 'Reproductive Health',
    question_text: 'Which group of Sexually Transmitted Infections (STIs) is NOT completely curable even if detected early?',
    options: [
      'Gonorrhoea, Syphilis, Chlamydiasis',
      'Hepatitis-B, Genital herpes, HIV infection',
      'Syphilis, Trichomoniasis, Genital warts',
      'Chlamydiasis, Gonorrhoea, Genital warts'
    ],
    correct_index: 1,
    explanation: 'Except for Hepatitis-B, genital herpes, and HIV infections, other STIs are completely curable if detected early and treated properly.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Reproductive Health (p. 79)'
  },

  // BIO-12-06 Evolution (4)
  {
    unit_code: 'BIO-12-06', subject: 'Zoology', topic: 'Evolution',
    question_text: 'Flippers of Penguins (birds) and Dolphins (mammals) represent:',
    options: [
      'Homologous organs from divergent evolution',
      'Analogous organs from convergent evolution',
      'Vestigial structures',
      'Atavism'
    ],
    correct_index: 1,
    explanation: 'Different anatomical origins performing the same swimming function → analogous structures due to convergent evolution.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Evolution (p. 179)'
  },
  {
    unit_code: 'BIO-12-06', subject: 'Zoology', topic: 'Evolution',
    question_text: 'In a large randomly mating population in Hardy–Weinberg equilibrium, the recessive allele frequency q = 0.2. What is the frequency of heterozygous carriers (Aa)?',
    options: ['0.04', '0.16', '0.32', '0.64'],
    correct_index: 2,
    explanation: 'p = 1 − 0.2 = 0.8. Heterozygote frequency = 2pq = 2 × 0.8 × 0.2 = 0.32.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Evolution (p. 179)'
  },
  {
    unit_code: 'BIO-12-06', subject: 'Zoology', topic: 'Evolution',
    question_text: 'The cranial capacity of Homo habilis, Homo erectus, and Neanderthal man were respectively around:',
    options: [
      '1400 cc, 900 cc, 650–800 cc',
      '650–800 cc, 900 cc, 1400 cc',
      '900 cc, 1400 cc, 650 cc',
      '500 cc, 650 cc, 900 cc'
    ],
    correct_index: 1,
    explanation: 'Homo habilis (650–800 cc) → Homo erectus (900 cc) → Neanderthal man (1400 cc).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Medium', ncert_ref: 'Evolution (p. 179)'
  },
  {
    unit_code: 'BIO-12-06', subject: 'Zoology', topic: 'Evolution',
    question_text: 'Thorns of Bougainvillea and tendrils of Cucurbita are classic examples of:',
    options: ['Analogous structures', 'Homologous structures', 'Vestigial organs', 'Convergent evolution'],
    correct_index: 1,
    explanation: 'Both arise from axillary buds (same anatomical origin) but serve different functions (protection vs climbing) → homology.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Evolution (p. 179)'
  },

  // BIO-12-07 Human Health and Disease (4)
  {
    unit_code: 'BIO-12-07', subject: 'Zoology', topic: 'Human Health & Disease',
    question_text: 'The yellowish fluid colostrum secreted during the initial days of lactation is rich in which class of antibody?',
    options: ['IgG', 'IgM', 'IgA', 'IgE'],
    correct_index: 2,
    explanation: 'Colostrum contains abundant IgA antibodies, conferring passive immunity to the newborn.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Health and Disease (p. 213)'
  },
  {
    unit_code: 'BIO-12-07', subject: 'Zoology', topic: 'Human Health & Disease',
    question_text: 'Which stage of Plasmodium is infectious to humans when injected by an infected female Anopheles mosquito?',
    options: ['Gametocytes', 'Sporozoites', 'Merozoites', 'Ookinete'],
    correct_index: 1,
    explanation: 'Plasmodium enters the human body as sporozoites through the bite of an infected female Anopheles mosquito.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Health and Disease (p. 213)'
  },
  {
    unit_code: 'BIO-12-07', subject: 'Zoology', topic: 'Human Health & Disease',
    question_text: 'Typhoid fever caused by Salmonella typhi can be confirmed by which diagnostic test?',
    options: ['ELISA test', 'Widal test', 'Western blot', 'Mantoux test'],
    correct_index: 1,
    explanation: 'Typhoid fever is confirmed by the Widal test (ELISA is used for HIV/AIDS).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Health and Disease (p. 213)'
  },
  {
    unit_code: 'BIO-12-07', subject: 'Zoology', topic: 'Human Health & Disease',
    question_text: 'Morphine and heroin (smack) are extracted from the latex of which plant?',
    options: ['Cannabis sativa', 'Erythroxylum coca', 'Papaver somniferum', 'Atropa belladonna'],
    correct_index: 2,
    explanation: 'Opioids (morphine, heroin) are obtained from the latex of poppy plant Papaver somniferum.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Human Health and Disease (p. 213)'
  },

  // BIO-11-04 Animal Kingdom (4)
  {
    unit_code: 'BIO-11-04', subject: 'Zoology', topic: 'Animal Kingdom',
    question_text: 'Bilaterally symmetrical, triploblastic, and acoelomate animals belong to phylum:',
    options: ['Ctenophora', 'Platyhelminthes', 'Aschelminthes', 'Annelida'],
    correct_index: 1,
    explanation: 'Platyhelminthes (flatworms) are bilaterally symmetrical, triploblastic, acoelomate organisms with flame cells.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Animal Kingdom (p. 87)'
  },
  {
    unit_code: 'BIO-11-04', subject: 'Zoology', topic: 'Animal Kingdom',
    question_text: 'Which characteristic combination belongs specifically to Phylum Ctenophora?',
    options: [
      'Choanocytes and water canal system',
      'Eight external rows of ciliated comb plates and bioluminescence',
      'Cnidoblasts and metagenesis',
      'Water vascular system and tube feet'
    ],
    correct_index: 1,
    explanation: 'Ctenophores (sea walnuts/comb jellies) possess 8 external rows of ciliated comb plates and show bioluminescence.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Animal Kingdom (p. 87)'
  },
  {
    unit_code: 'BIO-11-04', subject: 'Zoology', topic: 'Animal Kingdom',
    question_text: 'Which of the following is a jawless vertebrate belonging to Class Cyclostomata?',
    options: ['Petromyzon (Lamprey)', 'Scoliodon (Dog fish)', 'Exocoetus (Flying fish)', 'Trygon (Sting ray)'],
    correct_index: 0,
    explanation: 'Petromyzon and Myxine are jawless vertebrates (Agnatha) in Class Cyclostomata.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Animal Kingdom (p. 87)'
  },
  {
    unit_code: 'BIO-11-04', subject: 'Zoology', topic: 'Animal Kingdom',
    question_text: 'In which phylum do adults exhibit radial symmetry while larvae show bilateral symmetry, along with a water vascular system?',
    options: ['Mollusca', 'Echinodermata', 'Porifera', 'Arthropoda'],
    correct_index: 1,
    explanation: 'Echinoderms have radial adults, bilateral larvae, and a distinctive water vascular system.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Animal Kingdom (p. 87)'
  },

  // BIO-11-07 Structural Organisation in Animals (3)
  {
    unit_code: 'BIO-11-07', subject: 'Zoology', topic: 'Structural Organisation in Animals',
    question_text: 'Ciliated epithelium is mainly located on the inner surface of hollow organs such as:',
    options: [
      'Bronchioles and Fallopian tubes',
      'Intestine and Stomach',
      'Alveoli and Blood vessels',
      'Sweat glands and Pancreatic duct'
    ],
    correct_index: 0,
    explanation: 'Ciliated epithelium moves particles or mucus in a specific direction in bronchioles and fallopian tubes.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Structural Organisation in Animals (p. 197)'
  },
  {
    unit_code: 'BIO-11-07', subject: 'Zoology', topic: 'Structural Organisation in Animals',
    question_text: 'Which cell junctions facilitate rapid transfer of ions and small molecules between adjacent animal cells?',
    options: ['Tight junctions', 'Adhering junctions', 'Gap junctions', 'Desmosomes'],
    correct_index: 2,
    explanation: 'Gap junctions connect the cytoplasm of adjoining cells for rapid ion/molecule communication.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Structural Organisation in Animals (p. 197)'
  },
  {
    unit_code: 'BIO-11-07', subject: 'Zoology', topic: 'Structural Organisation in Animals',
    question_text: 'How many chambers are present in the heart of a frog (Rana tigrina), and what is the state of its RBCs?',
    options: [
      '2 chambers; enucleated RBCs',
      '3 chambers (2 atria, 1 ventricle); nucleated RBCs',
      '4 chambers; nucleated RBCs',
      '3 chambers; enucleated RBCs'
    ],
    correct_index: 1,
    explanation: 'Frogs have a 3-chambered heart (2 atria + 1 ventricle) and oval, nucleated RBCs containing haemoglobin.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Structural Organisation in Animals (p. 197)'
  },

  // BIO-11-09 Biomolecules (3)
  {
    unit_code: 'BIO-11-09', subject: 'Zoology', topic: 'Biomolecules',
    question_text: 'Inhibition of succinic dehydrogenase by malonate (which structurally resembles succinate) is a classic example of:',
    options: ['Non-competitive inhibition', 'Allosteric modulation', 'Competitive inhibition', 'Irreversible inhibition'],
    correct_index: 2,
    explanation: 'Malonate competes with succinate for the enzyme active site (increases K_m, V_max unchanged).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Biomolecules (p. 263)'
  },
  {
    unit_code: 'BIO-11-09', subject: 'Zoology', topic: 'Biomolecules',
    question_text: 'Identify the most abundant protein in the animal world and the most abundant protein in the whole biosphere respectively:',
    options: ['RuBisCO and Collagen', 'Collagen and RuBisCO', 'Insulin and Trypsin', 'Myosin and RuBisCO'],
    correct_index: 1,
    explanation: 'Collagen is the most abundant protein in animals; RuBisCO is the most abundant protein across the entire biosphere.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Biomolecules (p. 263)'
  },
  {
    unit_code: 'BIO-11-09', subject: 'Zoology', topic: 'Biomolecules',
    question_text: 'Which secondary metabolite from the NCERT table is classified as a lectin?',
    options: ['Morphine', 'Concanavalin A', 'Ricin', 'Curcumin'],
    correct_index: 1,
    explanation: 'Concanavalin A is a lectin; Morphine is an alkaloid; Ricin is a toxin; Curcumin is a drug.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Medium', ncert_ref: 'Biomolecules (p. 263)'
  },

  // BIO-11-14 Breathing and Exchange of Gases (3)
  {
    unit_code: 'BIO-11-14', subject: 'Zoology', topic: 'Breathing & Exchange of Gases',
    question_text: 'Which conditions at the alveoli favour the formation of oxyhaemoglobin?',
    options: [
      'High pO₂, low pCO₂, lesser H⁺, lower temperature',
      'Low pO₂, high pCO₂, higher H⁺, higher temperature',
      'High pO₂, high pCO₂, lesser H⁺, higher temperature',
      'Low pO₂, low pCO₂, higher H⁺, lower temperature'
    ],
    correct_index: 0,
    explanation: 'Alveoli have high pO₂, low pCO₂, less H⁺ concentration, and lower temperature—all promoting O₂ binding to Hb.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Breathing and Exchange of Gases (p. 417)'
  },
  {
    unit_code: 'BIO-11-14', subject: 'Zoology', topic: 'Breathing & Exchange of Gases',
    question_text: 'Approximately what percentage of CO₂ is transported in blood in the form of bicarbonate ions (HCO₃⁻)?',
    options: ['7%', '20–25%', '70%', '97%'],
    correct_index: 2,
    explanation: 'About 70% of CO₂ is carried as bicarbonate (HCO₃⁻), 20–25% as carbamino-haemoglobin, and 7% dissolved in plasma.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Breathing and Exchange of Gases (p. 417)'
  },
  {
    unit_code: 'BIO-11-14', subject: 'Zoology', topic: 'Breathing & Exchange of Gases',
    question_text: 'Vital Capacity (VC) of the human lungs is equal to:',
    options: ['TV + IRV', 'ERV + RV', 'TV + IRV + ERV', 'TV + IRV + ERV + RV'],
    correct_index: 2,
    explanation: 'Vital Capacity = ERV + TV + IRV (maximum volume of air a person can breathe in after forced expiration).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Breathing and Exchange of Gases (p. 417)'
  },

  // BIO-11-15 Body Fluids and Circulation (4)
  {
    unit_code: 'BIO-11-15', subject: 'Zoology', topic: 'Body Fluids & Circulation',
    question_text: 'In a standard electrocardiogram (ECG), the QRS complex represents:',
    options: [
      'Depolarisation of atria',
      'Depolarisation of ventricles',
      'Repolarisation of ventricles',
      'Repolarisation of atria'
    ],
    correct_index: 1,
    explanation: 'P wave = atrial depolarisation; QRS = ventricular depolarisation; T wave = ventricular repolarisation.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Body Fluids and Circulation (p. 447)'
  },
  {
    unit_code: 'BIO-11-15', subject: 'Zoology', topic: 'Body Fluids & Circulation',
    question_text: 'The first heart sound "LUB" is produced due to:',
    options: [
      'Closure of semilunar valves',
      'Closure of tricuspid and bicuspid (AV) valves',
      'Opening of tricuspid and bicuspid valves',
      'Atrial systole'
    ],
    correct_index: 1,
    explanation: 'LUB marks the closure of AV valves at the start of ventricular systole; DUB marks closure of semilunar valves.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Body Fluids and Circulation (p. 447)'
  },
  {
    unit_code: 'BIO-11-15', subject: 'Zoology', topic: 'Body Fluids & Circulation',
    question_text: 'Which white blood cells are the most abundant (60–65%) and actively phagocytic in human blood?',
    options: ['Basophils', 'Eosinophils', 'Neutrophils', 'Lymphocytes'],
    correct_index: 2,
    explanation: 'Neutrophils constitute 60–65% of total WBCs and are the primary phagocytic granulocytes.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Body Fluids and Circulation (p. 447)'
  },
  {
    unit_code: 'BIO-11-15', subject: 'Zoology', topic: 'Body Fluids & Circulation',
    question_text: 'Which mineral ion plays an essential cofactor role in the blood coagulation cascade?',
    options: ['Mg²⁺', 'Ca²⁺', 'K⁺', 'Fe²⁺'],
    correct_index: 1,
    explanation: 'Calcium ions (Ca²⁺) play a very important role in clotting.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Body Fluids and Circulation (p. 447)'
  },

  // BIO-11-16 Excretory Products and their Elimination (3)
  {
    unit_code: 'BIO-11-16', subject: 'Zoology', topic: 'Excretory Products',
    question_text: 'Which segment of the renal tubule reabsorbs nearly all essential nutrients and 70–80% of electrolytes and water?',
    options: ['Distal Convoluted Tubule (DCT)', 'Proximal Convoluted Tubule (PCT)', 'Ascending limb of Loop of Henle', 'Collecting duct'],
    correct_index: 1,
    explanation: 'PCT is lined by simple cuboidal brush-border epithelium for massive reabsorption (~70–80%).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Excretory Products and their Elimination (p. 479)'
  },
  {
    unit_code: 'BIO-11-16', subject: 'Zoology', topic: 'Excretory Products',
    question_text: 'Which peptide hormone released by the heart atria causes vasodilation and acts as a check on the Renin-Angiotensin mechanism?',
    options: ['ADH (Vasopressin)', 'Aldosterone', 'Atrial Natriuretic Factor (ANF)', 'Erythropoietin'],
    correct_index: 2,
    explanation: 'Increased blood flow to heart atria triggers ANF release, causing vasodilation and lowering blood pressure.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Excretory Products and their Elimination (p. 479)'
  },
  {
    unit_code: 'BIO-11-16', subject: 'Zoology', topic: 'Excretory Products',
    question_text: 'Which group of organisms is strictly URICOTELIC (excretes nitrogenous waste as uric acid pellets/paste)?',
    options: [
      'Bony fishes and aquatic amphibians',
      'Mammals and marine fishes',
      'Reptiles, birds, land snails, and insects',
      'Earthworms and tadpoles'
    ],
    correct_index: 2,
    explanation: 'Reptiles, birds, land snails, and insects conserve maximum water by excreting uric acid.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Excretory Products and their Elimination (p. 479)'
  },

  // BIO-11-17 Locomotion and Movement (3)
  {
    unit_code: 'BIO-11-17', subject: 'Zoology', topic: 'Locomotion & Movement',
    question_text: 'During skeletal muscle contraction, which band/zone retains its exact original length?',
    options: ['I-band', 'H-zone', 'A-band', 'Distance between Z-lines'],
    correct_index: 2,
    explanation: 'During sliding filament contraction, I-band and H-zone shorten while the A-band length remains constant.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Locomotion and Movement (p. 511)'
  },
  {
    unit_code: 'BIO-11-17', subject: 'Zoology', topic: 'Locomotion & Movement',
    question_text: 'During muscle excitation, calcium ions released from sarcoplasmic reticulum bind to which subunit to unmask actin binding sites?',
    options: ['Myosin head', 'Tropomyosin', 'Troponin', 'M-line'],
    correct_index: 2,
    explanation: 'Ca²⁺ binds to a subunit of troponin on actin filaments, removing the masking of active sites for myosin.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Locomotion and Movement (p. 511)'
  },
  {
    unit_code: 'BIO-11-17', subject: 'Zoology', topic: 'Locomotion & Movement',
    question_text: 'Which pairs of ribs in humans are called "floating ribs" because they are not connected ventrally to the sternum or costal cartilage?',
    options: ['1st to 7th pairs', '8th, 9th and 10th pairs', '11th and 12th pairs', '7th and 8th pairs'],
    correct_index: 2,
    explanation: 'The last two pairs (11th and 12th) of ribs are not connected ventrally and are called floating ribs.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Locomotion and Movement (p. 511)'
  },

  // BIO-11-18 Neural Control and Coordination (3)
  {
    unit_code: 'BIO-11-18', subject: 'Zoology', topic: 'Neural Control',
    question_text: 'At resting membrane potential, the axonal sodium–potassium pump actively transports:',
    options: [
      '3 Na⁺ outwards for 2 K⁺ into the cell',
      '2 Na⁺ outwards for 3 K⁺ into the cell',
      '3 Na⁺ into the cell for 2 K⁺ outwards',
      'Equal Na⁺ and K⁺ across the membrane'
    ],
    correct_index: 0,
    explanation: 'The Na⁺/K⁺ pump exports 3 Na⁺ ions for every 2 K⁺ ions imported into the axon.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Neural Control and Coordination (p. 543)'
  },
  {
    unit_code: 'BIO-11-18', subject: 'Zoology', topic: 'Neural Control',
    question_text: 'Which part of the human forebrain contains centres that control body temperature, urge for eating, and drinking?',
    options: ['Cerebellum', 'Medulla oblongata', 'Hypothalamus', 'Pons'],
    correct_index: 2,
    explanation: 'The hypothalamus lies at the base of the thalamus and regulates body temperature, hunger, and thirst.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Neural Control and Coordination (p. 543)'
  },
  {
    unit_code: 'BIO-11-18', subject: 'Zoology', topic: 'Neural Control',
    question_text: 'Rapid depolarisation of an axonal membrane upon receiving a threshold stimulus is caused by:',
    options: [
      'Efflux of K⁺ ions',
      'Sudden influx of Na⁺ ions',
      'Influx of Cl⁻ ions',
      'Stopping of Na⁺/K⁺ pump only'
    ],
    correct_index: 1,
    explanation: 'A stimulus makes the membrane freely permeable to Na⁺, leading to rapid influx of Na⁺ and polarity reversal.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Neural Control and Coordination (p. 543)'
  },

  // BIO-11-19 Chemical Coordination and Integration (4)
  {
    unit_code: 'BIO-11-19', subject: 'Zoology', topic: 'Chemical Coordination',
    question_text: 'Which of the following hormones interacts with intracellular receptors and mainly regulates gene expression?',
    options: ['Insulin', 'Glucagon', 'Epinephrine', 'Cortisol'],
    correct_index: 3,
    explanation: 'Steroid hormones (cortisol, estrogen, testosterone) and iodothyronines enter target cells and bind intracellular receptors.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Chemical Coordination and Integration (p. 567)'
  },
  {
    unit_code: 'BIO-11-19', subject: 'Zoology', topic: 'Chemical Coordination',
    question_text: 'Oxytocin and Vasopressin (ADH) are synthesized in the ______ and transported axonally to the ______ for storage and release.',
    options: [
      'Anterior pituitary; Posterior pituitary',
      'Hypothalamus; Posterior pituitary (Neurohypophysis)',
      'Pineal gland; Anterior pituitary',
      'Thalamus; Adrenal medulla'
    ],
    correct_index: 1,
    explanation: 'Hypothalamic neurons synthesize oxytocin and vasopressin, which are stored and released by the neurohypophysis.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Chemical Coordination and Integration (p. 567)'
  },
  {
    unit_code: 'BIO-11-19', subject: 'Zoology', topic: 'Chemical Coordination',
    question_text: 'Which hormone acts as a hypercalcemic hormone (increases blood Ca²⁺ levels) by stimulating bone resorption and Ca²⁺ reabsorption?',
    options: ['Thyrocalcitonin (TCT)', 'Parathyroid hormone (PTH)', 'Melatonin', 'Aldosterone'],
    correct_index: 1,
    explanation: 'Parathyroid hormone (PTH) increases blood calcium levels, whereas TCT lowers blood calcium.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Chemical Coordination and Integration (p. 567)'
  },
  {
    unit_code: 'BIO-11-19', subject: 'Zoology', topic: 'Chemical Coordination',
    question_text: 'Underproduction of hormones by the adrenal cortex alters carbohydrate metabolism, causing acute weakness and fatigue — a condition called:',
    options: ['Cushing\'s syndrome', 'Addison\'s disease', 'Acromegaly', 'Exophthalmic goitre'],
    correct_index: 1,
    explanation: 'Hyposecretion of adrenal cortex hormones leads to Addison\'s disease.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Zoology', difficulty: 'Easy', ncert_ref: 'Chemical Coordination and Integration (p. 567)'
  }
];

module.exports = { ZOOLOGY_QUESTIONS };
