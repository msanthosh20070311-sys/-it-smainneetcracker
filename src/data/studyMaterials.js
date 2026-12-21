// Curated High-Yield Revision Notes & Spaced-Repetition Flashcards mapped strictly to the user's 67-unit syllabus

const NOTES_DATA = [
  {
    unit_code: 'PHY-13',
    subject: 'Physics',
    title: 'Units, Measurements & Percentage Error Rules',
    tags: 'errors,dimensions,vernier',
    content: `• Percentage Error Rule: If Z = A^a B^b / C^c, max % error = a(%A) + b(%B) + c(%C). ALWAYS ADD!
• Least Count:
  - Vernier Calipers: LC = 1 MSD − 1 VSD
  - Screw Gauge: LC = Pitch / No. of circular scale divisions
• Dimensional check: Only quantities with identical dimensions can be added or subtracted; arguments of sin, cos, log, e^x are dimensionless.`
  },
  {
    unit_code: 'PHY-16',
    subject: 'Physics',
    title: 'System of Particles & Rolling Motion Matrix',
    tags: 'rotational,moment-of-inertia,rolling',
    content: `• Standard Moment of Inertia (about CM):
  - Ring / Hollow cylinder: I = MR² (k²/R² = 1)
  - Disc / Solid cylinder: I = ½MR² (k²/R² = 1/2)
  - Hollow sphere: I = (2/3)MR² (k²/R² = 2/3)
  - Solid sphere: I = (2/5)MR² (k²/R² = 2/5)
• Rolling down an incline of angle θ:
  - Acceleration a = g sinθ / (1 + k²/R²)
  - Fastest to reach bottom: Solid Sphere > Disc > Hollow Sphere > Ring!`
  },
  {
    unit_code: 'PHY-18',
    subject: 'Physics',
    title: 'Thermal Properties, Calorimetry & Radiation Laws',
    tags: 'thermal,radiation,wien,stefan',
    content: `• Thermal Expansion: β = 2α, γ = 3α; Apparent expansion of liquid in vessel = γ_liquid − γ_vessel.
• Heat Conduction (Steady State): H = kAΔT / L; Thermal resistance R_th = L / (kA).
• Radiation:
  - Stefan-Boltzmann: P = e σ A T⁴ (T in Kelvin!)
  - Wien's Displacement Law: λ_m T = b = 2.88 × 10⁶ nm·K
  - Newton's Law of Cooling: (T₁ − T₂)/t = K [(T₁ + T₂)/2 − T₀]`
  },
  {
    unit_code: 'PHY-11',
    subject: 'Physics',
    title: 'Dielectric in Capacitor: Battery Connected vs Disconnected',
    tags: 'capacitance,potential,trap',
    content: `When dielectric slab (K > 1) is inserted completely:
1) Battery CONNECTED (V = constant):
   • Capacitance C' = KC (Increases)
   • Charge Q' = KQ (Increases)
   • Electric Field E' = V/d = E (Unchanged)
   • Energy U' = ½C'V² = KU (Increases)
2) Battery DISCONNECTED (Q = constant):
   • Capacitance C' = KC (Increases)
   • Potential V' = V/K (Decreases)
   • Electric Field E' = E/K (Decreases)
   • Energy U' = Q²/(2C') = U/K (Decreases)`
  },
  {
    unit_code: 'PHY-04',
    subject: 'Physics',
    title: 'Dual Nature, Atoms, Nuclei & Semiconductors Rapid Sheet',
    tags: 'modern-physics,atoms,nuclei,logic-gates',
    content: `• Photon Energy shortcut: E (eV) ≈ 12400 / λ (Å).
• Photoelectric Effect: K_max = eV₀ = hν − φ₀. Stopping potential V₀ depends ONLY on frequency, NOT intensity.
• Bohr Model: r_n = 0.529 (n²/Z) Å | E_n = −13.6 (Z²/n²) eV.
• Nuclear Radius: R = R₀ A^(1/3) (nuclear density is CONSTANT for all nuclei!).
• Logic Gates: NAND & NOR are universal. De Morgan: (A+B)' = A'·B'.`
  },
  {
    unit_code: 'CHE-01',
    subject: 'Chemistry',
    title: 'MOT Bond Order & Periodic Table Exceptions',
    tags: 'chemical-bonding,mot,periodicity',
    content: `• Total Electron Count → Bond Order Trick (14 e⁻ = 3.0):
  10 e⁻ (B₂) → 1.0 (Paramagnetic!)
  12 e⁻ (C₂) → 2.0 (Diamagnetic, 2 π bonds only)
  14 e⁻ (N₂, CO, NO⁺, CN⁻) → 3.0 (Diamagnetic)
  16 e⁻ (O₂) → 2.0 (Paramagnetic!)
• Periodicity Exceptions (Ch. XIII):
  - Ionization Energy (IE₁): Be > B; N > O
  - Electron Gain Enthalpy (most negative): Cl > F > Br > I; S > O`
  },
  {
    unit_code: 'CHE-03',
    subject: 'Chemistry',
    title: 'GOC Stability, Homologous Series & Hydrocarbons',
    tags: 'organic,goc,hydrocarbons',
    content: `• Homologous Series: Same functional group & general formula; successive members differ by −CH₂− (14 u).
• Carbocation Stability: Ph₃C⁺ > Ph₂CH⁺ > (CH₃)₃C⁺ > PhCH₂⁺ > CH₂=CH-CH₂⁺ > 2° > 1° > CH₃⁺.
• Acidic Strength: −M, −I groups (NO₂, CN, halogens) INCREASE acidity; ortho effect makes ortho-benzoic acids strongest.
• Alkene + HBr / Peroxide → Anti-Markovnikov (ONLY works with HBr, NEVER HCl or HI!).`
  },
  {
    unit_code: 'CHE-04',
    subject: 'Chemistry',
    title: 'Aldehydes, Ketones, Carboxylic Acids & Alcohols Reactions',
    tags: 'aldehydes,alcohols,phenols,named-reactions',
    content: `• Aldol Condensation: Aldehydes/ketones WITH α-H + dil. NaOH → β-hydroxy aldehyde/ketone.
• Cannizzaro Reaction: Aldehydes WITHOUT α-H (HCHO, PhCHO, CCl₃CHO) + conc. NaOH → Alcohol + Carboxylate salt.
• Phenol Reactions:
  - Reimer-Tiemann: Phenol + CHCl₃ + NaOH → Salicylaldehyde
  - Kolbe: Phenol + CO₂ + NaOH → Salicylic acid
• Anisole + HI → ALWAYS gives Phenol + CH₃I (never iodobenzene).`
  },
  {
    unit_code: 'CHE-05',
    subject: 'Chemistry',
    title: 'Electrochemistry, Thermodynamics & Equilibrium Formulas',
    tags: 'electrochemistry,thermodynamics,equilibrium',
    content: `• Nernst Equation (298 K): E_cell = E°_cell − (0.0591 / n) log Q; ΔG° = −nFE°_cell = −2.303 RT log K_c.
• Chemistry First Law: ΔU = q + w (w = −P_ext ΔV); ΔH = ΔU + Δn_g RT.
• Equilibrium: K_p = K_c (RT)^Δn_g; Acidic buffer pH = pK_a + log([Salt]/[Acid]).
• Precipitation occurs when ionic product Q_sp > K_sp.`
  },
  {
    unit_code: 'BIO-11-03',
    subject: 'Botany',
    title: 'Plant Kingdom: Algae Table & Life Cycles',
    tags: 'ncert-table,algae,plant-kingdom',
    content: `• Algae Trio (NCERT Table 3.1):
  1) Chlorophyceae (Green): Chl a, b | Stored food: Starch | Flagella: 2-8 equal, apical
  2) Phaeophyceae (Brown): Chl a, c, Fucoxanthin | Stored food: Mannitol, Laminarin | Flagella: 2 unequal, lateral
  3) Rhodophyceae (Red): Chl a, d, Phycoerythrin | Stored food: Floridean starch | Flagella: ABSENT!
• Life Cycle Exceptions: Fucus (Brown alga) is Diplontic; All Bryophytes & Pteridophytes are Haplo-diplontic.`
  },
  {
    unit_code: 'BIO-11-10',
    subject: 'Botany',
    title: 'Meiosis I Prophase I & DNA/Chromosome Tracking',
    tags: 'cell-cycle,meiosis,ncert',
    content: `• Prophase I Mnemonic — "Lazy Zebra Painted Dark Dots":
  1) Leptotene: Compaction of chromosomes
  2) Zygotene: Synapsis → Synaptonemal complex → Bivalent/Tetrad
  3) Pachytene: Crossing over by Recombinase enzyme
  4) Diplotene: Dissolution of synaptonemal complex → Chiasmata visible
  5) Diakinesis: Terminalisation of chiasmata
• DNA vs Chromosome Count (Start G1 = 2C, 2n):
  After S → 4C, 2n | After Mitosis → 2C, 2n | After Meiosis I → 2C, n | After Meiosis II → C, n.`
  },
  {
    unit_code: 'BIO-12-05',
    subject: 'Botany',
    title: 'Genetics, Lac Operon & Microbes High-Yield Sheet',
    tags: 'genetics,lac-operon,microbes',
    content: `• Transcription Strand Trick: Template = 3'→5', Coding = 5'→3' (mRNA matches coding strand with T → U!).
• Lac Operon: z → β-galactosidase, y → Permease, a → Transacetylase; Inducer = Lactose/Allolactose.
• Microbes (p. 249):
  - Cyclosporin A ← Trichoderma polysporum (immunosuppressant)
  - Statins ← Monascus purpureus (lowers blood cholesterol)
  - Streptokinase ← Streptococcus (clot buster)
  - Citric acid ← Aspergillus niger`
  },
  {
    unit_code: 'BIO-11-15',
    subject: 'Zoology',
    title: 'Human Physiology: Respiratory, Cardiac & Nephron Essentials',
    tags: 'physiology,ecg,nephron',
    content: `• Lung Capacities: IC = TV + IRV | EC = TV + ERV | FRC = ERV + RV | VC = TV + IRV + ERV | TLC = VC + RV.
• Cardiac Cycle (0.8s): Joint diastole (0.4s) → Atrial systole (0.1s) → Ventricular systole (0.3s); Stroke volume = 70 mL.
• ECG: P = atrial depolarization; QRS = ventricular depolarization; T = ventricular repolarization.
• Nephron: PCT reabsorbs 70-80% electrolytes & water; Counter-current gradient 300 → 1200 mOsmol/L.`
  },
  {
    unit_code: 'BIO-12-07',
    subject: 'Zoology',
    title: 'Immunity, Antibodies & Evolution High-Yield Sheet',
    tags: 'immunity,evolution,hardy-weinberg',
    content: `• Antibodies: IgA (colostrum), IgE (allergy), IgG (crosses placenta), IgM (largest pentamer).
• Homologous (Divergent): Whale/bat/cheetah/human forelimbs; Bougainvillea thorns & Cucurbita tendrils.
• Analogous (Convergent): Butterfly & bird wings; Octopus & mammal eye; Penguin & dolphin flippers; Sweet potato & potato.
• Hardy-Weinberg: p + q = 1; p² + 2pq + q² = 1.`
  }
];

const FLASHCARDS_DATA = [
  { unit_code: 'PHY-13', subject: 'Physics', front: 'If Z = A² B^(1/2) / (C^(1/3) D³), how do percentage errors combine?', back: '%ΔZ = 2(%A) + ½(%B) + ⅓(%C) + 3(%D). Percentage errors ALWAYS add!', hint: 'Never subtract denominator errors' },
  { unit_code: 'PHY-16', subject: 'Physics', front: 'Order of rolling bodies reaching the bottom of an incline first?', back: 'Solid Sphere (k²/R²=2/5) > Solid Cylinder/Disc (1/2) > Hollow Sphere (2/3) > Ring (1)', hint: 'Smaller k²/R² gives larger acceleration' },
  { unit_code: 'PHY-18', subject: 'Physics', front: 'Wien\'s Displacement Law & Stefan-Boltzmann Law?', back: 'λ_m · T = b (constant, 2.88×10⁶ nm·K) and Radiated Power P = e σ A T⁴ (T in Kelvin!).', hint: 'Hotter stars peak at shorter wavelengths' },
  { unit_code: 'PHY-19', subject: 'Physics', front: 'Work convention difference between Physics & Chemistry First Law?', back: 'Physics: ΔQ = ΔU + W (W = +PΔV, work BY gas). Chemistry: ΔU = q + w (w = −P_ext ΔV, work ON gas).', hint: 'Expansion is +W in Physics, −w in Chemistry' },
  { unit_code: 'PHY-09', subject: 'Physics', front: 'Electric field & potential INSIDE a uniformly charged hollow metal sphere of radius R?', back: 'E = 0 everywhere inside (q_in = 0). Potential V = kQ/R (constant, non-zero!).', hint: 'E = −dV/dr = 0 means V is constant' },
  { unit_code: 'PHY-22', subject: 'Physics', front: 'If a wire of resistance R is stretched to n times its length, what is the new resistance?', back: 'R_new = n² R (since volume is constant, area becomes A/n).', hint: 'Both L increases and A decreases' },
  { unit_code: 'PHY-03', subject: 'Physics', front: 'Resonant angular frequency ω₀ and power factor at resonance in series LCR circuit?', back: 'ω₀ = 1/√(LC), Impedance Z = R (minimum), Power factor cosφ = R/Z = 1.', hint: 'X_L equals X_C' },
  { unit_code: 'PHY-05', subject: 'Physics', front: 'Ratio of Electric to Magnetic energy density in an Electromagnetic wave?', back: '1 : 1 (u_E = u_B = ½ ε₀ E_rms² = B_rms² / (2μ₀)).', hint: 'Energy is equally divided between E and B' },
  { unit_code: 'PHY-12', subject: 'Physics', front: 'Brewster\'s Law for polarization by reflection?', back: 'tan(i_p) = μ. At Brewster angle, reflected and refracted rays are perpendicular (90°).', hint: 'Reflected ray is completely polarized' },
  { unit_code: 'PHY-08', subject: 'Physics', front: 'Which two logic gates are called Universal Gates?', back: 'NAND and NOR gates (any other gate can be constructed using only NAND or only NOR).', hint: 'Bubbled AND and bubbled OR' },

  { unit_code: 'CHE-01', subject: 'Chemistry', front: 'Bond order & magnetic nature of O₂ and C₂ according to MOT?', back: 'O₂: BO = 2, Paramagnetic (2 unpaired e⁻ in π*). C₂: BO = 2, Diamagnetic (both bonds are π!).', hint: '16 e⁻ vs 12 e⁻' },
  { unit_code: 'CHE-13', subject: 'Chemistry', front: 'Why is Electron Gain Enthalpy of Cl more negative than F?', back: 'Fluorine has a very small 2p orbital, causing strong inter-electronic repulsion for the incoming electron.', hint: '2p vs 3p size' },
  { unit_code: 'CHE-07', subject: 'Chemistry', front: 'Condition for spontaneity in ΔG = ΔH − TΔS when ΔH > 0 and ΔS > 0?', back: 'Spontaneous at HIGH temperatures (when TΔS > ΔH so ΔG < 0).', hint: 'Entropy term must win' },
  { unit_code: 'CHE-03', subject: 'Chemistry', front: 'By what group and mass do successive members of a Homologous Series differ?', back: '−CH₂− (methylene group), molecular mass difference of 14 u.', hint: '12 + 2×1' },
  { unit_code: 'CHE-11', subject: 'Chemistry', front: 'Which HX shows Anti-Markovnikov addition in presence of Peroxide (Kharasch effect)?', back: 'ONLY HBr! (HCl and HI fail because one propagation step is endothermic.)', hint: 'Only one halogen works with peroxide' },
  { unit_code: 'CHE-02', subject: 'Chemistry', front: 'Hybridization, geometry & magnetism of [Ni(CN)₄]²⁻ vs [NiCl₄]²⁻?', back: '[Ni(CN)₄]²⁻: dsp², square planar, diamagnetic. [NiCl₄]²⁻: sp³, tetrahedral, paramagnetic (2 unpaired e⁻).', hint: 'CN⁻ is strong field; Cl⁻ is weak field' },
  { unit_code: 'CHE-06', subject: 'Chemistry', front: 'Basicity (number of replaceable H) of H₃PO₂, H₃PO₃, and H₃PO₄?', back: 'H₃PO₂ = Monobasic (1 OH, 2 P-H), H₃PO₃ = Dibasic (2 OH, 1 P-H), H₃PO₄ = Tribasic (3 OH, 0 P-H).', hint: 'Only H attached to O is acidic' },
  { unit_code: 'CHE-09', subject: 'Chemistry', front: 'Products formed when Anisole (C₆H₅OCH₃) reacts with conc. HI?', back: 'Phenol (C₆H₅OH) + Iodomethane (CH₃I). (Aryl C–O bond is stronger due to resonance.)', hint: 'Sp² C–O does not break' },
  { unit_code: 'CHE-12', subject: 'Chemistry', front: 'Electronic configuration of Gadolinium (Gd, Z = 64) and basicity trend of Ln(OH)₃?', back: 'Gd = [Xe] 4f⁷ 5d¹ 6s². Basicity of Ln(OH)₃ DECREASES from La(OH)₃ to Lu(OH)₃ due to lanthanoid contraction.', hint: 'Half-filled 4f⁷ stability' },

  { unit_code: 'BIO-11-03', subject: 'Botany', front: 'Stored food and flagellar number in Red Algae (Rhodophyceae)?', back: 'Stored food: Floridean starch (similar to amylopectin & glycogen). Flagella: Completely ABSENT.', hint: 'No motile stages in red algae' },
  { unit_code: 'BIO-11-08', subject: 'Botany', front: 'Type & subunits of ribosomes in Prokaryotes vs Eukaryotic Mitochondria?', back: 'Both have 70S ribosomes (50S + 30S)! Eukaryotic cytoplasm has 80S (60S + 40S).', hint: 'Endosymbiotic origin' },
  { unit_code: 'BIO-11-05', subject: 'Botany', front: '5 types of Placentation with one NCERT example each?', back: 'Marginal (Pea), Axile (Tomato/China rose), Parietal (Mustard), Free central (Dianthus/Primrose), Basal (Sunflower).', hint: 'M-A-P-F-B' },
  { unit_code: 'BIO-11-10', subject: 'Botany', front: 'At which substage of Prophase I do crossing over and chiasmata appear?', back: 'Crossing over = Pachytene (recombinase). Chiasmata visible = Diplotene (synaptonemal complex dissolves).', hint: 'P for Pachytene, D for Diplotene' },
  { unit_code: 'BIO-11-11', subject: 'Botany', front: 'Primary CO₂ acceptor & first stable product in C3 vs C4 plants?', back: 'C3: RuBP (5C) → 3-PGA (3C). C4: PEP (3C) → OAA (4C).', hint: 'RuBisCO vs PEPcase' },
  { unit_code: 'BIO-12-01', subject: 'Botany', front: 'Cell and nucleus count in a mature Polygonum embryo sac?', back: '7-celled, 8-nucleate (3 antipodals + 2 synergids + 1 egg + 1 central cell with 2 polar nuclei).', hint: 'Central cell has 2 nuclei' },
  { unit_code: 'BIO-12-05', subject: 'Botany', front: 'Three stop codons (nonsense codons) and start codon?', back: 'Stop: UAA, UAG, UGA. Start: AUG (codes for Methionine in eukaryotes).', hint: 'U Are Away, U Are Gone, U Go Away' },
  { unit_code: 'BIO-12-08', subject: 'Botany', front: 'Microbial sources of Cyclosporin A and Statins?', back: 'Cyclosporin A ← Trichoderma polysporum (fungus). Statins ← Monascus purpureus (yeast).', hint: 'Immuno-suppressant vs Cholesterol-lowering' },
  { unit_code: 'BIO-12-09', subject: 'Botany', front: 'Three steps of PCR and exact temperature of Extension?', back: 'Denaturation (94°C) → Annealing (~54°C) → Extension (72°C using Taq polymerase).', hint: 'D-A-E' },

  { unit_code: 'BIO-11-04', subject: 'Zoology', front: 'Difference between Water Canal System and Water Vascular System?', back: 'Water Canal System = Porifera (sponges, choanocytes). Water Vascular System = Echinodermata (starfish, tube feet).', hint: 'Sponges vs Starfish' },
  { unit_code: 'BIO-11-09', subject: 'Zoology', front: 'Effect of Competitive Inhibitor on K_m and V_max?', back: 'K_m INCREASES (apparent affinity drops), V_max remains UNCHANGED (overcome by excess substrate).', hint: 'Example: Malonate on Succinic dehydrogenase' },
  { unit_code: 'BIO-11-14', subject: 'Zoology', front: 'What shifts the O₂-Hb dissociation curve to the RIGHT (Bohr effect)?', back: 'High pCO₂, High H⁺ (low pH), High Temperature, High 2,3-BPG (seen in active tissues!).', hint: 'Right = Release O₂ in tissues' },
  { unit_code: 'BIO-11-17', subject: 'Zoology', front: 'Which band in a sarcomere does NOT change length during muscle contraction?', back: 'A-band stays constant! (I-band and H-zone shorten; Z-lines move closer).', hint: 'Think myosin filament length' },
  { unit_code: 'BIO-11-19', subject: 'Zoology', front: 'Which hormones are synthesized in Hypothalamus but stored in Posterior Pituitary?', back: 'Oxytocin and Vasopressin (ADH).', hint: 'Neurohypophysis only stores & releases them' },
  { unit_code: 'BIO-12-02', subject: 'Zoology', front: 'At which meiotic stage is the human secondary oocyte arrested before fertilization?', back: 'Metaphase II! Entry of sperm triggers completion of Meiosis II.', hint: 'Ovulated as secondary oocyte' },
  { unit_code: 'BIO-12-07', subject: 'Zoology', front: 'Which antibody crosses the placenta and which is present in colostrum?', back: 'Crosses placenta: IgG. Present in colostrum: IgA.', hint: 'G = Gestation, A = Aliment/Colostrum' }
];

module.exports = { NOTES_DATA, FLASHCARDS_DATA };
