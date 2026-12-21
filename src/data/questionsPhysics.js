// 45 Original PYQ-Pattern Physics Questions mapped to the user's 22 Physics units

const PHYSICS_QUESTIONS = [
  // PHY-01 Magnetism & Matter (2)
  {
    unit_code: 'PHY-01', subject: 'Physics', topic: 'Magnetism & Matter',
    question_text: 'A short bar magnet of magnetic moment 0.4 J/T is placed in a uniform magnetic field of 0.16 T. Its potential energy in stable equilibrium is:',
    options: ['-0.064 J', '+0.064 J', '0 J', '-0.032 J'],
    correct_index: 0,
    explanation: 'In stable equilibrium θ = 0°, so U = -MB cos0° = -(0.4)(0.16) = -0.064 J.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '1. Magnetism & Matter'
  },
  {
    unit_code: 'PHY-01', subject: 'Physics', topic: 'Magnetism & Matter',
    question_text: 'For a diamagnetic material, the magnetic susceptibility χ and relative permeability μ_r satisfy:',
    options: ['χ > 0, μ_r > 1', '-1 ≤ χ < 0, 0 ≤ μ_r < 1', 'χ >> 1, μ_r >> 1', 'χ = 0, μ_r = 0'],
    correct_index: 1,
    explanation: 'Diamagnetic materials are weakly repelled by magnets, so -1 ≤ χ < 0 and 0 ≤ μ_r = 1 + χ < 1.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '1. Magnetism & Matter'
  },

  // PHY-02 EMI (2)
  {
    unit_code: 'PHY-02', subject: 'Physics', topic: 'EMI',
    question_text: 'A conducting rod of length 2 m rotates with angular speed 10 rad/s about one end in a perpendicular uniform magnetic field of 0.5 T. The induced EMF across the rod is:',
    options: ['5 V', '10 V', '20 V', '2.5 V'],
    correct_index: 1,
    explanation: 'Induced EMF in a rotating rod ε = ½ B ω L² = 0.5 × 0.5 × 10 × 2² = 10 V.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '2. EMI'
  },
  {
    unit_code: 'PHY-02', subject: 'Physics', topic: 'EMI',
    question_text: 'Magnetic flux through a 10 Ω closed coil changes from 0.8 Wb to 0.2 Wb in 0.1 s. Total charge flowing through the coil is:',
    options: ['0.06 C', '0.6 C', '6 C', '0.006 C'],
    correct_index: 0,
    explanation: 'Induced charge Δq = |ΔΦ| / R = (0.8 - 0.2) / 10 = 0.06 C, independent of time.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '2. EMI'
  },

  // PHY-03 AC (2)
  {
    unit_code: 'PHY-03', subject: 'Physics', topic: 'AC',
    question_text: 'In a series LCR circuit, L = 10 mH, C = 1 μF, and R = 100 Ω. The resonant frequency is approximately:',
    options: ['15.9 kHz', '1.59 kHz', '159 Hz', '3.18 kHz'],
    correct_index: 1,
    explanation: 'f_0 = 1 / (2π √(LC)) = 1 / (2π × 10⁻⁴) ≈ 1591 Hz ≈ 1.59 kHz.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '3. AC'
  },
  {
    unit_code: 'PHY-03', subject: 'Physics', topic: 'AC',
    question_text: 'An AC source of V = 200√2 sin(100πt) V is connected across a pure resistor of 40 Ω. The RMS current is:',
    options: ['5√2 A', '5 A', '10 A', '2.5 A'],
    correct_index: 1,
    explanation: 'V_rms = V₀ / √2 = 200 V. Hence I_rms = V_rms / R = 200 / 40 = 5 A.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '3. AC'
  },

  // PHY-04 Dual Nature (2)
  {
    unit_code: 'PHY-04', subject: 'Physics', topic: 'Dual Nature',
    question_text: 'Photons of frequency 1.5ν₀ fall on a metal of threshold frequency ν₀. If the frequency is halved and intensity is doubled, the photoelectric current becomes:',
    options: ['Doubled', 'Halved', 'Four times', 'Zero'],
    correct_index: 3,
    explanation: 'Halving 1.5ν₀ gives 0.75ν₀ < ν₀. Below threshold frequency, no photoelectrons are emitted regardless of intensity.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '4. Dual Nature'
  },
  {
    unit_code: 'PHY-04', subject: 'Physics', topic: 'Dual Nature',
    question_text: 'An electron is accelerated from rest through a potential difference of 100 V. Its de Broglie wavelength is approximately:',
    options: ['1.227 Å', '12.27 Å', '0.1227 Å', '2.45 Å'],
    correct_index: 0,
    explanation: 'λ ≈ 12.27 / √V Å = 12.27 / √100 = 1.227 Å.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '4. Dual Nature'
  },

  // PHY-05 EM Waves (2)
  {
    unit_code: 'PHY-05', subject: 'Physics', topic: 'EM Waves',
    question_text: 'In a plane electromagnetic wave, the ratio of average electric energy density to average magnetic energy density is:',
    options: ['c : 1', '1 : c', '1 : 1', '1 : c²'],
    correct_index: 2,
    explanation: 'Energy in an electromagnetic wave is equally partitioned between electric and magnetic fields: u_E = u_B, ratio 1:1.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '5. EM Waves'
  },
  {
    unit_code: 'PHY-05', subject: 'Physics', topic: 'EM Waves',
    question_text: 'If the electric field amplitude of an EM wave in vacuum is 60 V/m, the magnetic field amplitude B₀ is:',
    options: ['2 × 10⁻⁷ T', '1.8 × 10¹⁰ T', '3 × 10⁻⁷ T', '2 × 10⁻⁸ T'],
    correct_index: 0,
    explanation: 'B₀ = E₀ / c = 60 / (3 × 10⁸) = 2 × 10⁻⁷ T.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '5. EM Waves'
  },

  // PHY-06 Atoms (2)
  {
    unit_code: 'PHY-06', subject: 'Physics', topic: 'Atoms',
    question_text: 'According to Bohr\'s model, the radius of the third orbit of a He⁺ ion (Z = 2) compared to first Bohr radius a₀ is:',
    options: ['3 a₀', '4.5 a₀', '9 a₀', '1.5 a₀'],
    correct_index: 1,
    explanation: 'r_n = a₀ (n² / Z). For n = 3 and Z = 2, r₃ = a₀ (9 / 2) = 4.5 a₀.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '6. Atoms'
  },
  {
    unit_code: 'PHY-06', subject: 'Physics', topic: 'Atoms',
    question_text: 'The energy required to excite an electron in a hydrogen atom from n = 1 to n = 2 is:',
    options: ['13.6 eV', '10.2 eV', '3.4 eV', '12.09 eV'],
    correct_index: 1,
    explanation: 'ΔE = E₂ - E₁ = (-3.4) - (-13.6) = 10.2 eV.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '6. Atoms'
  },

  // PHY-07 Nuclei (2)
  {
    unit_code: 'PHY-07', subject: 'Physics', topic: 'Nuclei',
    question_text: 'If the nuclear radius of ²⁷Al is 3.6 fm, the approximate nuclear radius of ⁶⁴Cu is:',
    options: ['2.4 fm', '4.8 fm', '3.6 fm', '7.2 fm'],
    correct_index: 1,
    explanation: 'R ∝ A^(1/3), so R_Cu / R_Al = (64/27)^(1/3) = 4/3 → R_Cu = 3.6 × (4/3) = 4.8 fm.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '7. Nuclei'
  },
  {
    unit_code: 'PHY-07', subject: 'Physics', topic: 'Nuclei',
    question_text: 'The ratio of nuclear densities of two nuclei having mass numbers 16 and 128 is:',
    options: ['1 : 8', '1 : 2', '1 : 1', '8 : 1'],
    correct_index: 2,
    explanation: 'Nuclear volume V ∝ R³ ∝ A, so nuclear density ρ = Mass / Volume is constant (independent of A), ratio 1 : 1.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '7. Nuclei'
  },

  // PHY-08 Semiconductors (2)
  {
    unit_code: 'PHY-08', subject: 'Physics', topic: 'Semiconductors',
    question_text: 'Which logic gate outputs LOW (0) ONLY when both inputs are HIGH (1)?',
    options: ['NOR', 'AND', 'NAND', 'OR'],
    correct_index: 2,
    explanation: 'NAND output Y = (A·B)\'. Only when A = 1 and B = 1 is Y = 0.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '8. Semiconductors'
  },
  {
    unit_code: 'PHY-08', subject: 'Physics', topic: 'Semiconductors',
    question_text: 'In a pure silicon sample (n_i = 1.5 × 10¹⁶ m⁻³), doping with indium increases hole concentration to 4.5 × 10²² m⁻³. The electron concentration in the doped sample is:',
    options: ['5 × 10⁹ m⁻³', '9 × 10⁹ m⁻³', '3 × 10¹⁰ m⁻³', '1.5 × 10¹⁶ m⁻³'],
    correct_index: 0,
    explanation: 'By mass action law n_e n_h = n_i² → n_e = (1.5 × 10¹⁶)² / (4.5 × 10²²) = 2.25×10³² / 4.5×10²² = 5 × 10⁹ m⁻³.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '8. Semiconductors'
  },

  // PHY-09 Charge & Field (2)
  {
    unit_code: 'PHY-09', subject: 'Physics', topic: 'Charge & Field',
    question_text: 'A thin spherical shell of radius R carries a uniform positive charge Q. The electric field intensity at distance r from the centre is:',
    options: [
      'Zero for r < R, and decreases as 1/r² for r > R',
      'Increases linearly for r < R, and decreases for r > R',
      'Constant non-zero for r < R, zero for r > R',
      'Zero everywhere'
    ],
    correct_index: 0,
    explanation: 'By Gauss Law, q_in = 0 for r < R so E = 0; outside (r > R), E = kQ/r².',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '9. Charge & Field'
  },
  {
    unit_code: 'PHY-09', subject: 'Physics', topic: 'Charge & Field',
    question_text: 'An electric dipole of moment 4 × 10⁻⁹ C·m is aligned at 30° with a uniform electric field of 5 × 10⁴ N/C. The magnitude of torque acting on the dipole is:',
    options: ['10⁻⁴ N·m', '2 × 10⁻⁴ N·m', '10⁻³ N·m', '5 × 10⁻⁵ N·m'],
    correct_index: 0,
    explanation: 'τ = pE sinθ = (4 × 10⁻⁹)(5 × 10⁴) sin30° = 2 × 10⁻⁴ × 0.5 = 10⁻⁴ N·m.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '9. Charge & Field'
  },

  // PHY-10 Ray Optics (2)
  {
    unit_code: 'PHY-10', subject: 'Physics', topic: 'Ray Optics',
    question_text: 'A convex lens and a concave lens of equal focal length magnitude f are kept in contact. The focal length of the combination is:',
    options: ['f / 2', '2f', 'Zero', 'Infinite'],
    correct_index: 3,
    explanation: '1/F = 1/(+f) + 1/(-f) = 0 → F = ∞ (zero net power).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '10. Ray Optics'
  },
  {
    unit_code: 'PHY-10', subject: 'Physics', topic: 'Ray Optics',
    question_text: 'A thin prism of refracting angle 6° produces a minimum deviation of 3°. The refractive index of the prism material is:',
    options: ['1.33', '1.5', '1.6', '1.25'],
    correct_index: 1,
    explanation: 'For a thin prism, δ_m = (μ - 1)A → 3° = (μ - 1) × 6° → μ - 1 = 0.5 → μ = 1.5.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '10. Ray Optics'
  },

  // PHY-11 Potential & Capacitance (2)
  {
    unit_code: 'PHY-11', subject: 'Physics', topic: 'Potential & Capacitance',
    question_text: 'A parallel plate capacitor is charged and then isolated from the battery. When a dielectric slab (K > 1) fills the gap completely, which quantity increases?',
    options: ['Electric field', 'Potential difference', 'Capacitance', 'Stored electrostatic energy'],
    correct_index: 2,
    explanation: 'With Q constant, C\' = KC increases, while V\' = V/K, E\' = E/K, and U\' = U/K all decrease.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '11. Potential & Capacitance'
  },
  {
    unit_code: 'PHY-11', subject: 'Physics', topic: 'Potential & Capacitance',
    question_text: 'Three capacitors each of capacitance 6 μF are connected in series. Their equivalent capacitance is:',
    options: ['18 μF', '6 μF', '3 μF', '2 μF'],
    correct_index: 3,
    explanation: 'For n identical capacitors in series, C_eq = C / n = 6 / 3 = 2 μF.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '11. Potential & Capacitance'
  },

  // PHY-12 Wave Optics (2)
  {
    unit_code: 'PHY-12', subject: 'Physics', topic: 'Wave Optics',
    question_text: 'In Young\'s double slit experiment, if slit separation is halved and screen distance is doubled, the fringe width becomes:',
    options: ['Half', 'Double', 'Four times', 'One-fourth'],
    correct_index: 2,
    explanation: 'β = λD/d. New β\' = λ(2D)/(d/2) = 4β.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '12. Wave Optics'
  },
  {
    unit_code: 'PHY-12', subject: 'Physics', topic: 'Wave Optics',
    question_text: 'When unpolarised light strikes a glass surface of refractive index √3 at the Brewster angle, the angle of incidence is:',
    options: ['30°', '45°', '60°', '90°'],
    correct_index: 2,
    explanation: 'By Brewster\'s law, tan(i_p) = μ = √3 → i_p = 60°.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '12. Wave Optics'
  },

  // PHY-13 Units & Measurements (2)
  {
    unit_code: 'PHY-13', subject: 'Physics', topic: 'Units & Measurements',
    question_text: 'Percentage errors in measuring A, B, C, and D are 1%, 2%, 3%, and 4% respectively. The maximum percentage error in X = A² B^(1/2) / (C^(1/3) D³) is:',
    options: ['10%', '12%', '16%', '14%'],
    correct_index: 2,
    explanation: 'Max % error = 2(1) + (1/2)(2) + (1/3)(3) + 3(4) = 2 + 1 + 1 + 12 = 16%.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '13. Units & Measurements'
  },
  {
    unit_code: 'PHY-13', subject: 'Physics', topic: 'Units & Measurements',
    question_text: 'Which of the following pairs has the same dimensions?',
    options: ['Force and Torque', 'Work and Torque', 'Momentum and Energy', 'Power and Energy'],
    correct_index: 1,
    explanation: 'Both Work (F·d) and Torque (r × F) have dimensions [M L² T⁻²].',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '13. Units & Measurements'
  },

  // PHY-14 Laws of Motion (2)
  {
    unit_code: 'PHY-14', subject: 'Physics', topic: 'Laws of Motion',
    question_text: 'A block of mass 5 kg rests on a rough horizontal surface with μ_s = 0.4. If a horizontal force of 12 N is applied (g = 10 m/s²), the friction force acting on the block is:',
    options: ['20 N', '12 N', '8 N', '0 N'],
    correct_index: 1,
    explanation: 'Limiting friction f_max = μ_s mg = 0.4 × 5 × 10 = 20 N. Since applied force 12 N < 20 N, static friction matches applied force = 12 N.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '14. Laws of Motion'
  },
  {
    unit_code: 'PHY-14', subject: 'Physics', topic: 'Laws of Motion',
    question_text: 'A lift of mass 1000 kg moves upward with an acceleration of 2 m/s². Taking g = 10 m/s², the tension in the supporting cable is:',
    options: ['10000 N', '8000 N', '12000 N', '2000 N'],
    correct_index: 2,
    explanation: 'T = m(g + a) = 1000 × (10 + 2) = 12000 N.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '14. Laws of Motion'
  },

  // PHY-15 Work, Energy, Power (2)
  {
    unit_code: 'PHY-15', subject: 'Physics', topic: 'Work, Energy, Power',
    question_text: 'A 10 g particle moves in a circle of radius 6.4 cm with constant tangential acceleration. If its kinetic energy reaches 8 × 10⁻⁴ J after 2 revolutions from rest, the tangential acceleration is:',
    options: ['0.1 m/s²', '0.2 m/s²', '0.4 m/s²', '0.05 m/s²'],
    correct_index: 0,
    explanation: 'm a_t × (4πR) = ΔK → a_t = 8×10⁻⁴ / (0.01 × 4π × 0.064) ≈ 0.1 m/s².',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '15. Work, Energy, Power'
  },
  {
    unit_code: 'PHY-15', subject: 'Physics', topic: 'Work, Energy, Power',
    question_text: 'A body of mass 2 kg moving at 4 m/s collides elastically head-on with a stationary 2 kg body. After collision, the speed of the first body is:',
    options: ['4 m/s', '2 m/s', '0 m/s', '1 m/s'],
    correct_index: 2,
    explanation: 'In an elastic head-on collision between equal masses, velocities are exchanged: first body stops (0 m/s) and second moves at 4 m/s.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '15. Work, Energy, Power'
  },

  // PHY-16 System of Particles (3)
  {
    unit_code: 'PHY-16', subject: 'Physics', topic: 'System of Particles',
    question_text: 'A solid sphere rolls without slipping on a horizontal floor. The ratio of its translational kinetic energy to total kinetic energy is:',
    options: ['7 : 10', '5 : 7', '2 : 7', '2 : 5'],
    correct_index: 1,
    explanation: 'For solid sphere, k²/R² = 2/5. K_t / K_total = 1 / (1 + 2/5) = 5 : 7.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '16. System of Particles'
  },
  {
    unit_code: 'PHY-16', subject: 'Physics', topic: 'System of Particles',
    question_text: 'A ring, a disc, and a solid sphere of equal mass and radius are released simultaneously from rest at the top of an incline and roll without slipping. Which reaches the bottom FIRST?',
    options: ['Ring', 'Disc', 'Solid sphere', 'All reach together'],
    correct_index: 2,
    explanation: 'Rolling acceleration a = g sinθ / (1 + k²/R²). Solid sphere has smallest k²/R² (2/5), so it has the highest acceleration and arrives first.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '16. System of Particles'
  },
  {
    unit_code: 'PHY-16', subject: 'Physics', topic: 'System of Particles',
    question_text: 'The moment of inertia of a uniform thin circular disc of mass M and radius R about a tangent in its own plane is:',
    options: ['½ MR²', '¾ MR²', '5/4 MR²', '3/2 MR²'],
    correct_index: 2,
    explanation: 'About a diameter I_d = ¼ MR². By parallel axis theorem, I_tangent = ¼ MR² + MR² = (5/4) MR².',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '16. System of Particles'
  },

  // PHY-17 Gravitation (2)
  {
    unit_code: 'PHY-17', subject: 'Physics', topic: 'Gravitation',
    question_text: 'At what height above Earth\'s surface (radius R) does acceleration due to gravity drop to 1% of its surface value?',
    options: ['9R', '10R', '99R', '3R'],
    correct_index: 0,
    explanation: 'g_h / g = (R / (R + h))² = 1/100 → R / (R + h) = 1/10 → h = 9R.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '17. Gravitation'
  },
  {
    unit_code: 'PHY-17', subject: 'Physics', topic: 'Gravitation',
    question_text: 'If a satellite orbits very close to Earth with orbital speed v_o, the escape speed from Earth\'s surface is:',
    options: ['v_o / √2', '√2 v_o', '2 v_o', 'v_o'],
    correct_index: 1,
    explanation: 'Escape velocity v_e = √(2gR) = √2 × √(gR) = √2 v_o.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '17. Gravitation'
  },

  // PHY-18 Thermal Properties (2)
  {
    unit_code: 'PHY-18', subject: 'Physics', topic: 'Thermal Properties',
    question_text: 'A blackbody at 5760 K emits maximum spectral energy at 500 nm. If its temperature is halved to 2880 K, the wavelength of maximum emission becomes:',
    options: ['250 nm', '500 nm', '1000 nm', '2000 nm'],
    correct_index: 2,
    explanation: 'By Wien\'s law, λ_m T = constant. Halving T doubles λ_m → 1000 nm.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '18. Thermal Properties'
  },
  {
    unit_code: 'PHY-18', subject: 'Physics', topic: 'Thermal Properties',
    question_text: 'Two identical rods of thermal conductivities K₁ and K₂ are connected in series. Their equivalent thermal conductivity is:',
    options: ['(K₁ + K₂)/2', '2K₁K₂ / (K₁ + K₂)', '√(K₁K₂)', 'K₁K₂ / (K₁ + K₂)'],
    correct_index: 1,
    explanation: 'In series thermal resistance adds: 2L / (K_eq A) = L/(K₁A) + L/(K₂A) → K_eq = 2K₁K₂ / (K₁ + K₂).',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '18. Thermal Properties'
  },

  // PHY-19 Thermodynamics (2)
  {
    unit_code: 'PHY-19', subject: 'Physics', topic: 'Thermodynamics',
    question_text: 'A Carnot engine with efficiency 10% operates in reverse as a refrigerator. If 10 J of work is done on it, heat extracted from the cold reservoir is:',
    options: ['90 J', '100 J', '99 J', '10 J'],
    correct_index: 0,
    explanation: 'COP β = (1 - η)/η = 0.9 / 0.1 = 9. Heat extracted Q₂ = β W = 9 × 10 = 90 J.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '19. Thermodynamics'
  },
  {
    unit_code: 'PHY-19', subject: 'Physics', topic: 'Thermodynamics',
    question_text: 'Which thermodynamic quantity remains unchanged during an isothermal expansion of an ideal gas?',
    options: ['Pressure', 'Volume', 'Internal Energy', 'Entropy'],
    correct_index: 2,
    explanation: 'For an ideal gas, internal energy U depends solely on temperature T. Since ΔT = 0 in an isothermal process, ΔU = 0.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '19. Thermodynamics'
  },

  // PHY-20 KTG (2)
  {
    unit_code: 'PHY-20', subject: 'Physics', topic: 'KTG',
    question_text: 'If the absolute temperature of an ideal gas is increased 4 times, the RMS speed of its molecules becomes:',
    options: ['4 times', '2 times', '16 times', '√2 times'],
    correct_index: 1,
    explanation: 'v_rms = √(3RT/M) ∝ √T. Increasing T by 4 times doubles v_rms.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '20. KTG'
  },
  {
    unit_code: 'PHY-20', subject: 'Physics', topic: 'KTG',
    question_text: 'The adiabatic exponent γ (= C_p / C_v) for a rigid diatomic gas molecule is:',
    options: ['5/3', '7/5', '4/3', '9/7'],
    correct_index: 1,
    explanation: 'For rigid diatomic gas, degrees of freedom f = 5. Hence γ = 1 + 2/f = 1 + 2/5 = 7/5.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '20. KTG'
  },

  // PHY-21 Moving Charges (2)
  {
    unit_code: 'PHY-21', subject: 'Physics', topic: 'Moving Charges',
    question_text: 'A proton and an alpha particle enter a uniform magnetic field perpendicularly with equal speeds. The ratio of radii of their circular paths (r_p : r_α) is:',
    options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
    correct_index: 0,
    explanation: 'r = mv/(qB). For proton (m, q) and α-particle (4m, 2q), r_p / r_α = (1/1) / (4/2) = 1 : 2.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '21. Moving Charges'
  },
  {
    unit_code: 'PHY-21', subject: 'Physics', topic: 'Moving Charges',
    question_text: 'To convert a moving coil galvanometer into an ammeter, one connects a:',
    options: ['High resistance in series', 'Low resistance in parallel', 'Low resistance in series', 'High resistance in parallel'],
    correct_index: 1,
    explanation: 'An ammeter needs very low overall resistance, achieved by connecting a low-resistance shunt in parallel with the galvanometer.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '21. Moving Charges'
  },

  // PHY-22 Electric Current (2)
  {
    unit_code: 'PHY-22', subject: 'Physics', topic: 'Electric Current',
    question_text: 'A metallic wire of resistance 4 Ω is stretched uniformly to double its original length. The new resistance is:',
    options: ['2 Ω', '8 Ω', '16 Ω', '4 Ω'],
    correct_index: 2,
    explanation: 'With constant volume, stretching n times makes R\' = n²R = 2² × 4 = 16 Ω.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Easy', ncert_ref: '22. Electric Current'
  },
  {
    unit_code: 'PHY-22', subject: 'Physics', topic: 'Electric Current',
    question_text: 'Two bulbs rated 40 W, 220 V and 100 W, 220 V are connected in series across a 220 V supply. Which bulb glows brighter?',
    options: ['100 W bulb', '40 W bulb', 'Both glow equally', 'Neither glows'],
    correct_index: 1,
    explanation: 'In series, current I is same so P = I²R. The 40 W bulb has higher resistance (R = V²/P), hence it dissipates more power and glows brighter.',
    is_pyq: 1, pyq_year: 'PYQ Concept • Physics', difficulty: 'Medium', ncert_ref: '22. Electric Current'
  }
];

module.exports = { PHYSICS_QUESTIONS };
