const r = String.raw;
export default {
'p-energy-transfers': r`
Energy is never used up. It is **transferred** between **stores**, and the total amount stays the same. Physics questions on energy almost always come down to: which store is emptying, which store is filling, and how much energy moved?

@fig energy-drop | As the ball falls, its gravitational potential energy store empties and its kinetic energy store fills.

## Energy stores and transfers
:: Kinetic store :: Energy an object has because it is moving.
:: Gravitational potential store :: Energy an object has because of its height in a gravitational field.
:: Elastic potential store :: Energy stored in a stretched, squashed or bent object.
:: Thermal store :: Energy of the particles in an object; the hotter it is, the more energy.
:: Chemical store :: Energy released in chemical reactions, e.g. food, fuel, batteries.
:: Nuclear store :: Energy held in the nucleus, released in fission, fusion or radioactive decay.
Energy is transferred between stores in four ways: **mechanically** (a force moving something), **electrically** (charge flowing), by **heating**, and by **radiation** (light, sound, infrared).

### Conservation of energy
Energy cannot be created or destroyed, only transferred usefully, stored or dissipated. In a **closed system** there is no net change in the total energy.

## Kinetic energy
$$ E_k = \tfrac{1}{2}mv^2 $$
$E_k$ is in joules (J), $m$ in kilograms (kg) and $v$ in metres per second (m/s). The speed is **squared**, so doubling the speed makes the kinetic energy four times bigger.

## Gravitational potential energy
$$ E_p = mgh $$
$g$ is the gravitational field strength (9.8 N/kg on Earth, often rounded to 10 N/kg in questions) and $h$ is the change in height in metres.

## Elastic potential energy
$$ E_e = \tfrac{1}{2}ke^2 $$
$k$ is the spring constant (N/m) and $e$ is the extension (m). This only works if the limit of proportionality has not been passed.

!ex A 0.5 kg ball is dropped from 3.2 m. How fast is it moving just before it hits the ground? (g = 9.8 N/kg)
Q: Assume no energy is wasted to air resistance.
GPE lost = $mgh = 0.5 \times 9.8 \times 3.2 = 15.68$ J. This all becomes kinetic energy.
$$ \tfrac{1}{2}mv^2 = 15.68 \Rightarrow v^2 = \frac{2 \times 15.68}{0.5} = 62.72 $$
A: $v = \sqrt{62.72} = 7.9$ m/s (to 2 s.f.). Notice the mass cancels: every object dropped from the same height lands at the same speed if air resistance is ignored.
!end

!tip In "show that" or "calculate the speed" questions, write the energy equation first (GPE lost = KE gained), then substitute. It earns method marks even if your arithmetic slips.
!! Forgetting to square the speed in ½mv², or squaring the whole of ½mv.
!! Using height in centimetres instead of metres.
!! Saying energy is "used up" or "lost". Say it is **transferred** or **dissipated** to the surroundings.
`,

'p-work-power': r`
**Work done** is energy transferred when a force moves an object. **Power** is how quickly that energy is transferred. Both appear in almost every physics paper.

@fig work | Work is done when the force moves the box through a distance in the direction of the force.

## Work done
$$ W = Fs $$
:: Work done (W) :: Energy transferred by a force, in joules (J).
:: Force (F) :: In newtons (N).
:: Distance (s) :: Distance moved **along the line of action** of the force, in metres (m).
One joule of work is done when a force of 1 N moves an object 1 m. So 1 J = 1 N m.
When you push against friction, work done against friction transfers energy to the **thermal store** of the surfaces, which is why they warm up.

## Power
$$ P = \frac{E}{t} \qquad P = \frac{W}{t} $$
Power is measured in **watts** (W). 1 W = 1 J of energy transferred per second. Two motors can lift the same load to the same height (same work done), but the more powerful one does it faster.

!ex A crane lifts a 600 kg load 12 m in 20 s. Find the work done and the power. (g = 9.8 N/kg)
Weight of load: $F = mg = 600 \times 9.8 = 5880$ N.
Work done: $W = Fs = 5880 \times 12 = 70\,560$ J.
A: Power $P = W/t = 70\,560 \div 20 = 3528$ W ≈ 3.5 kW.
!end

!tip Convert kJ to J and minutes to seconds before using P = E/t. Examiners love "a 2 kW kettle runs for 3 minutes".
!! Using the total distance travelled rather than the distance moved in the direction of the force.
!! Mixing up W (watts, the unit) with W (work done, the quantity).
`,

'p-efficiency': r`
No device transfers all of its input energy usefully. Some is always **dissipated**, usually to the thermal store of the surroundings. **Efficiency** tells you what fraction ends up where you want it.

@fig sankey | A Sankey diagram: the width of each arrow shows the amount of energy.

## Calculating efficiency
$$ \text{efficiency} = \frac{\text{useful energy output}}{\text{total energy input}} $$
$$ \text{efficiency} = \frac{\text{useful power output}}{\text{total power input}} $$
Efficiency has no units. Give it as a decimal (0.6) or multiply by 100 for a percentage (60%). It can never be more than 1 (100%).

!ex An electric motor is supplied with 500 J and does 350 J of useful work. Find its efficiency and the energy wasted.
A: Efficiency = 350 ÷ 500 = 0.70 = 70%. Wasted energy = 500 − 350 = 150 J, mostly heating the motor and surroundings and some as sound.
!end

## Reducing unwanted energy transfers
- **Lubrication** (oil, grease) reduces friction between moving parts.
- **Thermal insulation** (loft insulation, cavity walls, double glazing) reduces heat loss from buildings.
- **Streamlining** reduces air resistance on vehicles.
- Walls with a **lower thermal conductivity** and **thicker** walls slow the rate of energy transfer by heating.
Efficiency can be improved by reducing waste output (e.g. lubricating, insulating) or by recycling waste output (e.g. using waste heat to warm water).

:: Thermal conductivity :: How easily a material lets energy pass through it by conduction. Insulators have a low thermal conductivity.

!tip If a Sankey diagram is drawn on a grid, count squares to find each energy value. The useful and wasted arrows must add up to the input.
!! Giving an efficiency greater than 100%, which usually means the fraction is upside down.
!! Saying wasted energy "disappears". It is dissipated, spreading out into the surroundings, where it is less useful.
`,

'p-shc': r`
Different materials need different amounts of energy to warm up. Water needs a lot, which is why it is used in central heating and why the sea warms slowly in summer. This property is the **specific heat capacity**.

@fig shc | Required practical: heating a metal block with an electric heater and measuring the temperature rise.

## Specific heat capacity
:: Specific heat capacity (c) :: The energy needed to raise the temperature of 1 kg of a substance by 1 °C. Unit: J/kg °C.
$$ \Delta E = mc\Delta\theta $$
$\Delta E$ is the change in thermal energy (J), $m$ the mass (kg), $c$ the specific heat capacity and $\Delta\theta$ the temperature change (°C). Water has $c \approx 4200$ J/kg °C, a high value; metals such as copper have about 390 J/kg °C.

!ex How much energy is needed to heat 2.0 kg of water from 20 °C to 100 °C? (c = 4200 J/kg °C)
$\Delta\theta = 100 - 20 = 80$ °C.
A: $\Delta E = 2.0 \times 4200 \times 80 = 672\,000$ J = 672 kJ.
!end

## Required practical: measuring c
1. Measure the mass of the metal block on a balance.
2. Insert the heater and thermometer; wrap the block in insulation.
3. Record the starting temperature, switch on and record the energy supplied (joulemeter, or $E = VIt$ from voltmeter and ammeter readings).
4. Record the temperature every minute for about 10 minutes.
5. Plot temperature against energy supplied. The gradient is $1/(mc)$, so $c = 1/(m \times \text{gradient})$.
The value you get is usually **too high**, because some energy heats the surroundings instead of the block. Insulation and a thin layer of oil or water in the thermometer hole (better thermal contact) reduce this error.

!tip If you are given energy and asked for temperature change, rearrange first: Δθ = ΔE ÷ (mc).
!! Using the final temperature instead of the temperature change.
!! Using the mass in grams. Convert to kg first.
`,

'p-energy-resources': r`
We use energy resources for **electricity generation**, **transport** and **heating**. Exam questions ask you to compare them: reliability, cost, environmental impact and whether they will run out.

@fig power-station | Coal, oil, gas, nuclear and biofuel power stations all heat water to make steam, which turns a turbine.

## Renewable and non-renewable
:: Non-renewable :: Will run out because it is used faster than it can be replaced: coal, oil, natural gas (fossil fuels) and nuclear fuel (uranium, plutonium).
:: Renewable :: Will not run out because it is naturally replenished: solar, wind, hydroelectric, tidal, wave, geothermal and biofuel.

## Comparing resources
- **Fossil fuels:** reliable, can respond quickly to demand, relatively cheap to extract, but release CO₂ (climate change); coal and oil also release sulfur dioxide (acid rain).
- **Nuclear:** no CO₂ while running and very reliable, but radioactive waste must be stored for thousands of years and decommissioning is expensive.
- **Wind and solar:** no fuel cost, no emissions while running, but they depend on the weather (unreliable) and wind farms take up land and can be seen as unsightly.
- **Hydroelectric:** reliable and can respond quickly, but building dams floods valleys and destroys habitats.
- **Tidal:** very predictable (tides happen twice a day), but barrages are expensive and affect estuary habitats.
- **Geothermal:** reliable, only available in volcanic areas.
- **Biofuels:** renewable and described as carbon neutral (plants absorb CO₂ as they grow), but growing crops for fuel uses land that could grow food.

## Trends
Fossil fuels still supply a large share of world energy, especially for transport. The UK is increasing its use of renewables to cut carbon emissions, while keeping some reliable stations (gas, nuclear) for when demand is high or the wind is not blowing.

!tip "Evaluate" questions need both sides and a conclusion. Give one advantage and one disadvantage per resource, then a final judgement.
!! Calling nuclear power renewable. It is not, because uranium is a finite resource.
!! Saying renewables cause "no pollution at all". Manufacturing and building them still has environmental costs.
`,

'p-thermal-transfer': r`
Thermal energy moves from hotter places to colder places in three ways. Knowing which way dominates explains everything from saucepan handles to vacuum flasks.

@fig thermal | Conduction through solids, convection in fluids, radiation through empty space.

## Conduction
In a solid, particles **vibrate** more when heated and pass on this energy to their neighbours through collisions. Metals are excellent conductors because they also contain **free (delocalised) electrons**, which move through the metal and carry energy quickly. Non-metals and gases are poor conductors (good insulators).

## Convection
Convection happens in **liquids and gases** (fluids). When part of a fluid is heated, its particles move faster and spread out, so that part becomes **less dense** and rises. Cooler, denser fluid sinks to take its place. This sets up a **convection current**.

## Radiation
All objects emit and absorb **infrared radiation**. Hotter objects emit more. Radiation is an electromagnetic wave, so it needs **no medium** and can travel through a vacuum (this is how the Sun warms the Earth).
- Matt black surfaces are the best **absorbers** and best **emitters**.
- Shiny, white or silvery surfaces are the worst absorbers and emitters (they are good reflectors).

## Reducing heat loss
- A **vacuum flask** has a vacuum between two walls (stops conduction and convection), silvered surfaces (reduce radiation) and a plastic stopper (reduces conduction and convection out of the top).
- Houses use **loft insulation** and **cavity wall insulation**: materials that trap pockets of air, which reduces conduction and convection.

!tip For "explain" questions, name the method and describe what the particles are doing: vibrating, moving faster, becoming less dense.
!! Saying "heat rises". It is the hot, less dense **fluid** that rises.
!! Saying radiation needs particles. It is the only method that works in a vacuum.
`,

'p-circuits': r`
Every electricity question builds on three quantities: **current**, **potential difference** and **resistance**, and the equations that link them.

@fig basic-circuit | Ammeters go in series with a component; voltmeters go in parallel across it.

## Current and charge
:: Current (I) :: The rate of flow of electric charge, measured in amperes (A) with an ammeter connected **in series**.
:: Charge (Q) :: Measured in coulombs (C). In metal wires, the charge carriers are electrons.
$$ Q = It $$
In a single closed loop, the current is the **same everywhere**. Conventional current flows from + to −, although electrons actually move from − to +.

## Potential difference
:: Potential difference (V) :: The energy transferred per unit charge between two points, measured in volts (V) with a voltmeter connected **in parallel**.
$$ E = QV $$
1 volt = 1 joule per coulomb. A 12 V battery gives 12 J of energy to each coulomb of charge that passes through it.

## Resistance
:: Resistance (R) :: How much a component opposes the flow of current, measured in ohms (Ω).
$$ V = IR $$
For a fixed p.d., a bigger resistance means a smaller current. In an **ohmic conductor** (e.g. a resistor at constant temperature), current is directly proportional to p.d., so the resistance is constant.

## Circuit symbols
You need to recognise and draw: cell, battery, switch (open and closed), lamp, fuse, voltmeter, ammeter, fixed resistor, variable resistor, diode, LED, LDR and thermistor.

!ex A current of 0.25 A flows through a 48 Ω resistor for 2 minutes.
Q: Find the potential difference and the charge that flows.
$V = IR = 0.25 \times 48 = 12$ V.
A: $t = 2 \times 60 = 120$ s, so $Q = It = 0.25 \times 120 = 30$ C.
!end

!tip Write the equation, substitute with units, then rearrange. If I = V ÷ R gives a huge current, check whether the resistance was in kΩ.
!! Putting a voltmeter in series or an ammeter in parallel.
!! Leaving time in minutes in Q = It.
`,

'p-series-parallel': r`
Circuits are built from two arrangements. The rules for current, potential difference and resistance are different in each, and many questions test exactly that difference.

@fig series-parallel | In series the current is the same everywhere; in parallel it splits between the branches.

## Series circuits
- The **current is the same** through every component.
- The supply p.d. is **shared** between the components: $V_{total} = V_1 + V_2 + \dots$
- The total resistance is the **sum** of the resistances.
$$ R_{total} = R_1 + R_2 $$
- If one lamp breaks, the circuit is broken and everything stops.

## Parallel circuits
- The **p.d. across each branch is the same** as the supply p.d.
- The total current is the **sum** of the branch currents: $I_{total} = I_1 + I_2 + \dots$
- Adding a resistor in parallel **decreases** the total resistance, because there are more paths for the current. The total is always less than the smallest individual resistance.
- Each branch can be switched independently, which is why house lights are wired in parallel.

!ex A 6.0 V battery is connected to a 4 Ω and an 8 Ω resistor in series.
Q: Find the current and the p.d. across each resistor.
$R_{total} = 4 + 8 = 12$ Ω, so $I = V/R = 6.0/12 = 0.50$ A.
A: $V_4 = 0.50 \times 4 = 2.0$ V and $V_8 = 0.50 \times 8 = 4.0$ V. Check: 2.0 + 4.0 = 6.0 V. The larger resistor gets the larger share.
!end

!ex Two 6 Ω resistors are in parallel across a 12 V supply. Find the total current.
Each branch has 12 V across it, so each current is $12/6 = 2$ A.
A: Total current = 2 + 2 = 4 A (the total resistance is 3 Ω, half of one resistor).
!end

!tip In parallel questions, work out each branch separately using V = IR with the full supply p.d., then add the currents.
!! Adding parallel resistances like series ones.
!! Thinking the current gets "used up" as it goes round a series circuit.
`,

'p-iv': r`
An **I–V characteristic** is a graph of current against potential difference for a component. Its shape tells you how the component's resistance behaves.

@fig iv | Resistor: straight line through the origin. Filament lamp: curve that flattens. Diode: current flows one way only.

## The three graphs
- **Fixed resistor (at constant temperature):** a straight line through the origin. Current is directly proportional to p.d., so the resistance is constant (ohmic).
- **Filament lamp:** a curve that gets flatter. As the current increases the filament heats up, its ions vibrate more, electrons collide with them more often, and the **resistance increases**.
- **Diode:** current flows in only one direction (forward bias). In the reverse direction the resistance is very high, so the current is almost zero.

## Required practical: I–V characteristics
Set up the component in series with an ammeter and a variable resistor (or variable power supply), with a voltmeter across the component. Change the p.d. in steps, record V and I, then **reverse the connections** to get negative values. Keep currents low so the resistor does not heat up.

## Sensing components
:: LDR (light-dependent resistor) :: Resistance **decreases** as light intensity increases. Used in automatic night lights.
:: Thermistor (NTC) :: Resistance **decreases** as temperature increases. Used in thermostats and fire alarms.
In a **potential divider** (two components in series), the component with the larger resistance takes the larger share of the p.d. So in the dark an LDR's p.d. rises, which can switch on a lamp.

!tip To find resistance from an I–V graph, read off one point and use R = V ÷ I. Do not use the gradient unless the axes are the right way round and the line goes through the origin.
!! Saying a filament lamp's resistance decreases as it heats up. It increases.
!! Getting the LDR and thermistor behaviours mixed up: both decrease, one with light, one with temperature.
`,

'p-mains': r`
Electricity in UK homes is **alternating current** at about 230 V and 50 Hz. Plugs, cables and earthing are designed to stop that voltage hurting anyone.

@fig plug | The three wires in a UK plug: live (brown), neutral (blue) and earth (green and yellow).

## a.c. and d.c.
:: Direct current (d.c.) :: Current that flows in one direction only, e.g. from a cell or battery.
:: Alternating current (a.c.) :: Current that keeps reversing direction. UK mains is a.c. with a frequency of 50 Hz and a p.d. of about 230 V.

## The three wires
- **Live wire (brown):** carries the alternating p.d. from the supply, about 230 V.
- **Neutral wire (blue):** completes the circuit; it is at or close to 0 V.
- **Earth wire (green and yellow):** a safety wire connected to the metal case of an appliance. It is at 0 V and only carries current if there is a fault.

## Why the live wire is dangerous
Your body is at 0 V. Touching the live wire creates a large p.d. across your body, so a current flows through you: an electric shock, which can be fatal. This can happen **even if the switch is off**, because the live wire is still connected to the mains.

## Fuses and earthing
If the live wire touches a metal case, a large current flows through the earth wire. This **melts the fuse** (or trips a circuit breaker), cutting off the live supply so the case is no longer dangerous. Appliances with plastic cases are **double insulated** and do not need an earth wire.

!tip When choosing a fuse, calculate the normal current with I = P ÷ V, then pick the next fuse rating above it (3 A, 5 A or 13 A).
!! Saying the earth wire carries current all the time. It only carries current in a fault.
!! Saying a switched-off appliance is always safe to touch inside.
`,

'p-elec-power': r`
**Power** tells you how fast an appliance transfers energy. The **National Grid** delivers that energy across the country, and uses transformers to keep the waste low.

@fig grid | Step-up transformers raise the voltage for transmission; step-down transformers lower it for homes.

## Power equations
$$ P = VI \qquad P = I^2R $$
$$ E = Pt \qquad E = QV $$
$P$ in watts, $V$ in volts, $I$ in amps, $R$ in ohms, $E$ in joules and $t$ in seconds. A 2 kW kettle transfers 2000 J every second.

!ex A 3.0 kW heater runs from the 230 V mains for 30 minutes.
Q: Find the current and the energy transferred.
$I = P/V = 3000/230 = 13$ A (2 s.f.).
A: $E = Pt = 3000 \times (30 \times 60) = 5\,400\,000$ J = 5.4 MJ.
!end

## The National Grid
The National Grid is a system of cables and transformers linking power stations to consumers.
1. Power stations generate electricity at about 25 kV.
2. **Step-up transformers** increase the p.d. to as much as 400 kV.
3. For the same power, a higher p.d. means a **lower current** (P = VI). The power wasted heating the cables is $P = I^2R$, so a low current means much less energy lost.
4. **Step-down transformers** reduce the p.d. to 230 V for safe use in homes.
[H] For an ideal (100% efficient) transformer: $V_p I_p = V_s I_s$.

!tip Explain the grid in a chain: higher voltage → lower current → less heating of cables → more efficient. Each link is usually a mark.
!! Saying transformers increase the power. They change the voltage and current, but the power out can never be more than the power in.
`,

'p-static': r`
Static electricity builds up when charge is transferred by **friction** between insulating materials. It explains sparks, clinging clothes and why balloons stick to walls.

@fig field | Field lines show the direction of the force on a small positive charge.

## Charging by friction
When two insulators are rubbed together, **electrons** are transferred from one to the other. Only electrons move; positive charges stay put.
- The material that **gains** electrons becomes **negatively** charged.
- The material that **loses** electrons becomes **positively** charged by the same amount.
Like charges repel; unlike charges attract. These are non-contact forces, and the force gets weaker as the distance increases.

## Sparks
As charge builds up, the p.d. between the object and the earth increases. If it gets high enough, electrons jump across the gap, producing a **spark**. This is why refuelling aircraft are earthed.

## Electric fields
A charged object creates an **electric field** around it. Another charge in that field feels a force. Field lines point **away from positive** and **towards negative** charges; the closer the lines, the stronger the field.

!tip If asked why a rubbed rod becomes positive, the answer is "it lost electrons", never "it gained positive charges".
!! Saying protons are transferred when objects are rubbed.
`,

'p-density': r`
**Density** tells you how much mass is packed into a given volume. It links directly to the particle model: particle spacing explains why gases are much less dense than solids.

@fig states | Particles in solids are tightly packed in a regular pattern; in gases they are far apart.

## Density
$$ \rho = \frac{m}{V} $$
:: Density (ρ) :: Mass per unit volume, in kg/m³ (or g/cm³).
1 g/cm³ = 1000 kg/m³. Water has a density of about 1000 kg/m³; objects denser than water sink in it.

## The particle model
- **Solids:** particles touch in a regular arrangement and vibrate about fixed positions. Fixed shape and volume.
- **Liquids:** particles touch but are randomly arranged and can move past each other. Fixed volume, takes the shape of its container.
- **Gases:** particles are far apart and move quickly and randomly. Fill the container. Very low density.
Changes of state are **physical changes**: they are reversible and the mass is conserved, because the number of particles stays the same.

## Required practical: measuring density
- **Regular solid:** measure mass on a balance; measure the sides with a ruler and calculate volume (length × width × height).
- **Irregular solid:** use a **eureka (displacement) can**. Fill it to the spout, lower in the object, and collect the displaced water in a measuring cylinder. Volume of water = volume of object.
- **Liquid:** put a measuring cylinder on a balance, zero it, pour in liquid and read volume and mass.

@fig eureka | The volume of water pushed out equals the volume of the object.

!ex A stone has a mass of 156 g and displaces 60 cm³ of water. Find its density in kg/m³.
$\rho = 156 \div 60 = 2.6$ g/cm³.
A: $2.6 \times 1000 = 2600$ kg/m³.
!end

!tip Watch the units: if mass is in g and volume in cm³ the answer is in g/cm³. Multiply by 1000 to get kg/m³.
!! Saying particles in a solid do not move. They vibrate.
!! Saying particles expand when heated. The spacing between particles increases; the particles themselves don't change size.
`,

'p-latent-heat': r`
When a substance melts or boils, energy goes in but the **temperature stays the same**. That hidden energy is called **latent heat**.

@fig heating | The flat parts of the heating curve are where the state is changing.

## Internal energy
:: Internal energy :: The total kinetic energy and potential energy of all the particles in a system.
Heating a system increases its internal energy. This either **raises the temperature** (particles move faster: more kinetic energy) or **changes the state** (bonds between particles are weakened or broken: more potential energy), but not both at once.

## Specific latent heat
:: Specific latent heat (L) :: The energy needed to change the state of 1 kg of a substance without changing its temperature. Unit: J/kg.
:: Specific latent heat of fusion :: For changing between solid and liquid.
:: Specific latent heat of vaporisation :: For changing between liquid and gas.
$$ E = mL $$

!ex How much energy is needed to boil away 0.40 kg of water that is already at 100 °C? (L = 2 260 000 J/kg)
A: $E = mL = 0.40 \times 2\,260\,000 = 904\,000$ J = 904 kJ.
!end

## Reading a heating curve
- Sloping sections: one state warming up; use $\Delta E = mc\Delta\theta$.
- Flat sections: melting or boiling; use $E = mL$.
- A cooling curve is the reverse: the flat sections are where it is condensing or freezing, and energy is released.

!tip If a question includes both warming and a change of state, split it into steps: warm up (mcΔθ), change state (mL), then add the energies.
!! Saying the temperature rises while a substance melts.
!! Mixing up specific heat capacity (per °C) with specific latent heat (no temperature change).
`,

'p-gas-pressure': r`
A gas exerts pressure because its particles constantly **collide with the walls** of its container. Changing temperature or volume changes how often and how hard they hit.

@fig gas | Each collision exerts a force on the wall; the total force per unit area is the pressure.

## Pressure and temperature
The particles in a gas move in random directions at a range of speeds. Their average kinetic energy is linked to the temperature.
If you heat a gas in a **sealed container of fixed volume**:
1. The particles gain kinetic energy and move faster.
2. They collide with the walls **more often** and **with more force**.
3. So the **pressure increases**.

## Pressure and volume
At **constant temperature**, if a fixed mass of gas is squashed into a smaller volume, the particles hit the walls more often, so the pressure increases.
$$ pV = \text{constant} $$
[H] **Doing work on a gas** (e.g. pumping up a bicycle tyre) transfers energy to the gas particles, increasing their kinetic energy and so the **temperature** of the gas.

!ex A gas has a volume of 0.60 m³ at a pressure of 100 kPa. It is compressed at constant temperature to 0.15 m³.
Q: Find the new pressure.
$p_1V_1 = p_2V_2 \Rightarrow 100 \times 0.60 = p_2 \times 0.15$.
A: $p_2 = 60 \div 0.15 = 400$ kPa (the volume was quartered, so the pressure quadruples).
!end

!tip Every explanation needs the same chain: particles → speed or number of collisions → force on walls → pressure.
!! Saying the particles get bigger or that "there are more particles" when a sealed gas is heated.
`,

'p-atom': r`
Atoms are tiny: about 1 × 10⁻¹⁰ m across. Our model of what is inside them changed as new evidence came in, which makes this topic a classic "how science works" question.

@fig atom | The nuclear model, and the alpha-scattering experiment that led to it.

## Structure of the atom
:: Proton :: In the nucleus; relative charge +1, relative mass 1.
:: Neutron :: In the nucleus; charge 0, relative mass 1.
:: Electron :: In shells (energy levels) around the nucleus; charge −1, very small mass.
The nucleus has a radius about 1/10 000 of the atom's radius, but contains almost all its mass. Atoms have equal numbers of protons and electrons, so they have no overall charge.
:: Atomic number :: The number of protons. All atoms of one element have the same atomic number.
:: Mass number :: Protons + neutrons.
:: Isotopes :: Atoms of the same element with different numbers of neutrons.
Electrons can move to a higher shell by **absorbing** electromagnetic radiation, and drop back by **emitting** it. If an atom loses an outer electron it becomes a positive **ion**.

## How the model developed
1. **Dalton:** atoms were tiny solid spheres that could not be divided.
2. **Thomson** discovered the electron and proposed the **plum pudding model**: a ball of positive charge with electrons embedded in it.
3. **Rutherford, Geiger and Marsden** fired alpha particles at thin gold foil. Most went straight through, but a few were deflected through large angles. This meant the atom is **mostly empty space** with a tiny, dense, **positive nucleus**. This is the nuclear model.
4. **Bohr** suggested electrons orbit in fixed shells at set distances; his calculations matched experimental results.
5. Later experiments showed the nucleus contains smaller positive particles (protons); **Chadwick** discovered the neutron about 20 years after the nucleus was accepted.

!tip For the alpha-scattering experiment, link each observation to a conclusion: most passed straight through → mostly empty space; some deflected → positive nucleus; very few bounced back → nucleus is tiny and dense.
!! Saying the plum pudding model has a nucleus. It has no nucleus.
`,

'p-radioactivity': r`
Some nuclei are **unstable**. They give out radiation at random to become more stable: this is **radioactive decay**. Different types of radiation behave very differently.

@fig penetration | Alpha is stopped by paper, beta by a few mm of aluminium; gamma is only reduced by thick lead or concrete.

## Types of nuclear radiation
:: Alpha (α) :: Two protons and two neutrons (a helium nucleus). Strongly ionising, range of a few cm in air, stopped by paper or skin.
:: Beta (β) :: A fast-moving electron emitted when a neutron turns into a proton. Moderately ionising, range of about a metre in air, stopped by a few mm of aluminium.
:: Gamma (γ) :: An electromagnetic wave from the nucleus. Weakly ionising, very penetrating, reduced by thick lead or concrete.
:: Neutron (n) :: Some unstable nuclei emit neutrons.
:: Activity :: The rate at which a source decays, measured in becquerels (Bq). 1 Bq = 1 decay per second.

## Nuclear equations
Mass numbers and atomic numbers must balance on both sides.
$$ ^{238}_{92}\text{U} \rightarrow ^{234}_{90}\text{Th} + ^{4}_{2}\text{He} $$
Alpha decay: mass number −4, atomic number −2.
$$ ^{14}_{6}\text{C} \rightarrow ^{14}_{7}\text{N} + ^{0}_{-1}\text{e} $$
Beta decay: mass number unchanged, atomic number +1. Gamma emission changes neither number.

## Contamination and irradiation
- **Irradiation:** being exposed to radiation from an outside source. The object does **not** become radioactive.
- **Contamination:** radioactive atoms get onto or into an object. It stays dangerous until the atoms decay. Alpha sources are most dangerous **inside** the body; outside the body, beta and gamma are more dangerous because they can reach organs.

!tip Remember "paper, aluminium, lead" for α, β, γ, and that ionising power goes the opposite way to penetrating power.
!! Saying gamma is stopped completely by lead. It is only reduced.
!! Saying an irradiated object becomes radioactive.
`,

'p-half-life': r`
Radioactive decay is **random**: you can't predict when one nucleus will decay. But with billions of nuclei, the rate is very predictable, and is described by the **half-life**.

@fig halflife | Every half-life, the activity halves: 800 → 400 → 200 → 100 Bq.

## Half-life
:: Half-life :: The time it takes for the number of unstable nuclei in a sample to halve, or for the count rate (activity) to fall to half its initial value.
To find half-life from a graph: read the starting activity, find half of it, read across to the curve and down to the time axis. Check with a second halving.

!ex A sample has an activity of 640 Bq. Its half-life is 3 hours. What is its activity after 12 hours?
12 hours = 4 half-lives.
A: 640 → 320 → 160 → 80 → 40 Bq.
!end
[H] **Net decline as a ratio:** after 4 half-lives the activity is (1/2)⁴ = 1/16 of the original.

## Background radiation
Low-level radiation is around us all the time, from **natural sources** (rocks such as granite, radon gas, cosmic rays) and **man-made sources** (medical X-rays, fallout from nuclear testing). Subtract background count from measurements before working out half-life.

## Uses of radiation
- **Medical tracers:** gamma emitters with short half-lives are injected or swallowed and detected outside the body.
- **Radiotherapy:** gamma beams kill cancer cells.
- **Sterilising** medical equipment and food with gamma radiation.
- **Smoke alarms** use an alpha source.
- **Thickness monitoring:** beta sources control the thickness of paper or foil.
Choose a source by its **type** (penetration) and **half-life** (long enough to work, short enough not to linger).

!tip For "choose a source" questions, justify both the radiation type and the half-life.
!! Assuming that after two half-lives everything has decayed. Only three-quarters has.
`,

'p-fission-fusion': r`
Huge amounts of energy are stored in nuclei. **Fission** splits heavy nuclei; **fusion** joins light ones. Nuclear power stations use fission; stars are powered by fusion.

@fig fission | A neutron is absorbed by uranium-235, which splits into two smaller nuclei, releasing 2–3 neutrons and energy.

## Nuclear fission
1. A large unstable nucleus (uranium-235 or plutonium-239) **absorbs a neutron**. (Spontaneous fission is rare.)
2. It splits into **two smaller nuclei** (daughter nuclei), roughly equal in size.
3. Two or three **neutrons** are released, together with gamma rays. Energy is released as kinetic energy of the products.
4. The released neutrons can be absorbed by other nuclei, causing a **chain reaction**.

## Inside a reactor
- **Control rods** (boron) absorb neutrons to control the rate of fission.
- The **moderator** (water or graphite) slows the neutrons down so they are more easily absorbed by uranium-235.
- **Concrete shielding** absorbs radiation.
An uncontrolled chain reaction is what happens in a nuclear weapon.

## Nuclear fusion
Fusion is the joining of two **light nuclei** (e.g. isotopes of hydrogen) to form a heavier nucleus (helium). Some of the mass is converted into energy. It needs extremely high temperatures and pressures so the positive nuclei can overcome their repulsion. Fusion powers the Sun, but we can't yet build a practical fusion power station.

!tip Fission = splitting (think "fissure"); fusion = joining ("fusing together").
!! Saying fission needs a proton to start it. It is a neutron.
`,
};
