// Direct, high-accuracy NCERT & NEET Concept Q&A Knowledge Base
// Used by the Personal NEET Teacher to answer specific student doubts accurately even without an external AI key.

const NCERT_CONCEPTS = [
  {
    keywords: ['ribosome', 'ribosomes', 'prokaryot', '70s', '80s', 'polyribosome', 'polysome'],
    subject: 'Botany',
    title: 'Ribosomes in Prokaryotic vs Eukaryotic Cells',
    answer: `### 🧬 Ribosomes in Prokaryotic Cells (NCERT Class 11 Ch. 8)
- **Type:** Prokaryotic cells have **70S ribosomes** (size about **15 nm × 20 nm**).
- **Subunits:** Made of two subunits — **50S** (larger) and **30S** (smaller), which together form **70S** (*S = Svedberg's unit*, a measure of sedimentation coefficient / density & size, so 50 + 30 ≠ 80!).
- **Number & Arrangement:** A single bacterial cell contains **thousands of ribosomes** (~10,000–20,000 depending on growth rate). Several ribosomes often attach to a single mRNA to form a chain called a **polyribosome** or **polysome**, translating mRNA into proteins simultaneously.
- **Location:** Associated with the **plasma membrane** and freely suspended in the **cytoplasm** (prokaryotes lack membrane-bound organelles).

**⚠️ NEET Exam Trap:**
- Eukaryotic cytoplasm has **80S** (60S + 40S) ribosomes, **HOWEVER**, eukaryotic **Mitochondria and Chloroplasts** ALSO contain **70S** ribosomes!`
  },
  {
    keywords: ['homologous series', 'homologus series', 'homologus', 'homologous', 'homologue', 'ch2'],
    subject: 'Chemistry',
    title: 'Homologous Series (Organic Chemistry)',
    answer: `### 🧪 Homologous Series (NCERT Organic Chemistry)
A **homologous series** is a family of organic compounds having the **same functional group** and **similar chemical properties**, in which successive members differ by a **−CH₂− (methylene) group** (molecular mass difference of **14 u**).

**Key Characteristics for NEET:**
1. **Same General Formula:** e.g., Alkanes (CₙH₂ₙ₊₂), Alkenes (CₙH₂ₙ), Alcohols (CₙH₂ₙ₊₁OH).
2. **Successive Difference:** Always differs by **−CH₂−** and **14 u / amu** (12 + 2×1).
3. **Chemical Properties:** Remain **similar** because the functional group is identical (e.g., all primary alcohols react with Na to give H₂).
4. **Physical Properties:** Show a **gradual gradation** (boiling point, melting point, density increase as molar mass increases; solubility in water decreases).
5. **Preparation:** Can be prepared by similar general methods.

**Example (Alkane series):** Methane (CH₄), Ethane (C₂H₆), Propane (C₃H₈), Butane (C₄H₁₀).`
  },
  {
    keywords: ['prokaryotic', 'eukaryotic', 'mesosome', 'nucleoid', 'plasmid', 'bacterial cell'],
    subject: 'Botany',
    title: 'Prokaryotic Cell Structure (NCERT Key Features)',
    answer: `### 🦠 Prokaryotic Cell Essentials (NCERT Class 11 Ch. 8)
- **Examples:** Bacteria, Blue-green algae (Cyanobacteria), Mycoplasma, PPLO (smallest cell, ~0.3 μm).
- **Genetic Material:** Naked circular DNA (no histone proteins, no nuclear membrane) located in the **nucleoid**. Many bacteria also carry small circular extra-chromosomal DNA called **plasmids** (confer antibiotic resistance).
- **Cell Envelope (3 layers):** Glycocalyx (slime layer or capsule) → Cell wall (peptidoglycan) → Plasma membrane.
- **Mesosomes:** Infoldings of plasma membrane helping in cell wall formation, DNA replication, respiration, and secretion.
- **Ribosomes:** **70S** (50S + 30S). No membrane-bound organelles (no ER, Golgi, mitochondria, lysosomes).`
  },
  {
    keywords: ['mitochondria', 'powerhouse', 'cristae', 'oxisome'],
    subject: 'Botany',
    title: 'Mitochondria (Structure & NEET Facts)',
    answer: `### ⚡ Mitochondria (NCERT Class 11 Ch. 8)
- **Double-membrane organelle** (NOT part of the endomembrane system).
- **Inner membrane** forms infoldings called **cristae** (increase surface area for ATP synthesis) and contains **F₀–F₁ particles (ATP synthase)**.
- **Matrix** contains single circular DNA, a few RNA molecules, **70S ribosomes**, and enzymes of the Krebs cycle.
- Divides by **fission** (semi-autonomous organelle).`
  },
  {
    keywords: ['endomembrane', 'golgi', 'endoplasmic reticulum', 'lysosome', 'vacuole'],
    subject: 'Botany',
    title: 'Endomembrane System',
    answer: `### 📦 Endomembrane System (NCERT Class 11 Ch. 8)
Includes **4 coordinated organelles**:
1. **Endoplasmic Reticulum (ER):** RER (ribosomes attached → protein synthesis) & SER (no ribosomes → lipid & steroid hormone synthesis).
2. **Golgi Apparatus:** Packaging, modification, **glycosylation** (forms glycoproteins & glycolipids), and formation of lysosomes.
3. **Lysosomes:** Hydrolytic enzymes (lipases, proteases, carbohydrases) active at **acidic pH** ("suicidal bags").
4. **Vacuoles:** Bounded by **tonoplast** (allows transport against concentration gradient in plants).

**⚠️ Trap:** Mitochondria, Chloroplasts, and Peroxisomes are **NOT** part of the endomembrane system.`
  },
  {
    keywords: ['mitosis', 'meiosis', 'crossing over', 'synapsis', 'chiasmata', 'pachytene', 'diplotene', 'zygotene'],
    subject: 'Botany',
    title: 'Mitosis vs Meiosis & Prophase I Stages',
    answer: `### 🔬 Cell Division High-Yield Summary (NCERT Class 11 Ch. 10)
- **S Phase:** DNA doubles (**2C → 4C**), chromosome number stays **same (2n → 2n)**.
- **Prophase I Substages (L-Z-P-D-D):**
  1. **Leptotene:** Chromosome compaction.
  2. **Zygotene:** **Synapsis** (homologous pairing) → Synaptonemal complex → Bivalent/Tetrad.
  3. **Pachytene:** **Crossing over** (recombinase enzyme, recombination nodules).
  4. **Diplotene:** Dissolution of synaptonemal complex → X-shaped **Chiasmata** visible.
  5. **Diakinesis:** Terminalisation of chiasmata.
- **Key Difference:** Anaphase I separates **homologous chromosomes** (centromeres do NOT split). Anaphase II & Mitotic Anaphase split centromeres and separate **sister chromatids**.`
  },
  {
    keywords: ['markovnikov', 'antimarkovnikov', 'kharasch', 'peroxide effect', 'ozonolysis'],
    subject: 'Chemistry',
    title: 'Markovnikov, Anti-Markovnikov & Ozonolysis',
    answer: `### 🧪 Alkene Addition & Ozonolysis Rules
- **Markovnikov Rule:** In HX addition to an unsymmetrical alkene, H⁺ adds to the carbon with **more hydrogens**, forming the **more stable carbocation** intermediate (always check for 1,2-hydride/methyl shift rearrangement!).
- **Anti-Markovnikov (Peroxide / Kharasch Effect):** Works **ONLY with HBr + Organic Peroxide** (free radical mechanism). Does **NOT** work with HCl or HI.
- **Reductive Ozonolysis (O₃, then Zn/H₂O):** Cleaves the C=C double bond and puts =O on both carbons → gives aldehydes/ketones.`
  },
  {
    keywords: ['hybridization', 'hybridisation', 'vsepr', 'lone pair'],
    subject: 'Chemistry',
    title: 'Hybridization & VSEPR Shapes Shortcut',
    answer: `### ⚛️ Hybridization & VSEPR Shortcut
**Steric Number (SN)** = ½ (V + M − C + A)
*(V = valence e⁻ on central atom, M = monovalent atoms H/F/Cl/Br/I, C = +ve charge, A = −ve charge)*
- **SN = 2 (sp):** Linear (180°) — e.g., BeCl₂, CO₂
- **SN = 3 (sp²):** Trigonal planar (120°) — e.g., BF₃; 1 lone pair → Bent (SO₂)
- **SN = 4 (sp³):** Tetrahedral (109.5°) — CH₄; 1 LP → Pyramidal (NH₃, 107°); 2 LP → Bent (H₂O, 104.5°)
- **SN = 5 (sp³d):** Trigonal bipyramidal — PCl₅; 1 LP → Seesaw (SF₄); 2 LP → T-shaped (ClF₃); 3 LP → Linear (XeF₂)
- **SN = 6 (sp³d²):** Octahedral — SF₆; 1 LP → Square pyramidal (BrF₅); 2 LP → Square planar (XeF₄)`
  },
  {
    keywords: ['lac operon', 'operon', 'beta galactosidase', 'permease'],
    subject: 'Botany',
    title: 'Lac Operon (Jacob & Monod)',
    answer: `### 🧬 Lac Operon in E. coli (NCERT Class 12 Ch. 6)
- **Type:** Inducible operon (normally OFF, switched ON by **lactose/allolactose**).
- **Regulator (i gene):** Produces **repressor protein** continuously.
- **Structural Genes (z, y, a):**
  - **z gene:** β-galactosidase (hydrolyses lactose → glucose + galactose)
  - **y gene:** Permease (increases cell permeability to β-galactosides)
  - **a gene:** Transacetylase
- **When Lactose is Present:** Lactose (inducer) binds repressor → inactivates it → RNA polymerase transcribes z, y, a mRNA.`
  },
  {
    keywords: ['photosynthesis', 'calvin cycle', 'kranz', 'rubisco', 'pepcase', 'photophosphorylation'],
    subject: 'Botany',
    title: 'Photosynthesis: C3 vs C4 & Light Reaction',
    answer: `### 🌿 Photosynthesis High-Yield Summary (NCERT Class 11 Ch. 13)
- **Non-cyclic (Z-scheme):** Involves PS II (P680) + PS I (P700); splits water (O₂ evolved); makes **ATP + NADPH**.
- **Cyclic:** Only PS I (P700); makes **ONLY ATP** (no NADPH, no O₂).
- **C3 vs C4 Plants:**
  - **C3:** Primary acceptor = **RuBP (5C)**, First product = **3-PGA (3C)**, Enzyme = RuBisCO. Shows photorespiration.
  - **C4 (Maize, Sorghum, Sugarcane):** **Kranz anatomy**; Mesophyll primary acceptor = **PEP (3C)** via **PEPcase** → First product = **OAA (4C)**. Calvin cycle runs in bundle sheath → **NO photorespiration**!`
  },
  {
    keywords: ['bohr model', 'bohr radius', 'bohr atom', 'photoelectric', 'work function', 'threshold frequency', 'de broglie', 'stopping potential'],
    subject: 'Physics',
    title: 'Modern Physics: Photoelectric Effect & Bohr Model',
    answer: `### 💡 Modern Physics Core Equations
- **Photon Energy:** E (eV) ≈ 12400 / λ (Å)
- **Photoelectric Effect:** K_max = eV₀ = hν − φ₀.
  - Stopping potential V₀ & K_max depend on **frequency** (not intensity).
  - Photoelectric current depends on **intensity** (if ν > ν₀).
- **Bohr Model:** rₙ = 0.529 (n²/Z) Å | Eₙ = −13.6 (Z²/n²) eV | vₙ = 2.18 × 10⁶ (Z/n) m/s.
- **De Broglie Wavelength (electron):** λ = h / √(2mK) ≈ 12.27 / √V Å.`
  },
  {
    keywords: ['ecg', 'cardiac cycle', 'qrs', 'lub', 'dub', 'stroke volume', 'cardiac output'],
    subject: 'Zoology',
    title: 'Cardiac Cycle & ECG (Human Physiology)',
    answer: `### ❤️ Cardiac Cycle & ECG (NCERT Class 11 Ch. 18)
- **Cardiac Cycle (0.8 s at 72 bpm):** Joint diastole (0.4s) → Atrial systole (0.1s) → Ventricular systole (0.3s).
- **Stroke Volume:** **70 mL/beat**; **Cardiac Output** = 70 × 72 ≈ 5040 mL/min (~5 L).
- **Heart Sounds:** **LUB** = closure of AV (tricuspid & bicuspid) valves; **DUB** = closure of semilunar valves.
- **ECG Waves:** **P** = atrial depolarisation; **QRS** = ventricular depolarisation; **T** = ventricular repolarisation.`
  },
  {
    keywords: ['nephron', 'kidney', 'pct', 'dct', 'henle', 'counter current', 'jga', 'renin', 'aldosterone'],
    subject: 'Zoology',
    title: 'Nephron & Urine Formation',
    answer: `### 🩺 Nephron & Counter-Current Mechanism (NCERT Class 11 Ch. 19)
- **GFR:** ~125 mL/min (180 L/day); ~99% reabsorbed.
- **PCT:** Reabsorbs nearly all essential nutrients and **70–80%** of electrolytes & water (brush-border cuboidal epithelium).
- **Henle's Loop:** Descending limb permeable to **water**; Ascending limb impermeable to water, transports **electrolytes** (creates medullary osmolarity gradient 300 → 1200 mOsmol/L).
- **RAAS:** Low GFR → JGA releases **Renin** → Angiotensinogen → Angiotensin II → vasoconstriction + **Aldosterone** (Na⁺ & water reabsorption in DCT).`
  },
  {
    keywords: ['gauss', 'capacitor', 'dielectric', 'electrostatics', 'coulomb', 'dipole'],
    subject: 'Physics',
    title: 'Electrostatics & Capacitor Essentials',
    answer: `### ⚡ Electrostatics & Capacitors
- **Gauss Law:** Φ = ∮E·dA = q_in / ε₀. Inside a hollow charged sphere, E = 0 and V = kQ/R (constant).
- **Dielectric (K) Insertion:**
  - **Battery Connected (V const):** C' = KC, Q' = KQ, E' = E, U' = KU.
  - **Battery Disconnected (Q const):** C' = KC, V' = V/K, E' = E/K, U' = U/K.`
  },
  {
    keywords: ['nernst', 'electrochemistry', 'kohlrausch', 'faraday', 'conductance'],
    subject: 'Chemistry',
    title: 'Electrochemistry Formulas & Electrolysis',
    answer: `### 🔋 Electrochemistry Essentials (NCERT Class 12 Ch. 3)
- **Nernst Equation (298 K):** E_cell = E°_cell − (0.0591 / n) log Q
- **Gibbs & Equilibrium:** ΔG° = −nFE°_cell = −2.303 RT log K_c
- **Kohlrausch Law:** Λ°_m = ν₊ λ°₊ + ν₋ λ°₋
- **Faraday 1st Law:** w = Z·I·t = (E · I · t) / 96500`
  },
  {
    keywords: ['hardy weinberg', 'evolution', 'homologous organs', 'analogous', 'convergent', 'divergent'],
    subject: 'Zoology',
    title: 'Evolution: Homologous vs Analogous & Hardy-Weinberg',
    answer: `### 🦎 Evolution High-Yield Points (NCERT Class 12 Ch. 7)
- **Homologous (Divergent Evolution):** Same anatomical origin, different functions — forelimbs of whales, bats, cheetah, humans; vertebrate hearts/brains; *Bougainvillea* thorns & *Cucurbita* tendrils.
- **Analogous (Convergent Evolution):** Different origin, same function — butterfly & bird wings; octopus & mammal eye; penguin & dolphin flippers; sweet potato (root) & potato (stem).
- **Hardy-Weinberg Principle:** p + q = 1 and p² + 2pq + q² = 1 (disturbed by gene flow, genetic drift, mutation, recombination, natural selection).`
  },
  {
    keywords: ['pcr', 'restriction', 'pbr322', 'ecori', 'biotechnology', 'bt cotton', 'cry'],
    subject: 'Botany',
    title: 'Biotechnology: PCR, Vectors & Bt Cotton',
    answer: `### 🧬 Biotechnology Essentials (NCERT Class 12 Ch. 11 & 12)
- **EcoRI:** Cuts between **G and A** in palindrome \`5'-GAATTC-3'\` leaving sticky ends.
- **PCR Steps:** Denaturation (**94°C**) → Annealing (**50–60°C**) → Extension (**72°C** using thermostable **Taq polymerase** from *Thermus aquaticus*).
- **pBR322 Selectable Markers:** Ampicillin (amp^R) & Tetracycline (tet^R) resistance genes.
- **Bt Cotton:** \`cryIAc\` and \`cryIIAb\` control cotton bollworms; \`cryIAb\` controls corn borer.`
  },
  {
    keywords: ['antibody', 'antibodies', 'iga', 'igg', 'ige', 'igm', 'immunity', 'colostrum', 'malaria', 'plasmodium'],
    subject: 'Zoology',
    title: 'Immunity, Antibodies & Malaria Cycle',
    answer: `### 🛡️ Human Health & Immunity (NCERT Class 12 Ch. 8)
- **Antibody Roles:** **IgA** (colostrum, mucosal passive immunity), **IgE** (allergy, mast cells), **IgG** (crosses placenta), **IgM** (largest pentamer, early infection).
- **Active vs Passive Immunity:** Vaccination = Active (host makes antibodies). Colostrum / Antivenom (tetanus antitoxin) = Passive (ready-made antibodies).
- **Malaria (*Plasmodium*):** Infective stage for humans = **Sporozoites**; multiplies asexually in liver & RBCs (releasing **haemozoin** causing fever/chills); infective stage for female *Anopheles* = **Gametocytes**.`
  }
];

module.exports = { NCERT_CONCEPTS };
