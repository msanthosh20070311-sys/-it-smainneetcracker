// 45 Original PYQ-Pattern Chemistry Questions mapped to the user's 13 Chemistry chapters

const CHEMISTRY_QUESTIONS = [
  // CHE-01 Chemical Bonding (4)
  {
    unit_code: 'CHE-01', subject: 'Chemistry', topic: 'Chemical Bonding',
    question_text: 'Which diatomic species among the following contains ONLY π-bonds according to Molecular Orbital Theory?',
    options: ['N₂', 'O₂', 'C₂', 'Be₂'],
    correct_index: 2,
    explanation: 'C₂ has 12 electrons: (σ1s)²(σ*1s)²(σ2s)²(σ*2s)²(π2px² = π2py²). Bond order is 2, and both bonds are π bonds.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'I. Chemical Bonding'
  },
  {
    unit_code: 'CHE-01', subject: 'Chemistry', topic: 'Chemical Bonding',
    question_text: 'Which molecule possesses the maximum number of lone pair–lone pair repulsions around the central atom?',
    options: ['SF₄', 'ClF₃', 'IF₅', 'XeF₂'],
    correct_index: 3,
    explanation: 'XeF₂ is sp³d hybridized with 2 bond pairs and 3 lone pairs on Xe, giving 3 lp–lp interactions (maximum among the choices).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'I. Chemical Bonding'
  },
  {
    unit_code: 'CHE-01', subject: 'Chemistry', topic: 'Chemical Bonding',
    question_text: 'Which pair of species is isoelectronic and has the exact same bond order of 3.0?',
    options: ['N₂ and NO⁺', 'O₂ and F₂', 'C₂ and N₂', 'O₂⁻ and CN⁻'],
    correct_index: 0,
    explanation: 'Both N₂ and NO⁺ have 14 total electrons and bond order 3.0.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'I. Chemical Bonding'
  },
  {
    unit_code: 'CHE-01', subject: 'Chemistry', topic: 'Chemical Bonding',
    question_text: 'Which compound exhibits intramolecular hydrogen bonding and is therefore steam-volatile?',
    options: ['p-Nitrophenol', 'o-Nitrophenol', 'Phenol', 'Ethanol'],
    correct_index: 1,
    explanation: 'o-Nitrophenol forms an intramolecular H-bond between -OH and -NO₂ groups, reducing intermolecular attraction and making it steam-volatile.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'I. Chemical Bonding'
  },

  // CHE-02 Coordination Compounds (4)
  {
    unit_code: 'CHE-02', subject: 'Chemistry', topic: 'Coordination Compounds',
    question_text: 'What are the hybridization and geometry of the complex ion [Ni(CN)₄]²⁻?',
    options: ['sp³, tetrahedral', 'dsp², square planar', 'sp³d², octahedral', 'd²sp³, octahedral'],
    correct_index: 1,
    explanation: 'Ni²⁺ (3d⁸) in presence of strong-field CN⁻ pairs up its electrons, vacating one 3d orbital → dsp² square planar, diamagnetic.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'II. Coordination Compounds'
  },
  {
    unit_code: 'CHE-02', subject: 'Chemistry', topic: 'Coordination Compounds',
    question_text: 'The spin-only magnetic moment of [Fe(CN)₆]⁴⁻ is:',
    options: ['4.90 BM', '5.92 BM', '0 BM', '1.73 BM'],
    correct_index: 2,
    explanation: 'Fe²⁺ (3d⁶) with strong-field ligand CN⁻ pairs all 6 electrons into t₂g⁶ e_g⁰ → 0 unpaired electrons → μ = 0 BM.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'II. Coordination Compounds'
  },
  {
    unit_code: 'CHE-02', subject: 'Chemistry', topic: 'Coordination Compounds',
    question_text: 'Facial and meridional (fac–mer) geometrical isomerism is exhibited by octahedral complexes of the type:',
    options: ['[Ma₄b₂]', '[Ma₃b₃]', '[Ma₅b]', '[M(AA)₃]'],
    correct_index: 1,
    explanation: 'Octahedral [Ma₃b₃] complexes (e.g., [Co(NH₃)₃(NO₂)₃]) show facial (fac) and meridional (mer) isomerism.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'II. Coordination Compounds'
  },
  {
    unit_code: 'CHE-02', subject: 'Chemistry', topic: 'Coordination Compounds',
    question_text: 'According to Crystal Field Theory, the tetrahedral splitting energy Δ_t and octahedral splitting energy Δ_o are related by:',
    options: ['Δ_t = (4/9) Δ_o', 'Δ_t = (9/4) Δ_o', 'Δ_t = (2/3) Δ_o', 'Δ_t = Δ_o'],
    correct_index: 0,
    explanation: 'In tetrahedral fields, there are fewer ligands and they do not point directly at orbitals, so Δ_t = (4/9) Δ_o.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'II. Coordination Compounds'
  },

  // CHE-03 Organic (General) (4)
  {
    unit_code: 'CHE-03', subject: 'Chemistry', topic: 'Organic (General)',
    question_text: 'Successive members of any homologous series differ from each other by a:',
    options: ['−CH₃ group (15 u)', '−CH₂− group (14 u)', '−CH− group (13 u)', '−C₂H₄− group (28 u)'],
    correct_index: 1,
    explanation: 'Adjacent members of a homologous series have the same functional group and differ by one −CH₂− unit (14 u).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'III. Organic (General)'
  },
  {
    unit_code: 'CHE-03', subject: 'Chemistry', topic: 'Organic (General)',
    question_text: 'Which of the following carbocations is the MOST stable?',
    options: ['CH₃CH₂⁺', '(CH₃)₃C⁺', 'CH₂=CH−CH₂⁺', 'CH₃⁺'],
    correct_index: 1,
    explanation: '(CH₃)₃C⁺ (tertiary butyl carbocation) is stabilized by 9 hyperconjugating α-hydrogens plus +I effect of three methyl groups.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'III. Organic (General)'
  },
  {
    unit_code: 'CHE-03', subject: 'Chemistry', topic: 'Organic (General)',
    question_text: 'Which of the following species is aromatic according to Hückel\'s (4n + 2) π-electron rule?',
    options: ['Cyclobutadiene (4 π e⁻)', 'Cyclopentadienyl anion (6 π e⁻)', 'Cyclooctatetraene (8 π e⁻)', 'Cyclopropenyl anion (4 π e⁻)'],
    correct_index: 1,
    explanation: 'Cyclopentadienyl anion (C₅H₅⁻) is planar, cyclic, completely conjugated, and has 6 π electrons (n = 1 in 4n + 2).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'III. Organic (General)'
  },
  {
    unit_code: 'CHE-03', subject: 'Chemistry', topic: 'Organic (General)',
    question_text: 'In Kjeldahl\'s method for nitrogen estimation, nitrogen present in the organic compound is quantitatively converted into:',
    options: ['Nitrogen gas (N₂)', 'Ammonium sulphate ((NH₄)₂SO₄)', 'Nitric acid (HNO₃)', 'Nitrous oxide (N₂O)'],
    correct_index: 1,
    explanation: 'Heating the organic compound with conc. H₂SO₄ converts nitrogen into (NH₄)₂SO₄, which is then boiled with NaOH to liberate NH₃.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'III. Organic (General)'
  },

  // CHE-04 Aldehydes, Ketones & Carboxylic Acids (4)
  {
    unit_code: 'CHE-04', subject: 'Chemistry', topic: 'Aldehydes, Ketones & Carboxylic Acids',
    question_text: 'Which aldehyde does NOT undergo the Cannizzaro reaction upon heating with concentrated NaOH?',
    options: ['Formaldehyde (HCHO)', 'Benzaldehyde (C₆H₅CHO)', 'Acetaldehyde (CH₃CHO)', '2,2-Dimethylpropanal'],
    correct_index: 2,
    explanation: 'Acetaldehyde (CH₃CHO) possesses 3 α-hydrogens, so it undergoes Aldol condensation rather than Cannizzaro disproportionation.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IV. Aldehydes, Ketones & Carboxylic Acids'
  },
  {
    unit_code: 'CHE-04', subject: 'Chemistry', topic: 'Aldehydes, Ketones & Carboxylic Acids',
    question_text: 'Which reagent reduces a ketone (>C=O) directly to a methylene (>CH₂) group using Zn–Hg and conc. HCl?',
    options: ['Wolff–Kishner reduction', 'Clemmensen reduction', 'Rosenmund reduction', 'Stephen reduction'],
    correct_index: 1,
    explanation: 'Clemmensen reduction uses amalgamated zinc (Zn–Hg) and conc. HCl to convert >C=O to >CH₂.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IV. Aldehydes, Ketones & Carboxylic Acids'
  },
  {
    unit_code: 'CHE-04', subject: 'Chemistry', topic: 'Aldehydes, Ketones & Carboxylic Acids',
    question_text: 'Which compound gives a yellow precipitate of iodoform (CHI₃) when warmed with I₂ and aqueous NaOH?',
    options: ['Methanal (HCHO)', 'Benzaldehyde (C₆H₅CHO)', 'Pentan-3-one', 'Propanone (CH₃COCH₃)'],
    correct_index: 3,
    explanation: 'Propanone has the CH₃–C(=O)– group required for a positive iodoform test.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IV. Aldehydes, Ketones & Carboxylic Acids'
  },
  {
    unit_code: 'CHE-04', subject: 'Chemistry', topic: 'Aldehydes, Ketones & Carboxylic Acids',
    question_text: 'In the Hell–Volhard–Zelinsky (HVZ) reaction, carboxylic acids having an α-hydrogen react with X₂ in presence of red phosphorus to give:',
    options: ['Acid halides', 'α-Halo carboxylic acids', 'Esters', 'Alcohols'],
    correct_index: 1,
    explanation: 'HVZ reaction specifically substitutes an α-hydrogen of a carboxylic acid with Cl or Br.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IV. Aldehydes, Ketones & Carboxylic Acids'
  },

  // CHE-05 Electrochemistry (4)
  {
    unit_code: 'CHE-05', subject: 'Chemistry', topic: 'Electrochemistry',
    question_text: 'During electrolysis of dilute aqueous H₂SO₄ using inert platinum electrodes, the gas liberated at the anode is:',
    options: ['Hydrogen', 'Oxygen', 'Sulphur dioxide', 'Hydrogen sulphide'],
    correct_index: 1,
    explanation: 'Water is oxidized preferentially at the anode: 2H₂O → O₂ + 4H⁺ + 4e⁻, liberating oxygen gas.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'V. Electrochemistry'
  },
  {
    unit_code: 'CHE-05', subject: 'Chemistry', topic: 'Electrochemistry',
    question_text: 'For an electrochemical cell reaction, ΔG° and standard cell potential E°_cell are related by:',
    options: ['ΔG° = +nFE°_cell', 'ΔG° = −nFE°_cell', 'ΔG° = −RT ln E°_cell', 'ΔG° = −FE°_cell / n'],
    correct_index: 1,
    explanation: 'Standard Gibbs free energy change is ΔG° = −nFE°_cell.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'V. Electrochemistry'
  },
  {
    unit_code: 'CHE-05', subject: 'Chemistry', topic: 'Electrochemistry',
    question_text: 'How many Faradays of electricity are required to deposit 1 mole of Al from molten Al₂O₃?',
    options: ['1 F', '2 F', '3 F', '6 F'],
    correct_index: 2,
    explanation: 'Al³⁺ + 3e⁻ → Al. Reducing 1 mol of Al³⁺ requires 3 moles of electrons = 3 Faradays.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'V. Electrochemistry'
  },
  {
    unit_code: 'CHE-05', subject: 'Chemistry', topic: 'Electrochemistry',
    question_text: 'On dilution of an electrolytic solution, conductivity (κ) and molar conductivity (Λ_m) respectively:',
    options: [
      'Both increase',
      'Both decrease',
      'κ decreases and Λ_m increases',
      'κ increases and Λ_m decreases'
    ],
    correct_index: 2,
    explanation: 'Number of ions per unit volume decreases on dilution so κ decreases, whereas total volume containing 1 mol electrolyte increases so Λ_m increases.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'V. Electrochemistry'
  },

  // CHE-06 p-Block (4)
  {
    unit_code: 'CHE-06', subject: 'Chemistry', topic: 'p-Block',
    question_text: 'Which oxoacid of phosphorus has TWO P–H bonds and acts as a strong reducing agent (monobasic)?',
    options: ['H₃PO₄', 'H₃PO₃', 'H₃PO₂', 'H₄P₂O₇'],
    correct_index: 2,
    explanation: 'H₃PO₂ (hypophosphorous acid) has one P=O, one P–OH, and two P–H bonds.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'VI. p-Block'
  },
  {
    unit_code: 'CHE-06', subject: 'Chemistry', topic: 'p-Block',
    question_text: 'In diborane (B₂H₆), the two bridging B–H–B bonds are:',
    options: ['2-centre 2-electron bonds', '3-centre 2-electron banana bonds', '3-centre 4-electron bonds', 'Ionic bonds'],
    correct_index: 1,
    explanation: 'Diborane has four terminal 2c–2e B–H bonds and two bridging 3c–2e (banana) B–H–B bonds.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VI. p-Block'
  },
  {
    unit_code: 'CHE-06', subject: 'Chemistry', topic: 'p-Block',
    question_text: 'Due to the inert pair effect, which oxidation state is most stable for Thallium (Tl) and Lead (Pb) respectively?',
    options: ['+3 and +4', '+1 and +2', '+1 and +4', '+3 and +2'],
    correct_index: 1,
    explanation: 'Down Groups 13 and 14, relativistic stability of the ns² pair makes Tl⁺ and Pb²⁺ more stable than Tl³⁺ and Pb⁴⁺.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VI. p-Block'
  },
  {
    unit_code: 'CHE-06', subject: 'Chemistry', topic: 'p-Block',
    question_text: 'The geometry and hybridization of Xenon tetrafluoride (XeF₄) are:',
    options: ['Tetrahedral, sp³', 'Square planar, sp³d²', 'See-saw, sp³d', 'Octahedral, sp³d²'],
    correct_index: 1,
    explanation: 'XeF₄ has 4 bond pairs and 2 lone pairs on Xe → steric number 6 (sp³d²), square planar geometry.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VI. p-Block'
  },

  // CHE-07 Thermodynamics (3)
  {
    unit_code: 'CHE-07', subject: 'Chemistry', topic: 'Thermodynamics',
    question_text: 'Under isothermal conditions, a gas expands from 0.1 L to 0.25 L against a constant external pressure of 2 bar. Using IUPAC sign convention (1 L·bar = 100 J), the work w is:',
    options: ['+30 J', '−30 J', '+15 J', '−15 J'],
    correct_index: 1,
    explanation: 'w = −P_ext (V₂ − V₁) = −2 × (0.25 − 0.10) L·bar = −0.30 × 100 J = −30 J.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'VII. Thermodynamics'
  },
  {
    unit_code: 'CHE-07', subject: 'Chemistry', topic: 'Thermodynamics',
    question_text: 'A chemical reaction has ΔH > 0 and ΔS > 0. Under what condition will this reaction be spontaneous?',
    options: ['At all temperatures', 'Never spontaneous', 'Only at high temperatures (T > ΔH/ΔS)', 'Only at low temperatures'],
    correct_index: 2,
    explanation: 'ΔG = ΔH − TΔS must be negative. When both ΔH and ΔS are positive, TΔS > ΔH at high temperatures makes ΔG < 0.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VII. Thermodynamics'
  },
  {
    unit_code: 'CHE-07', subject: 'Chemistry', topic: 'Thermodynamics',
    question_text: 'For the gaseous reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH − ΔU equals:',
    options: ['+2RT', '−2RT', '−RT', '0'],
    correct_index: 1,
    explanation: 'Δn_g = n_products(g) − n_reactants(g) = 2 − (1 + 3) = −2. Thus ΔH − ΔU = Δn_g RT = −2RT.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VII. Thermodynamics'
  },

  // CHE-08 Equilibrium (3)
  {
    unit_code: 'CHE-08', subject: 'Chemistry', topic: 'Equilibrium',
    question_text: 'What are the conjugate bases of the Brønsted acids H₂O and HF respectively?',
    options: ['H₃O⁺ and H₂F⁺', 'OH⁻ and F⁻', 'H₃O⁺ and F⁻', 'OH⁻ and H₂F⁺'],
    correct_index: 1,
    explanation: 'Removing one H⁺ gives the conjugate base: H₂O → OH⁻ and HF → F⁻.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VIII. Equilibrium'
  },
  {
    unit_code: 'CHE-08', subject: 'Chemistry', topic: 'Equilibrium',
    question_text: 'What is the pH of a 0.001 M aqueous NaOH solution at 298 K?',
    options: ['3', '11', '10', '12'],
    correct_index: 1,
    explanation: '[OH⁻] = 10⁻³ M → pOH = 3 → pH = 14 − 3 = 11.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VIII. Equilibrium'
  },
  {
    unit_code: 'CHE-08', subject: 'Chemistry', topic: 'Equilibrium',
    question_text: 'For an exothermic reversible reaction with Δn_g < 0, the equilibrium yield of products increases when:',
    options: [
      'Temperature increases and pressure decreases',
      'Temperature decreases and pressure increases',
      'A positive catalyst is added',
      'Inert gas is added at constant volume'
    ],
    correct_index: 1,
    explanation: 'By Le Chatelier\'s principle, lowering T favours the exothermic forward step, and raising P shifts toward fewer gas moles.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'VIII. Equilibrium'
  },

  // CHE-09 Alcohols, Phenols & Ethers (3)
  {
    unit_code: 'CHE-09', subject: 'Chemistry', topic: 'Alcohols, Phenols & Ethers',
    question_text: 'Heating anisole (C₆H₅OCH₃) with concentrated HI produces:',
    options: ['Iodobenzene and methanol', 'Phenol and iodomethane', 'Iodobenzene and iodomethane', 'Phenol and methanol'],
    correct_index: 1,
    explanation: 'The sp² C–O bond of phenol has partial double-bond character, so HI cleaves the O–CH₃ bond to form Phenol + CH₃I.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IX. Alcohols, Phenols & Ethers'
  },
  {
    unit_code: 'CHE-09', subject: 'Chemistry', topic: 'Alcohols, Phenols & Ethers',
    question_text: 'In the Reimer–Tiemann reaction, treating phenol with CHCl₃ and aqueous NaOH followed by acidification yields:',
    options: ['Salicylic acid', 'Salicylaldehyde', 'Picric acid', 'Benzoic acid'],
    correct_index: 1,
    explanation: 'Reimer–Tiemann introduces a −CHO group ortho to −OH on phenol, giving salicylaldehyde (2-hydroxybenzaldehyde).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IX. Alcohols, Phenols & Ethers'
  },
  {
    unit_code: 'CHE-09', subject: 'Chemistry', topic: 'Alcohols, Phenols & Ethers',
    question_text: 'With Lucas reagent (conc. HCl + anhydrous ZnCl₂) at room temperature, immediate turbidity is produced by:',
    options: ['Primary (1°) alcohol', 'Secondary (2°) alcohol', 'Tertiary (3°) alcohol', 'Methanol'],
    correct_index: 2,
    explanation: 'Tertiary alcohols form a stable 3° carbocation rapidly and yield immediate turbidity in the Lucas test.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'IX. Alcohols, Phenols & Ethers'
  },

  // CHE-10 Biomolecules (3)
  {
    unit_code: 'CHE-10', subject: 'Chemistry', topic: 'Biomolecules',
    question_text: 'Which of the following carbohydrates is a NON-reducing sugar?',
    options: ['Maltose', 'Lactose', 'Glucose', 'Sucrose'],
    correct_index: 3,
    explanation: 'In sucrose, the glycosidic bond joins C1 of α-D-glucose and C2 of β-D-fructose, leaving no free reducing group.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'X. Biomolecules'
  },
  {
    unit_code: 'CHE-10', subject: 'Chemistry', topic: 'Biomolecules',
    question_text: 'Which nitrogenous base is present in RNA but absent in DNA?',
    options: ['Adenine', 'Cytosine', 'Uracil', 'Guanine'],
    correct_index: 2,
    explanation: 'RNA contains Uracil instead of Thymine (which is present in DNA).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'X. Biomolecules'
  },
  {
    unit_code: 'CHE-10', subject: 'Chemistry', topic: 'Biomolecules',
    question_text: 'Deficiency of Vitamin C (ascorbic acid) causes:',
    options: ['Rickets', 'Scurvy', 'Beri-beri', 'Pernicious anaemia'],
    correct_index: 1,
    explanation: 'Vitamin C deficiency leads to bleeding gums and scurvy.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'X. Biomolecules'
  },

  // CHE-11 Hydrocarbons (3)
  {
    unit_code: 'CHE-11', subject: 'Chemistry', topic: 'Hydrocarbons',
    question_text: 'An alkene on reductive ozonolysis (O₃, Zn/H₂O) gives equimolar propanone and ethanal. Addition of HCl to this alkene gives as major product:',
    options: ['2-Chloro-2-methylbutane', '1-Chloro-2-methylbutane', '2-Chloro-3-methylbutane', '1-Chloropentane'],
    correct_index: 0,
    explanation: 'The alkene is (CH₃)₂C=CHCH₃ (2-methylbut-2-ene). Markovnikov addition of HCl via the 3° carbocation yields 2-chloro-2-methylbutane.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'XI. Hydrocarbons'
  },
  {
    unit_code: 'CHE-11', subject: 'Chemistry', topic: 'Hydrocarbons',
    question_text: 'Anti-Markovnikov addition in the presence of organic peroxide (Kharasch effect) occurs ONLY with:',
    options: ['HF', 'HCl', 'HBr', 'HI'],
    correct_index: 2,
    explanation: 'Only HBr has both propagation steps exothermic in the free-radical peroxide mechanism.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'XI. Hydrocarbons'
  },
  {
    unit_code: 'CHE-11', subject: 'Chemistry', topic: 'Hydrocarbons',
    question_text: 'Which substituent on a benzene ring is deactivating toward electrophilic substitution yet directs incoming groups to ortho/para positions?',
    options: ['−NO₂', '−CH₃', '−Cl', '−CHO'],
    correct_index: 2,
    explanation: 'Halogens (−Cl, −Br) deactivate the ring via strong −I effect, yet direct ortho/para via +M resonance.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'XI. Hydrocarbons'
  },

  // CHE-12 f-Block (3)
  {
    unit_code: 'CHE-12', subject: 'Chemistry', topic: 'f-Block',
    question_text: 'What is the ground-state electronic configuration of Gadolinium (Gd, Z = 64)?',
    options: ['[Xe] 4f⁸ 5d⁰ 6s²', '[Xe] 4f⁷ 5d¹ 6s²', '[Xe] 4f⁷ 5d² 6s¹', '[Xe] 4f⁶ 5d² 6s²'],
    correct_index: 1,
    explanation: 'Gd achieves extra exchange stability with half-filled 4f⁷, placing the next electron in 5d¹: [Xe] 4f⁷ 5d¹ 6s².',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'XII. f-Block'
  },
  {
    unit_code: 'CHE-12', subject: 'Chemistry', topic: 'f-Block',
    question_text: 'The nearly identical atomic radii of Zirconium (Zr) and Hafnium (Hf) are a direct consequence of:',
    options: ['Inert pair effect', 'Lanthanoid contraction', 'Jahn–Teller distortion', 'd-orbital contraction'],
    correct_index: 1,
    explanation: 'Poor shielding by 4f electrons causes steady size decrease across lanthanoids, making 4d Zr and 5d Hf nearly equal in radius.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'XII. f-Block'
  },
  {
    unit_code: 'CHE-12', subject: 'Chemistry', topic: 'f-Block',
    question_text: 'Which lanthanoid ion is well-known as a strong oxidizing agent in aqueous solution because it tends to revert to the +3 state?',
    options: ['Eu²⁺', 'Yb²⁺', 'Ce⁴⁺', 'La³⁺'],
    correct_index: 2,
    explanation: 'Ce⁴⁺ (4f⁰) strongly accepts an electron to form the common +3 oxidation state (Ce³⁺), acting as a strong oxidant.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Medium', ncert_ref: 'XII. f-Block'
  },

  // CHE-13 Periodic Table (3)
  {
    unit_code: 'CHE-13', subject: 'Chemistry', topic: 'Periodic Table',
    question_text: 'Which is the correct increasing order of first ionization enthalpy across Period 2 elements?',
    options: [
      'Li < Be < B < C < N < O < F < Ne',
      'Li < B < Be < C < O < N < F < Ne',
      'Li < B < Be < C < N < O < F < Ne',
      'Li < Be < B < C < O < N < F < Ne'
    ],
    correct_index: 1,
    explanation: 'Full 2s² in Be (> B) and half-filled 2p³ in N (> O) give Li < B < Be < C < O < N < F < Ne.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'XIII. Periodic Table'
  },
  {
    unit_code: 'CHE-13', subject: 'Chemistry', topic: 'Periodic Table',
    question_text: 'Among the halogens, which element has the most negative electron gain enthalpy?',
    options: ['Fluorine (F)', 'Chlorine (Cl)', 'Bromine (Br)', 'Iodine (I)'],
    correct_index: 1,
    explanation: 'Chlorine has the most negative electron gain enthalpy because Fluorine\'s compact 2p shell causes strong inter-electronic repulsion.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'XIII. Periodic Table'
  },
  {
    unit_code: 'CHE-13', subject: 'Chemistry', topic: 'Periodic Table',
    question_text: 'Which set contains ONLY neutral oxides?',
    options: ['CO, NO, N₂O', 'CO₂, NO₂, SO₂', 'Al₂O₃, ZnO, PbO', 'Na₂O, CaO, MgO'],
    correct_index: 0,
    explanation: 'CO, NO, and N₂O are neutral oxides; Al₂O₃, ZnO, PbO are amphoteric.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Chemistry', difficulty: 'Easy', ncert_ref: 'XIII. Periodic Table'
  }
];

module.exports = { CHEMISTRY_QUESTIONS };
