const r = String.raw;
// flags: h = Higher/Extended only, s = separate (triple) science only. Key-point prefixes H| S| work the same way.
export default { id: 'physics', name: 'Physics', units: [
['Energy', [
['p-energy-transfers', 'Energy stores & transfers', '', '', [
  'Name the energy stores involved when an object falls or is thrown upwards.',
  'Use Eₚ = mgh and Eₖ = ½mv², and rearrange them for h, m or v.',
  'Explain why GPE lost = KE gained when there is no friction.',
  'Describe how friction dissipates energy to thermal stores.',
  'Calculate efficiency as a decimal and as a percentage.'],
  [r`E_p = mgh`, r`E_k = \tfrac12 mv^2`, r`E_e = \tfrac12 ke^2`], 'Energy is never "used up"; it is transferred to less useful (usually thermal) stores.', 'physics.html'],
['p-work-power', 'Work done & power', '', '', [
  'Work done = force × distance moved in the direction of the force (1 J = 1 N m).',
  'Power is the rate of energy transfer: 1 W = 1 J/s.',
  'Two motors doing the same work: the more powerful one does it in less time.'],
  [r`W = Fs`, r`P = \frac{E}{t} = \frac{W}{t}`], 'Convert kW to W and minutes to seconds before using P = E/t.'],
['p-efficiency', 'Efficiency & reducing energy waste', '', '', [
  'Efficiency = useful output ÷ total input (energy or power); it can never exceed 1 (100%).',
  'Reduce unwanted transfers with lubrication and thermal insulation.',
  'Thicker walls and materials with lower thermal conductivity reduce the rate of heat loss.',
  'Wasted energy is dissipated to the surroundings, usually as thermal energy.'],
  [r`\text{efficiency} = \frac{\text{useful output}}{\text{total input}}`], 'Efficiency has no units; don\'t write "J".'],
['p-shc', 'Specific heat capacity', '', '', [
  'Specific heat capacity is the energy needed to raise 1 kg of a substance by 1 °C.',
  'Required practical: heat a block with an immersion heater, measure E (from a joulemeter or P × t) and Δθ.',
  'Insulating the block reduces energy losses and improves accuracy.'],
  [r`\Delta E = mc\Delta\theta`], 'Δθ is a temperature change: final − initial.'],
['p-energy-resources', 'Energy resources', '', '', [
  'Non-renewable: coal, oil, gas, nuclear. Renewable: solar, wind, hydro, tidal, waves, geothermal, biofuel.',
  'Compare by reliability, cost, environmental impact and whether they emit CO₂.',
  'Fossil fuels release CO₂ (global warming) and sulfur dioxide (acid rain).',
  'Wind and solar are unreliable on their own; hydro and fossil fuels can respond quickly to demand.'],
  [], 'Nuclear power produces no CO₂ in operation but creates radioactive waste.'],
['p-thermal-transfer', 'Conduction, convection & radiation', 'OWIC', '', [
  'Conduction: particles vibrate and pass energy on; metals conduct well (free electrons).',
  'Convection: hot fluid expands, becomes less dense and rises, forming convection currents.',
  'All objects emit infrared radiation; dark, matt surfaces are the best emitters and absorbers.',
  'Shiny surfaces reflect infrared; a vacuum stops conduction and convection.'],
  [], 'Convection cannot happen in solids.'],
]],
['Electricity', [
['p-circuits', 'Current, potential difference & resistance', '', '', [
  'Current is the rate of flow of charge; measure it with an ammeter in series.',
  'Potential difference is the energy transferred per unit charge; measure it with a voltmeter in parallel.',
  'Resistance R = V ÷ I; an ohmic conductor at constant temperature has constant resistance.',
  'Learn the circuit symbols: cell, battery, switch, lamp, resistor, variable resistor, LDR, thermistor, diode, fuse.'],
  [r`Q = It`, r`V = IR`, r`E = QV`], 'Current is not "used up" round a circuit.'],
['p-series-parallel', 'Series & parallel circuits', '', '', [
  'Series: same current everywhere; p.d. is shared; total R = R₁ + R₂.',
  'Parallel: same p.d. across each branch; currents add; total R is less than the smallest resistor.',
  'Adding a resistor in parallel decreases total resistance.'],
  [r`R_{\text{total}} = R_1 + R_2`], 'In parallel the branch currents add up to the current in the main wire.'],
['p-iv', 'I–V characteristics & sensors', '', '', [
  'Fixed resistor: straight line through the origin. Filament lamp: curve, as resistance rises with temperature.',
  'Diode: current flows in one direction only (very high resistance in reverse).',
  'LDR resistance falls as light increases; thermistor resistance falls as temperature increases.',
  'Use LDRs and thermistors in potential dividers for sensing circuits.'],
  [], 'A lamp\'s resistance increases because the hot filament\'s ions vibrate more.'],
['p-mains', 'Mains electricity & safety', '', '', [
  'UK mains is a.c. at 230 V and 50 Hz; batteries supply d.c.',
  'Live wire (brown) is at 230 V, neutral (blue) near 0 V, earth (green/yellow) is a safety wire.',
  'A fuse or circuit breaker cuts the circuit if the current is too large; earthing stops metal cases becoming live.'],
  [], 'The live wire can give a shock even when a switch is off.'],
['p-elec-power', 'Electrical power & the National Grid', '', '', [
  'Power = p.d. × current = I²R; energy transferred = power × time.',
  'The National Grid uses step-up transformers to transmit at very high p.d. and low current.',
  'Low current reduces heating losses in cables; step-down transformers make it safe for homes.'],
  [r`P = IV = I^2R`, r`E = Pt`], 'Doubling the current quadruples the power loss (I²R).'],
['p-static', 'Static electricity & electric fields', 'AEOWIC', 's', [
  'Rubbing insulators transfers electrons: the material gaining electrons becomes negative.',
  'Like charges repel; unlike charges attract.',
  'Charged objects create electric fields; field lines go from + to −.',
  'Sparks happen when a large p.d. ionises air.'],
  [], 'Only electrons move; positive charges do not transfer.'],
]],
['Particle model of matter', [
['p-density', 'Density & states of matter', '', '', [
  'Density = mass ÷ volume; solids are usually densest, gases least dense.',
  'Measure irregular-object volume by displacement of water (eureka can).',
  'Changes of state are physical changes: mass is conserved and they are reversible.'],
  [r`\rho = \frac{m}{V}`], '1 g/cm³ = 1000 kg/m³.'],
['p-latent-heat', 'Internal energy & specific latent heat', '', '', [
  'Internal energy = total kinetic and potential energy of the particles.',
  'During a change of state, temperature stays constant while energy breaks bonds.',
  'Specific latent heat of fusion (melting) and vaporisation (boiling).'],
  [r`E = mL`], 'The flat parts of a heating curve are changes of state.'],
['p-gas-pressure', 'Particle motion in gases', '', '', [
  'Gas pressure is caused by particles colliding with the container walls.',
  'At constant volume, higher temperature → faster particles → higher pressure.',
  'At constant temperature, pV is constant for a fixed mass of gas.',
  'S|Doing work on a gas (e.g. a bike pump) increases its temperature.'],
  [r`pV = \text{constant}`, r`p_1V_1 = p_2V_2`], 'Absolute zero (−273 °C) is where particles have minimum kinetic energy.'],
]],
['Atomic structure', [
['p-atom', 'The atom & models of the atom', '', '', [
  'Atom radius ~1 × 10⁻¹⁰ m; nucleus radius is about 1/10 000 of that.',
  'Plum pudding model → Rutherford alpha scattering showed a small, dense, positive nucleus.',
  'Bohr: electrons in fixed shells; Chadwick discovered the neutron.',
  'Isotopes have the same number of protons but different numbers of neutrons.'],
  [], 'Most alpha particles went straight through, so most of the atom is empty space.'],
['p-radioactivity', 'Radioactive decay & nuclear radiation', '', '', [
  'Alpha (helium nucleus): most ionising, stopped by paper. Beta (fast electron): stopped by aluminium. Gamma (EM wave): reduced by lead.',
  'Alpha decay: mass number −4, atomic number −2. Beta decay: atomic number +1.',
  'Activity is measured in becquerels (Bq); decay is random.',
  'Contamination vs irradiation: contamination means the source gets onto or into you.'],
  [r`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\alpha`], 'Gamma emission does not change the mass or atomic number.'],
['p-half-life', 'Half-life & uses of radiation', '', '', [
  'Half-life is the time for the number of unstable nuclei (or activity) to halve.',
  'Find it from a graph by reading the time for activity to drop to half.',
  'Uses: tracers (short half-life, gamma or beta), radiotherapy, sterilising, smoke detectors (alpha).',
  'Background radiation comes from rocks, cosmic rays, medical and nuclear sources.'],
  [], 'After 3 half-lives, ⅛ remains, not ⅓.'],
['p-fission-fusion', 'Nuclear fission & fusion', 'AEOWIC', 's', [
  'Fission: a neutron is absorbed by U-235 or Pu-239, which splits into two smaller nuclei plus 2–3 neutrons and energy.',
  'A chain reaction is controlled by control rods (absorb neutrons) and a moderator (slows neutrons).',
  'Fusion: light nuclei join to form heavier nuclei, releasing energy; it powers stars.'],
  [], 'Fusion needs very high temperature and pressure to overcome repulsion between nuclei.'],
]],
['Forces & motion', [
['p-forces', 'Forces, vectors & resultant forces', '', '', [
  'Scalars have magnitude only (mass, speed); vectors have magnitude and direction (force, velocity).',
  'Contact forces: friction, air resistance, tension, normal contact. Non-contact: gravity, magnetic, electrostatic.',
  'Resultant force: add forces in the same direction, subtract opposite ones.',
  'H|Resolve forces or find resultants using scale drawings.'],
  [r`W = mg`], 'Mass (kg) is not weight (N); g = 9.8 N/kg on Earth (10 N/kg for some boards).'],
['p-motion', 'Speed, velocity, acceleration & motion graphs', '', '', [
  'Distance–time graph gradient = speed. Velocity–time graph gradient = acceleration; area = distance.',
  'Acceleration = change in velocity ÷ time.',
  'Typical speeds: walking 1.5 m/s, cycling 6 m/s, car 13–30 m/s.',
  'For uniform acceleration use v² − u² = 2as.'],
  [r`a = \frac{v-u}{t}`, r`v^2 - u^2 = 2as`, r`s = vt`], 'Deceleration is negative acceleration.'],
['p-newton', 'Newton\'s laws', '', '', [
  'First law: no resultant force → constant velocity (or at rest).',
  'Second law: resultant force = mass × acceleration.',
  'Third law: when A pushes B, B pushes A with an equal and opposite force of the same type.',
  'Inertia is the tendency to stay at rest or in uniform motion.'],
  [r`F = ma`], 'Third-law pairs act on different objects, so they never cancel out.'],
['p-terminal-velocity', 'Weight, falling & terminal velocity', '', '', [
  'A falling object accelerates until air resistance equals weight.',
  'At terminal velocity the resultant force is zero, so velocity is constant.',
  'Opening a parachute increases air resistance, so the skydiver decelerates to a lower terminal velocity.'],
  [r`W = mg`], 'Terminal velocity does not mean the object stops.'],
['p-momentum', 'Momentum', '', 'h', [
  'Momentum = mass × velocity (kg m/s); it is a vector.',
  'In a closed system total momentum before = total momentum after.',
  'Force = rate of change of momentum; crumple zones and airbags increase the time, reducing force.'],
  [r`p = mv`, r`F = \frac{m\Delta v}{\Delta t}`], 'Give velocities opposite signs if they move in opposite directions.'],
['p-stopping', 'Stopping distances & road safety', 'AEOWI', '', [
  'Stopping distance = thinking distance + braking distance.',
  'Thinking distance rises with reaction time (tiredness, alcohol, drugs, distractions) and speed.',
  'Braking distance rises with speed, poor brakes or tyres, and wet or icy roads.',
  'Large decelerations can overheat brakes and cause skidding.'],
  [r`\text{work done by brakes} = Fd = \tfrac12 mv^2`], 'Doubling speed doubles thinking distance but roughly quadruples braking distance.'],
['p-springs', 'Elasticity & Hooke\'s law', '', '', [
  'Force = spring constant × extension, up to the limit of proportionality.',
  'Elastic deformation: returns to original shape; inelastic: permanently stretched.',
  'Energy stored in a stretched spring = ½ke².'],
  [r`F = ke`, r`E_e = \tfrac12 ke^2`], 'Extension = new length − original length, not the total length.'],
['p-moments', 'Moments, levers & gears', 'AEOWIC', 's', [
  'Moment = force × perpendicular distance from the pivot.',
  'Balanced object: total clockwise moment = total anticlockwise moment.',
  'Levers and gears transmit the rotational effect of forces.'],
  [r`M = Fd`], 'Use the perpendicular distance to the line of the force.'],
['p-pressure', 'Pressure in fluids', '', 's', [
  'Pressure = force ÷ area (Pa = N/m²).',
  'Pressure in a liquid increases with depth and density.',
  'Upthrust is caused by greater pressure on the bottom of an object than the top.',
  'Atmospheric pressure decreases with height.'],
  [r`p = \frac{F}{A}`, r`p = h\rho g`], 'An object floats when upthrust equals its weight.'],
]],
['Waves', [
['p-waves', 'Wave properties', '', '', [
  'Transverse waves oscillate at right angles to the direction of travel (light, water); longitudinal waves oscillate parallel (sound).',
  'Amplitude, wavelength, frequency and period describe a wave.',
  'Waves transfer energy, not matter.',
  'Measure wave speed with a ripple tank or a stretched string.'],
  [r`v = f\lambda`, r`T = \frac{1}{f}`], 'Amplitude is measured from the middle (rest position) to a peak, not peak to trough.'],
['p-em-spectrum', 'Electromagnetic spectrum', '', '', [
  'Order (long λ → short λ): radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.',
  'All EM waves are transverse and travel at 3 × 10⁸ m/s in a vacuum.',
  'Uses: radio (communication), microwaves (cooking, satellites), IR (heaters, cameras), UV (sterilising), X-rays and gamma (medical).',
  'UV, X-rays and gamma are ionising: they can damage cells and cause cancer.'],
  [r`c = f\lambda`], 'Higher frequency means more energy and more danger.'],
['p-light', 'Reflection, refraction & lenses', '', '', [
  'Angle of incidence = angle of reflection, measured from the normal.',
  'Light bends towards the normal when it slows down entering a denser medium.',
  'S|Convex lenses form real or virtual images; concave lenses always form virtual images.',
  'S|Magnification = image height ÷ object height.',
  'Total internal reflection occurs above the critical angle (used in optical fibres).'],
  [r`n = \frac{\sin i}{\sin r}`, r`\sin c = \frac{1}{n}`], 'Measure angles from the normal, not from the surface.'],
['p-sound', 'Sound & ultrasound', '', 's', [
  'Sound is a longitudinal wave and needs a medium; it cannot travel through a vacuum.',
  'Human hearing range is about 20 Hz to 20 kHz; ultrasound is above 20 kHz.',
  'Ultrasound reflects at boundaries and is used for scans and echo-sounding.',
  'Seismic P-waves are longitudinal; S-waves are transverse and cannot pass through liquid.'],
  [r`s = vt\quad(\text{echo: halve the distance})`], 'For echoes, the sound travels there and back.'],
]],
['Magnetism & electromagnetism', [
['p-magnets', 'Magnets & magnetic fields', '', '', [
  'Like poles repel; unlike poles attract. Field lines go from north to south.',
  'Permanent magnets have their own field; induced magnets only become magnetic in a field.',
  'A current in a wire creates a circular magnetic field; a solenoid makes a field like a bar magnet.',
  'An iron core makes an electromagnet stronger.'],
  [], 'Iron, steel, nickel and cobalt are magnetic; most metals are not.'],
['p-motor-effect', 'The motor effect & electric motors', '', '', [
  'A current-carrying wire in a magnetic field feels a force (Fleming\'s left-hand rule).',
  'H|Force = magnetic flux density × current × length.',
  'A coil in a field rotates; a split-ring commutator keeps it turning in one direction.',
  'S|Loudspeakers use the motor effect to turn a.c. signals into vibrations.'],
  [r`F = BIl`], 'Thumb = motion, first finger = field, second finger = current.'],
['p-induction', 'Electromagnetic induction & transformers', '', '', [
  'Moving a wire or changing a magnetic field induces a p.d. (and current in a complete circuit).',
  'Generators: alternators give a.c.; dynamos give d.c.',
  'Transformers need a.c. and an iron core; step-up has more turns on the secondary.',
  'For an ideal transformer, power in = power out: VₚIₚ = VₛIₛ.'],
  [r`\frac{V_p}{V_s} = \frac{n_p}{n_s}`, r`V_pI_p = V_sI_s`], 'Transformers do not work with d.c.'],
]],
['Space physics', [
['p-solar-system', 'The solar system & orbits', '', 's', [
  'Our solar system: the Sun, eight planets, dwarf planets, moons, asteroids and comets.',
  'Gravity provides the centripetal force for orbits; velocity changes even at constant speed.',
  'A smaller orbit needs a higher speed to stay stable.'],
  [r`v = \frac{2\pi r}{T}`], 'Moons orbit planets; planets orbit the Sun.'],
['p-stars', 'Life cycle of stars', '', 's', [
  'Nebula → protostar → main sequence (fusion balances gravity) → red giant → white dwarf.',
  'Massive stars: red supergiant → supernova → neutron star or black hole.',
  'Elements heavier than iron are made in supernovae.'],
  [], 'A main-sequence star is stable because outward pressure from fusion balances gravity.'],
['p-redshift', 'Red-shift & the Big Bang', '', 's', [
  'Light from distant galaxies is red-shifted: wavelengths are stretched as galaxies move away.',
  'More distant galaxies have greater red-shift, so they move away faster: the universe is expanding.',
  'Cosmic microwave background radiation is evidence for the Big Bang.',
  'Dark matter and dark energy are not yet understood.'],
  [r`\frac{\Delta\lambda}{\lambda_0} = \frac{v}{c}`], 'Red-shift is evidence, not proof, and only the Big Bang explains CMB.'],
]],
]};
