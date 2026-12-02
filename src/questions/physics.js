// Practice questions for physics (original, written for Folio). Format: see src/core/qparse.js
import { parse } from '../core/qparse.js';
export default parse(String.raw`
@ p-energy-transfers
? A 2 kg ball is lifted 5 m. How much gravitational potential energy does it gain? ($g = 9.8$ N/kg)
+ $98$ J
- $10$ J
- $49$ J
- $980$ J
= $E_p = mgh = 2 \times 9.8 \times 5 = 98$ J.
? What is the kinetic energy of a 4 kg trolley moving at 3 m/s?
+ $18$ J
- $12$ J
- $36$ J
- $6$ J
= $E_k = \frac12 mv^2 = \frac12 \times 4 \times 9 = 18$ J.
? A battery powers a torch. Which energy store decreases?
+ Chemical
- Thermal
- Kinetic
- Elastic potential
= Energy is transferred from the battery's chemical store, mostly to thermal and by light.
? What happens to the kinetic energy of a car if its speed doubles?
+ It quadruples
- It doubles
- It halves
- It stays the same
= $E_k \propto v^2$, so $2^2 = 4$ times.
? A spring with $k = 200$ N/m is stretched by 0.1 m. How much elastic potential energy is stored?
+ $1$ J
- $20$ J
- $10$ J
- $2$ J
= $E_e = \frac12 ke^2 = \frac12 \times 200 \times 0.01 = 1$ J.
? In a closed system, what can be said about the total energy?
+ It stays the same
- It always decreases
- It always increases
- It depends on the temperature
= Energy cannot be created or destroyed (conservation of energy).
# 3
A 0.5 kg ball is dropped from a height of 3.2 m. Ignoring air resistance, calculate its speed just before it hits the ground. ($g = 9.8$ N/kg)
* $E_p = 0.5 \times 9.8 \times 3.2 = 15.68$ J (1)
* $15.68 = \frac12 \times 0.5 \times v^2$ (1)
* $v = 7.9$ m/s (1)
# 2
Describe the energy transfers when a bungee jumper falls from a bridge and the cord starts to stretch.
* gravitational potential energy store decreases and kinetic energy store increases as the jumper falls (1)
* as the cord stretches, energy is transferred to the elastic potential store of the cord (and the kinetic store decreases) (1)
# 3
A car of mass 1200 kg is travelling at 15 m/s. Calculate the kinetic energy of the car and state the energy store it ends up in when the car brakes to a stop.
* $E_k = \frac12 \times 1200 \times 15^2$ (1)
* $135\,000$ J (1)
* thermal energy store of the brakes and surroundings (1)
@ p-work-power
? A force of 50 N moves a box 4 m. How much work is done?
+ $200$ J
- $12.5$ J
- $54$ J
- $0.08$ J
= $W = Fs = 50 \times 4$.
? What is the unit of power?
+ Watt
- Joule
- Newton
- Volt
= 1 W = 1 J/s.
? A motor transfers 6000 J in 20 s. What is its power?
+ $300$ W
- $120\,000$ W
- $6020$ W
- $0.003$ W
= $P = E/t = 6000 \div 20$.
? One joule of work is done when…
+ a force of 1 N moves an object 1 m in the direction of the force
- a power of 1 W is used for 1 hour
- a mass of 1 kg is lifted 1 m
- a current of 1 A flows for 1 s
= This is the definition of 1 J = 1 N m.
? Two students run up the same stairs. A takes 4 s and B takes 6 s. They have equal weight. Who is more powerful?
+ A, because the same work is done in less time
- B, because they take longer
- They have the same power
- It cannot be known without their speed
= Equal work, so the shorter time gives the larger power.
# 3
A crane lifts a 500 kg load through 12 m in 20 s. Calculate the useful power output of the crane. ($g = 9.8$ N/kg)
* work done $= mgh = 500 \times 9.8 \times 12 = 58\,800$ J (1)
* $P = 58\,800 \div 20$ (1)
* $2940$ W (1)
# 2
Explain why a cyclist's tyres get warm when the bicycle brakes are applied, in terms of work done.
* the friction force does work against the motion (1)
* energy is transferred to the thermal store of the brakes / wheels (1)
# 3
A 60 W motor runs for 2 minutes. Calculate the energy it transfers, and the force it could exert if all this energy did work moving an object 36 m.
* $E = 60 \times 120 = 7200$ J (1)
* $F = W \div s = 7200 \div 36$ (1)
* $200$ N (1)
@ p-efficiency
? A motor uses 500 J and transfers 400 J usefully. What is its efficiency?
+ $0.8$ (80%)
- $1.25$
- $0.2$ (20%)
- $100$ J
= Efficiency = useful ÷ total = 400 ÷ 500.
? Why can no device be more than 100% efficient?
+ Energy cannot be created, so useful output cannot exceed input
- Machines always use electricity
- Friction increases the input
- Efficiency is measured in joules
= Conservation of energy.
? Which would reduce energy wasted in a machine?
+ Lubricating moving parts
- Increasing friction
- Running it hotter
- Adding more moving parts
= Lubrication reduces friction and so thermal energy losses.
? Which best reduces heat loss through the walls of a house?
+ Cavity wall insulation
- Single glazing
- Thinner walls
- Dark-coloured paint inside
= Insulation has low thermal conductivity and traps air.
? A kettle is 90% efficient and transfers 1800 J usefully. What is the total input?
+ $2000$ J
- $1620$ J
- $1980$ J
- $200$ J
= Total = useful ÷ efficiency = 1800 ÷ 0.9.
# 2
A light bulb has an input power of 60 W and wastes 51 W as heat. Calculate its efficiency.
* useful power $= 9$ W (1)
* $9 \div 60 = 0.15$ (15%) (1)
# 4
A student tests how the thickness of insulation around a beaker affects cooling. Describe a method that would give valid results.
* use the same starting temperature and volume of hot water each time (1)
* use different thicknesses of the same insulating material (1)
* measure the temperature at regular intervals (e.g. every minute) with a thermometer, for the same total time (1)
* compare the temperature drop or rate of cooling for each thickness; repeat for reliability (1)
# 2
Give two ways a car manufacturer could increase the efficiency of a car engine.
* reduce friction by lubricating moving parts (1)
* make the car more streamlined / lighter to reduce air resistance and wasted energy (1)
@ p-shc
? What does specific heat capacity mean?
+ The energy needed to raise 1 kg of a substance by 1 °C
- The energy needed to melt 1 kg of a substance
- The temperature at which a substance boils
- The energy stored in 1 kg of a substance
= Units: J/kg °C.
? How much energy raises 2 kg of water by 10 °C? ($c = 4200$ J/kg °C)
+ $84\,000$ J
- $8400$ J
- $42\,000$ J
- $840$ J
= $\Delta E = mc\Delta\theta = 2 \times 4200 \times 10$.
? Water has a high specific heat capacity. What does this mean?
+ It takes a lot of energy to change its temperature
- It heats up very quickly
- It boils at a low temperature
- It is a good conductor
= A large energy change gives a small temperature change.
? In the SHC practical, why is the block wrapped in insulation?
+ To reduce energy lost to the surroundings
- To make the block heavier
- To increase the current
- To keep the thermometer steady
= Less wasted energy means a more accurate value of c.
? 10 000 J heats 0.5 kg of a metal from 20 °C to 60 °C. What is $c$?
+ $500$ J/kg °C
- $250$ J/kg °C
- $20\,000$ J/kg °C
- $5000$ J/kg °C
= c = 10 000 ÷ (0.5 × 40).
# 3
A 1 kg aluminium block is heated by a 50 W heater for 10 minutes. Its temperature rises from 18 °C to 51 °C. Calculate the specific heat capacity of aluminium from these results.
* energy $= 50 \times 600 = 30\,000$ J (1)
* $c = \dfrac{30\,000}{1 \times 33}$ (1)
* $909$ J/kg °C (1)
# 2
The value from the experiment above is higher than the accepted value of 900 J/kg °C. Explain why.
* some energy is lost to the surroundings / not all the energy heats the block (1)
* so more energy is measured than actually raised the temperature, giving a higher value of c (1)
# 3
A 2.0 kg electric kettle contains 1.5 kg of water at 15 °C. Calculate the energy needed to bring the water to 100 °C. ($c$ of water $= 4200$ J/kg °C)
* $\Delta\theta = 85$ °C (1)
* $\Delta E = 1.5 \times 4200 \times 85$ (1)
* $535\,500$ J (1)
@ p-energy-resources
? Which energy resource is renewable?
+ Wind
- Coal
- Natural gas
- Uranium
= Wind will not run out.
? Which resource is most reliable at producing electricity on demand?
+ Gas-fired power station
- Solar panels
- Wind turbines
- Hydroelectric power in a drought
= Gas stations can be started quickly whenever needed.
? What is a major environmental problem caused by burning fossil fuels?
+ Carbon dioxide emissions contributing to climate change
- Radioactive waste
- Flooding of valleys
- Noise from turbine blades
= Burning fossil fuels releases CO₂, a greenhouse gas.
? Which resource produces radioactive waste?
+ Nuclear power
- Hydroelectric power
- Geothermal power
- Biofuel
= Spent nuclear fuel remains radioactive for a long time.
? Why are biofuels described as carbon neutral (in theory)?
+ The plants absorbed the carbon dioxide that is released when they are burned
- They release no carbon dioxide
- They are made from fossil fuels
- They are burned at low temperatures
= The CO₂ released balances the CO₂ taken in during photosynthesis.
# 4
Compare the use of wind turbines and a coal-fired power station to generate electricity. Give two advantages and two disadvantages of wind turbines.
* advantage: renewable / will not run out (1)
* advantage: no carbon dioxide or pollution while generating (1)
* disadvantage: unreliable, output depends on wind (1)
* disadvantage: visual / noise pollution, or many needed for the same output (1)
# 2
Explain why a country cannot rely only on solar power for its electricity.
* solar power does not work at night and is reduced on cloudy days (1)
* so supply cannot always match demand without storage or backup (1)
# 2
State two ways the use of energy resources in the UK has changed since 1970.
* less coal is used (1)
* more renewable resources such as wind and solar are used (1)
@ p-thermal-transfer
? How is energy transferred through a solid metal rod?
+ Conduction
- Convection
- Evaporation
- Refraction
= Vibrating particles and free electrons pass energy along.
? Why does warm air rise?
+ It is less dense than cooler air
- It is heavier than cooler air
- Its particles stop moving
- It contains more particles
= Particles spread out when heated, lowering density.
? Which surface is the best emitter of infrared radiation?
+ Matt black
- Shiny silver
- White gloss
- Polished metal
= Dark, matt surfaces are the best emitters and absorbers.
? How does energy from the Sun reach the Earth?
+ By infrared radiation (and other EM waves)
- By conduction
- By convection
- By sound waves
= Radiation does not need a medium, so it crosses the vacuum of space.
? Why are saucepan handles often made of plastic?
+ Plastic is a poor conductor
- Plastic is a good conductor
- Plastic reflects radiation
- Plastic is very dense
= An insulator slows the transfer of thermal energy to your hand.
# 3
Explain how a convection current forms in a pan of water heated from below.
* water at the bottom is heated, expands and becomes less dense (1)
* the warm water rises and cooler, denser water sinks to take its place (1)
* this circulation continues and transfers energy through the water (1)
# 2
A vacuum flask has a gap with no air between two walls. Explain how this reduces energy transfer.
* a vacuum has no particles (1)
* so energy cannot be transferred by conduction or convection across it (1)
# 3
Two identical cans, one matt black and one shiny silver, are filled with hot water at the same temperature. Predict which cools faster and explain why.
* the matt black can cools faster (1)
* matt black surfaces are better emitters of infrared radiation (1)
* so it transfers energy to the surroundings at a higher rate (1)
@ p-circuits
? What is the unit of potential difference?
+ Volt
- Ampere
- Ohm
- Coulomb
= p.d. is measured in volts with a voltmeter connected in parallel.
? A current of 2 A flows through a 6 Ω resistor. What is the p.d. across it?
+ $12$ V
- $3$ V
- $8$ V
- $0.33$ V
= $V = IR = 2 \times 6$.
? How much charge flows when a current of 3 A flows for 10 s?
+ $30$ C
- $3.3$ C
- $13$ C
- $0.3$ C
= $Q = It = 3 \times 10$.
? How should an ammeter be connected?
+ In series with the component
- In parallel with the component
- Across the battery only
- It does not matter
= The current must pass through the ammeter.
? A resistor has 12 V across it and a current of 0.5 A. What is its resistance?
+ $24$ Ω
- $6$ Ω
- $12.5$ Ω
- $0.04$ Ω
= $R = V \div I = 12 \div 0.5$.
? How much energy is transferred when 5 C passes through a p.d. of 9 V?
+ $45$ J
- $1.8$ J
- $14$ J
- $0.56$ J
= $E = QV = 5 \times 9$.
# 3
A 230 V kettle draws a current of 10 A for 3 minutes. Calculate the charge that flows and the energy transferred.
* $Q = 10 \times 180 = 1800$ C (1)
* $E = QV = 1800 \times 230$ (1)
* $414\,000$ J (1)
# 4
Describe how to investigate how the length of a wire affects its resistance.
* connect the wire in series with an ammeter and a power supply, with a voltmeter in parallel across the wire (1)
* measure V and I for several lengths using a ruler and crocodile clips (1)
* calculate $R = V/I$ for each length (1)
* keep the current low / switch off between readings so the wire doesn't heat up; plot R against length (1)
# 2
Explain why the resistance of a metal wire increases as it gets hotter.
* the metal ions vibrate more (1)
* so electrons collide with them more often, making it harder for current to flow (1)
@ p-series-parallel
? Two resistors of 4 Ω and 6 Ω are in series. What is the total resistance?
+ $10$ Ω
- $2.4$ Ω
- $24$ Ω
- $1.5$ Ω
= In series, resistances add.
? In a series circuit, the current is…
+ the same everywhere
- shared between the components
- largest near the battery
- zero across resistors
= There is only one path for the charge.
? In a parallel circuit, the p.d. across each branch is…
+ the same as the supply p.d.
- shared between the branches
- zero
- always larger than the supply
= Each branch is connected directly across the supply.
? Adding another resistor in parallel makes the total resistance…
+ decrease
- increase
- stay the same
- become infinite
= There are more paths for the current.
? A 12 V battery is connected to two equal resistors in series. What is the p.d. across each?
+ $6$ V
- $12$ V
- $24$ V
- $3$ V
= In series the p.d. is shared; equal resistors share it equally.
# 3
A 9 V battery is connected in series with a 2 Ω and a 7 Ω resistor. Calculate the current and the p.d. across the 7 Ω resistor.
* total resistance $= 9$ Ω (1)
* $I = 9 \div 9 = 1$ A (1)
* $V = 1 \times 7 = 7$ V (1)
# 3
Two lamps are connected in parallel to a 6 V supply. The currents in the branches are 0.3 A and 0.5 A. (a) What is the current from the supply? [1] (b) What is the p.d. across each lamp? [1] (c) Calculate the resistance of the lamp with 0.5 A. [1]
* (a) $0.8$ A (1)
* (b) $6$ V (1)
* (c) $6 \div 0.5 = 12$ Ω (1)
# 2
Explain why the lights in a house are wired in parallel rather than in series.
* each light gets the full mains p.d. (1)
* each can be switched on and off independently; if one fails the others stay on (1)
@ p-iv
? What does the I–V graph of an ohmic conductor (at constant temperature) look like?
+ A straight line through the origin
- A curve that levels off
- A line along the voltage axis
- A curve that only conducts in one direction
= Current is directly proportional to p.d., so resistance is constant.
? Why does the I–V graph of a filament lamp curve?
+ The filament heats up and its resistance increases
- Its resistance decreases as it heats up
- It only conducts in one direction
- The current is always constant
= Hotter metal has greater resistance.
? A diode…
+ allows current to flow in only one direction
- has the same resistance in both directions
- glows when it gets hot
- increases resistance as light increases
= It has a very high resistance in the reverse direction.
? What happens to the resistance of an LDR as light intensity increases?
+ It decreases
- It increases
- It stays the same
- It becomes infinite
= LDRs are used in automatic night lights.
? What happens to the resistance of a thermistor (NTC) as temperature increases?
+ It decreases
- It increases
- It stays the same
- It falls to zero instantly
= Thermistors are used in temperature sensors and thermostats.
# 4
Describe how to obtain an I–V characteristic for a filament lamp.
* connect the lamp in series with an ammeter and a variable resistor (or variable supply), with a voltmeter in parallel across the lamp (1)
* vary the resistance to change the p.d. and record I and V (1)
* reverse the connections to obtain negative values (1)
* plot I against V (1)
# 2
A thermistor is used in a circuit that switches on a heater. Explain why its resistance changes when the room gets colder.
* as temperature decreases, the resistance of the thermistor increases (1)
* so the p.d. across it increases, which can be used to switch on the heater (1)
# 2
An LDR is in series with a fixed resistor. It becomes darker. State and explain what happens to the p.d. across the LDR.
* the resistance of the LDR increases (1)
* so it takes a larger share of the supply p.d. (the p.d. across it increases) (1)
@ p-mains
? What is the frequency and p.d. of UK mains electricity?
+ 50 Hz and about 230 V
- 60 Hz and 110 V
- 50 Hz and 12 V
- 230 Hz and 50 V
= UK mains is a.c. at 50 Hz and about 230 V.
? What colour is the live wire in a UK plug?
+ Brown
- Blue
- Green and yellow
- Black
= Live is brown, neutral blue, earth green and yellow.
? What is the purpose of the earth wire?
+ To stop the casing becoming live if there is a fault
- To carry current to the appliance normally
- To complete the circuit in every appliance
- To reduce the current
= Current flows to earth and the fuse blows.
? Why is touching the live wire dangerous even if the appliance is off?
+ It is still at a high potential, so current could flow through you to earth
- It is at 0 V
- The neutral wire carries the current
- It is only dangerous when switched on
= There is a large p.d. between the live wire and you.
? What does a fuse do?
+ Melts if the current gets too large, breaking the circuit
- Increases the current
- Stores charge
- Connects the case to earth
= It protects the wiring and appliance from overheating.
# 3
Explain how the earth wire and fuse together protect a person if the live wire touches the metal casing of a kettle.
* a large current flows from the live wire through the casing to earth (1)
* this current is larger than the fuse rating, so the fuse melts (1)
* the circuit is broken, so the casing is not live and no current passes through a person (1)
# 2
Explain the difference between direct current and alternating current.
* d.c. flows in one direction only (1)
* a.c. continually changes direction (1)
# 2
Give the potential of the neutral wire and the earth wire, and the p.d. between the live wire and earth.
* neutral and earth are at (about) 0 V (1)
* live to earth is about 230 V (1)
@ p-elec-power
? A heater uses 2000 W for 2 hours. How much energy does it transfer in kWh?
+ $4$ kWh
- $1000$ kWh
- $4000$ kWh
- $0.25$ kWh
= 2 kW × 2 h = 4 kWh.
? What is the power of a device drawing 5 A at 230 V?
+ $1150$ W
- $46$ W
- $235$ W
- $0.02$ W
= $P = IV = 5 \times 230$.
? Why does the National Grid transmit electricity at very high p.d.?
+ To reduce the current and so reduce energy lost as heat in the cables
- To increase the current
- So the electricity travels faster
- Because homes need 400 kV
= Power loss $= I^2R$, so a smaller current wastes less energy.
? What does a step-down transformer do near homes?
+ Decreases the p.d. to a safe level
- Increases the p.d.
- Converts a.c. to d.c.
- Increases the power
= The p.d. is reduced to about 230 V for domestic use.
? A current of 3 A flows through a 4 Ω resistor. What is the power?
+ $36$ W
- $12$ W
- $48$ W
- $0.75$ W
= $P = I^2R = 9 \times 4$.
# 3
A 2.5 kW electric shower is used for 12 minutes a day. Electricity costs 30p per kWh. Calculate the cost of using it for a week.
* time per week $= 84$ minutes $= 1.4$ h (1)
* energy $= 2.5 \times 1.4 = 3.5$ kWh (1)
* cost $= 3.5 \times 30 = 105$p (£1.05) (1)
# 3
Explain why the National Grid uses step-up transformers at power stations.
* step-up transformers increase the p.d. (1)
* for the same power, this reduces the current (1)
* so less energy is wasted heating the cables, making transmission more efficient (1)
# 2
A lamp transfers 3600 J in 1 minute. Calculate its power.
* $P = 3600 \div 60$ (1)
* $60$ W (1)
@ p-static
? When a polythene rod is rubbed with a cloth, the rod becomes negative. Why?
+ Electrons are transferred from the cloth to the rod
- Protons are transferred from the rod to the cloth
- Electrons are created in the rod
- Positive charge is destroyed
= Only electrons can move; protons stay in the nuclei.
? Two negatively charged balloons are brought close together. What happens?
+ They repel
- They attract
- Nothing happens
- They become neutral
= Like charges repel.
? What is an electric field?
+ A region where a charged object experiences a force
- The path that current follows
- A store of magnetic energy
- A region with no charge
= Field lines point away from positive charges.
? Why can static charge be dangerous when refuelling aircraft?
+ A spark could ignite the fuel vapour
- It increases the fuel's mass
- It stops the fuel flowing
- It makes the aircraft magnetic
= Planes are earthed to prevent charge building up.
? Where is the electric field around a charged sphere strongest?
+ Closest to the sphere
- Furthest from the sphere
- It is the same everywhere
- Inside the sphere
= Field lines are closest together near the surface.
# 3
Explain why a charged balloon sticks to a neutral wall.
* the negative balloon repels electrons in the wall away from the surface (1)
* the surface of the wall becomes positively charged (induced charge) (1)
* opposite charges attract, so the balloon sticks (1)
# 2
Explain how a spark forms between a charged object and an earthed conductor.
* the p.d. between the object and earth becomes very high (1)
* electrons jump across the air gap, producing a spark (1)
# 2
Draw and describe the electric field pattern around an isolated positive point charge.
* radial field lines (1)
* pointing outwards, away from the charge (1)
@ p-density
? What is the density of a 240 g block with volume 30 cm³?
+ $8$ g/cm³
- $7200$ g/cm³
- $0.125$ g/cm³
- $210$ g/cm³
= ρ = m ÷ V.
? Why is a gas less dense than the same substance as a solid?
+ Its particles are much further apart
- Its particles are smaller
- It has fewer particles in total
- Its particles are lighter
= The same mass takes up a much larger volume.
? How can you find the volume of an irregular stone?
+ Measure the water it displaces in a eureka can or measuring cylinder
- Multiply its length, width and height
- Weigh it in air only
- Measure its temperature change
= The displaced volume equals the stone's volume.
? When ice melts, what happens to its mass?
+ It stays the same
- It increases
- It decreases
- It becomes zero
= A change of state is a physical change; mass is conserved.
? A liquid has a density of $1.2$ g/cm³. What is the mass of 50 cm³?
+ $60$ g
- $41.7$ g
- $51.2$ g
- $0.024$ g
= m = ρV = 1.2 × 50.
# 3
A metal cube has sides of 3.0 cm and a mass of 243 g. Calculate its density in kg/m³.
* volume $= 27$ cm³ (1)
* $\rho = 243 \div 27 = 9$ g/cm³ (1)
* $9000$ kg/m³ (1)
# 4
Describe how to find the density of an irregularly shaped stone.
* measure the mass using a balance (1)
* fill a eureka can with water and place a measuring cylinder under the spout (1)
* lower the stone in and measure the volume of water displaced (1)
* calculate density $= \dfrac{\text{mass}}{\text{volume}}$ (1)
# 2
Use the particle model to explain why solids are usually denser than liquids.
* particles in a solid are closely packed in a regular arrangement (1)
* so more mass fits into the same volume (1)
@ p-latent-heat
? What is specific latent heat?
+ Energy needed to change the state of 1 kg of a substance without a temperature change
- Energy needed to raise 1 kg by 1 °C
- The temperature at which a substance melts
- Energy stored in a fuel
= Use E = mL, where L is the specific latent heat in J/kg.
? During melting, the temperature of ice stays at 0 °C. Why?
+ Energy is used to break bonds between particles, not to increase kinetic energy
- No energy is being supplied
- The thermometer stops working
- The particles stop moving
= Internal energy increases but temperature stays constant.
? How much energy is needed to boil away 0.2 kg of water at 100 °C? ($L_v = 2.26 \times 10^6$ J/kg)
+ $452\,000$ J
- $11\,300\,000$ J
- $45\,200$ J
- $2\,260\,000$ J
= E = 0.2 × 2.26 × 10⁶.
? What is internal energy?
+ The total kinetic and potential energy of all the particles in a system
- Only the kinetic energy of the particles
- The temperature of a substance
- Energy in the nucleus
= Heating increases internal energy.
? On a heating curve, what does a flat section show?
+ A change of state
- The substance is cooling
- The heater is off
- The substance has evaporated completely
= Temperature is constant while the state changes.
# 3
Calculate the energy needed to melt 500 g of ice at 0 °C. ($L_f = 334\,000$ J/kg)
* mass $= 0.5$ kg (1)
* $E = 0.5 \times 334\,000$ (1)
* $167\,000$ J (1)
# 3
Explain, in terms of particles, why evaporation of sweat cools the body.
* the fastest-moving (most energetic) particles escape from the surface (1)
* the average kinetic energy of the remaining particles falls (1)
* so the temperature of the skin decreases (1)
# 3
A 2 kW kettle boils for 3 minutes after reaching 100 °C. Estimate the mass of water boiled away. ($L_v = 2.26 \times 10^6$ J/kg)
* $E = 2000 \times 180 = 360\,000$ J (1)
* $m = E \div L$ (1)
* $0.16$ kg (1)
@ p-gas-pressure
? What causes gas pressure on the walls of a container?
+ Particles colliding with the walls
- Particles sticking to the walls
- Particles vibrating in fixed positions
- The weight of the container
= Each collision exerts a force on the wall.
? A gas is heated in a sealed rigid container. What happens to the pressure?
+ It increases
- It decreases
- It stays the same
- It becomes zero
= Particles move faster and collide more often and harder.
? At constant temperature, the volume of a gas is halved. What happens to its pressure?
+ It doubles
- It halves
- It stays the same
- It quadruples
= pV = constant.
? A gas at 100 kPa occupies 3 m³. It is compressed to 1.5 m³ at constant temperature. What is the new pressure?
+ $200$ kPa
- $50$ kPa
- $150$ kPa
- $450$ kPa
= p₂ = p₁V₁/V₂ = 100 × 3 ÷ 1.5.
? Why does a bike pump get warm when used quickly?
+ Work is done on the gas, increasing its internal energy
- Friction cools the air
- The gas loses particles
- The pressure decreases
= Doing work on a gas raises its temperature.
# 3
A sample of gas has a volume of 250 cm³ at a pressure of 120 kPa. It is compressed at constant temperature to 150 cm³. Calculate the new pressure.
* $p_1V_1 = p_2V_2$ (1)
* $p_2 = \dfrac{120 \times 250}{150}$ (1)
* $200$ kPa (1)
# 3
Explain, using the particle model, why the pressure of a gas increases when its volume decreases at constant temperature.
* the particles have the same average speed (temperature constant) (1)
* there is less space, so particles hit the walls more often (1)
* a greater rate of collisions means a greater force per unit area (1)
# 2
Explain why a tyre's pressure increases after a long journey.
* the air inside heats up, so particles move faster (1)
* they collide with the tyre walls more often and with more force (1)
@ p-atom
? What is the approximate radius of an atom?
+ $1 \times 10^{-10}$ m
- $1 \times 10^{-15}$ m
- $1 \times 10^{-3}$ m
- $1 \times 10^{10}$ m
= The nucleus is about 10 000 times smaller, around 10⁻¹⁴ m.
? What did Rutherford's alpha scattering experiment show?
+ Most of the atom is empty space with a small, dense, positive nucleus
- Atoms are solid spheres
- Electrons orbit in fixed shells
- Atoms contain neutrons
= Most alpha particles passed straight through; a few were deflected strongly.
? Which model came immediately before the nuclear model?
+ The plum pudding model
- The Bohr model
- The quantum model
- Dalton's solid sphere model
= Thomson's plum pudding model had negative electrons in a ball of positive charge.
? What happens when an electron absorbs electromagnetic radiation?
+ It can move to a higher energy level, further from the nucleus
- It leaves the nucleus
- It turns into a proton
- It always becomes a positive ion
= If it gains enough energy it can leave the atom, forming an ion.
? An atom has 11 protons and 12 neutrons. What is its mass number?
+ $23$
- $11$
- $12$
- $1$
= Mass number = protons + neutrons.
? Isotopes of an element have…
+ the same number of protons but different numbers of neutrons
- different numbers of protons
- the same mass number
- different numbers of electrons only
= Same atomic number, different mass number.
# 3
Describe the differences between the plum pudding model and the nuclear model of the atom.
* plum pudding: a ball of positive charge with electrons embedded in it (1)
* nuclear: positive charge and most of the mass concentrated in a tiny nucleus (1)
* nuclear: most of the atom is empty space, with electrons around the nucleus (1)
# 3
Explain how the results of the alpha scattering experiment led to the nuclear model.
* most alpha particles passed straight through, so most of the atom is empty space (1)
* some were deflected, so the nucleus is positively charged (1)
* very few bounced back, so the nucleus is very small and contains most of the mass (1)
# 2
James Chadwick's work in 1932 changed the model of the atom. State what he discovered and why it was important.
* he discovered the neutron (1)
* this explained why the mass of the nucleus was larger than the mass of its protons (1)
@ p-radioactivity
? Which type of radiation is stopped by a sheet of paper?
+ Alpha
- Beta
- Gamma
- Neutron
= Alpha particles are highly ionising and have a short range.
? What is a beta particle?
+ A fast-moving electron emitted from the nucleus
- A helium nucleus
- An electromagnetic wave
- A proton
= A neutron turns into a proton and an electron.
? Which radiation is most penetrating?
+ Gamma
- Alpha
- Beta
- They are all the same
= Gamma rays are only reduced by thick lead or concrete.
? In alpha decay, what happens to the mass number and atomic number?
+ Mass number decreases by 4; atomic number decreases by 2
- Mass number decreases by 2; atomic number decreases by 4
- Mass number stays the same; atomic number increases by 1
- Both stay the same
= An alpha particle is ⁴₂He.
? What is the difference between contamination and irradiation?
+ Contamination means radioactive atoms are on or in an object; irradiation is exposure to radiation from outside
- They are the same thing
- Irradiation makes an object radioactive
- Contamination only involves gamma rays
= An irradiated object does not become radioactive.
# 2
Complete the nuclear equation for the beta decay of carbon-14: $^{14}_{6}\text{C} \rightarrow\ ^{?}_{?}\text{N} +\ ^{0}_{-1}e$
* mass number 14 (1)
* atomic number 7 (1)
# 3
Explain why alpha radiation is the most dangerous inside the body, but the least dangerous outside it.
* alpha is highly ionising (1)
* outside, it is stopped by the skin or a few cm of air (1)
* inside, it is absorbed by cells and causes a lot of damage (1)
# 2
A source emits radiation that passes through paper but is stopped by 3 mm of aluminium. Identify the radiation and give a reason.
* beta (1)
* alpha would be stopped by paper; gamma would pass through aluminium (1)
@ p-half-life
? What is the half-life of a radioactive isotope?
+ The time taken for the number of radioactive nuclei (or activity) to halve
- Half the time it takes to decay completely
- The time for the mass to fall to zero
- The time for one nucleus to decay
= Half-life is constant for a given isotope.
? A sample has activity 800 Bq and half-life 2 hours. What is its activity after 6 hours?
+ $100$ Bq
- $200$ Bq
- $400$ Bq
- $133$ Bq
= Three half-lives: 800 → 400 → 200 → 100.
? Why is radioactive decay described as random?
+ It is impossible to predict when a particular nucleus will decay
- All nuclei decay at the same time
- The half-life changes each time
- It depends on temperature
= Only the overall rate for large numbers is predictable.
? Which isotope is best for a medical tracer?
+ A gamma emitter with a half-life of a few hours
- An alpha emitter with a half-life of many years
- A beta emitter with a half-life of seconds
- An alpha emitter with a half-life of a few hours
= Gamma can be detected outside the body, and a short half-life limits the dose.
? What fraction of a sample remains after 4 half-lives?
+ $\dfrac{1}{16}$
- $\dfrac{1}{4}$
- $\dfrac{1}{8}$
- $\dfrac{1}{32}$
= (½)⁴ = 1/16.
# 3
A sample contains 6.4 mg of a radioactive isotope with a half-life of 5 days. Calculate the mass of the isotope left after 20 days.
* 20 days $= 4$ half-lives (1)
* $6.4 \times \left(\frac{1}{2}\right)^4$ (1)
* $0.4$ mg (1)
# 3
Explain why the isotope used to monitor the thickness of paper in a factory should be a beta emitter with a long half-life.
* alpha would be stopped by the paper; gamma would pass through regardless of thickness (1)
* beta is partly absorbed, so the count changes with thickness (1)
* a long half-life means the activity stays constant over the time it is used (1)
# 2
A detector measures a count rate of 480 counts per minute. The background count is 30 counts per minute. After 8 hours the measured count is 142.5 counts per minute. Find the half-life.
* corrected counts $450 \rightarrow 112.5$, i.e. a quarter (1)
* two half-lives in 8 hours, so the half-life is $4$ hours (1)
@ p-fission-fusion
? What is nuclear fission?
+ A large nucleus splitting into two smaller nuclei, releasing energy
- Two small nuclei joining together
- An electron leaving an atom
- A nucleus emitting an alpha particle
= Usually triggered by absorbing a neutron.
? What starts the fission of uranium-235 in a reactor?
+ Absorbing a neutron
- Heating it
- Losing an electron
- Fusing with hydrogen
= U-236 is unstable and splits.
? What is the job of the control rods in a nuclear reactor?
+ To absorb neutrons and control the rate of fission
- To slow neutrons down
- To transfer heat to the water
- To shield the outside from radiation
= Lowering the rods slows the chain reaction.
? Where does nuclear fusion happen naturally?
+ In stars
- In nuclear power stations
- In the Earth's core
- In lightning
= Hydrogen nuclei fuse to form helium in the Sun.
? Why is fusion difficult to achieve on Earth?
+ It needs extremely high temperatures and pressures to overcome repulsion between nuclei
- There is no fuel available
- It produces too much radioactive waste
- It only works with uranium
= Positive nuclei repel each other strongly.
# 3
Describe how a chain reaction occurs in a nuclear reactor.
* a uranium-235 nucleus absorbs a neutron and splits into two smaller nuclei (1)
* two or three neutrons are released, along with energy (1)
* these neutrons go on to cause further fission reactions (1)
# 2
State the role of the moderator in a nuclear reactor.
* slows down the neutrons (1)
* so they are more likely to be absorbed and cause fission (1)
# 2
Give one advantage and one disadvantage of fusion compared with fission as a source of energy.
* advantage: fuel (hydrogen isotopes) is plentiful / much less radioactive waste (1)
* disadvantage: very high temperatures needed, so not yet practical on a large scale (1)
@ p-forces
? Which is a vector quantity?
+ Velocity
- Speed
- Mass
- Energy
= A vector has magnitude and direction.
? Forces of 7 N to the right and 3 N to the left act on an object. What is the resultant force?
+ $4$ N to the right
- $10$ N to the right
- $4$ N to the left
- $21$ N
= Subtract opposite forces: 7 − 3.
? What is the weight of a 5 kg mass on Earth? ($g = 9.8$ N/kg)
+ $49$ N
- $5$ N
- $0.51$ N
- $14.8$ N
= W = mg = 5 × 9.8 = 49 N.
? Which is a contact force?
+ Friction
- Gravity
- Magnetic force
- Electrostatic force
= Contact forces need objects to touch.
? Two perpendicular forces of 3 N and 4 N act on an object. What is the magnitude of the resultant?
+ $5$ N
- $7$ N
- $1$ N
- $12$ N
= Use Pythagoras: √(9 + 16).
# 2
An astronaut has a mass of 80 kg. Calculate her weight on the Moon, where $g = 1.6$ N/kg, and explain why her mass is the same.
* $W = 80 \times 1.6 = 128$ N (1)
* mass is the amount of matter, which does not depend on gravity (1)
# 3
A boat is pulled by two ropes at right angles. One rope pulls with 600 N east and the other with 800 N north. Calculate the size of the resultant force and its bearing.
* $\sqrt{600^2 + 800^2} = 1000$ N (1)
* angle east of north $= \tan^{-1}(600/800) = 36.9^\circ$ (1)
* bearing $037^\circ$ (1)
# 2
Explain what is meant by a resultant force of zero, and what it means for a moving object.
* all forces are balanced (1)
* the object continues at a constant velocity (same speed and direction) (1)
@ p-motion
? A car accelerates from 10 m/s to 30 m/s in 5 s. What is its acceleration?
+ $4$ m/s²
- $8$ m/s²
- $6$ m/s²
- $20$ m/s²
= a = (30 − 10) ÷ 5.
? On a velocity–time graph, what does the gradient show?
+ Acceleration
- Distance
- Speed
- Displacement
= Gradient = change in velocity ÷ time.
? A cyclist travels 600 m in 2 minutes. What is the average speed?
+ $5$ m/s
- $300$ m/s
- $1200$ m/s
- $0.2$ m/s
= 600 m ÷ 120 s.
? Why does an object moving in a circle at constant speed have a changing velocity?
+ Its direction keeps changing
- Its speed keeps changing
- Velocity cannot be constant
- Its mass changes
= Velocity includes direction.
? A train starts from rest and accelerates at 0.5 m/s² for 40 s. What is its final speed?
+ $20$ m/s
- $80$ m/s
- $40.5$ m/s
- $10$ m/s
= v = u + at = 0 + 0.5 × 40.
# 3
A car travelling at 25 m/s brakes with a deceleration of 5 m/s². Use $v^2 - u^2 = 2as$ to calculate its braking distance.
* $0 - 25^2 = 2 \times (-5) \times s$ (1)
* $s = 625 \div 10$ (1)
* $62.5$ m (1)
# 4
A runner accelerates uniformly from rest to 8 m/s in 4 s, then runs at 8 m/s for 6 s. (a) Calculate the acceleration. [1] (b) Calculate the total distance travelled. [3]
* (a) $2$ m/s² (1)
* (b) distance in first part $= \frac12 \times 4 \times 8 = 16$ m (1)
* (b) second part $= 8 \times 6 = 48$ m (1)
* (b) total $= 64$ m (1)
# 2
Estimate the typical speed of a person walking and of a car on a motorway.
* walking: about 1.5 m/s (accept 1–2 m/s) (1)
* motorway: about 30 m/s (accept 25–35 m/s) (1)
@ p-newton
? Newton's first law says an object with zero resultant force…
+ stays at rest or moves at constant velocity
- always slows down
- accelerates
- moves in a circle
= Balanced forces mean no change in motion.
? What resultant force is needed to accelerate a 1200 kg car at 2 m/s²?
+ $2400$ N
- $600$ N
- $1202$ N
- $0.0017$ N
= F = ma = 1200 × 2 = 2400 N.
? A 4 kg object experiences a resultant force of 10 N. What is its acceleration?
+ $2.5$ m/s²
- $40$ m/s²
- $0.4$ m/s²
- $14$ m/s²
= a = F ÷ m.
? Newton's third law pairs of forces are…
+ equal in size, opposite in direction and act on different objects
- equal and act on the same object
- unequal and act in the same direction
- always gravitational
= For example, you push on the wall and the wall pushes on you.
? What is inertia?
+ The tendency of an object to resist changes in its motion
- The force of gravity
- Air resistance at high speed
- The energy of a moving object
= Inertial mass = force ÷ acceleration.
# 3
A rocket of mass 2000 kg has a thrust of 30 000 N upwards. Calculate its acceleration as it lifts off. ($g = 9.8$ N/kg)
* weight $= 2000 \times 9.8 = 19\,600$ N (1)
* resultant force $= 30\,000 - 19\,600 = 10\,400$ N (1)
* $a = 10\,400 \div 2000 = 5.2$ m/s² (1)
# 4
Describe an experiment to investigate how the acceleration of a trolley depends on the resultant force.
* trolley on a bench pulled by a string over a pulley with hanging masses (1)
* measure acceleration using light gates (or ticker tape / timing over a measured distance) (1)
* move masses from the trolley to the hanger so the total mass stays constant (1)
* plot acceleration against force; expect a straight line through the origin (1)
# 2
A book rests on a table. Identify the force that forms a Newton's third law pair with the weight of the book.
* the gravitational pull of the book on the Earth (1)
* equal in size and opposite in direction (1)
@ p-terminal-velocity
? When a skydiver reaches terminal velocity…
+ air resistance equals weight
- air resistance is zero
- weight is zero
- the acceleration is 9.8 m/s²
= Balanced forces mean constant velocity.
? Why does a skydiver slow down when the parachute opens?
+ Air resistance increases and becomes larger than weight
- Weight increases
- The skydiver's mass decreases
- Gravity stops acting
= A resultant upward force causes deceleration.
? At the moment a skydiver jumps, what is the acceleration (ignoring air resistance)?
+ About $9.8$ m/s²
- $0$ m/s²
- $1$ m/s²
- $98$ m/s²
= At first only weight acts, so a = g.
? What happens to air resistance as speed increases?
+ It increases
- It decreases
- It stays the same
- It becomes negative
= Faster objects collide with more air particles per second.
? On a velocity–time graph, terminal velocity looks like…
+ a horizontal line
- a straight line through the origin
- a steep line downwards
- a curve that keeps rising
= Velocity is constant.
# 4
Describe and explain the motion of a skydiver from leaving the plane until reaching terminal velocity.
* at first, the only force is weight, so she accelerates downwards at about 9.8 m/s² (1)
* as speed increases, air resistance increases (1)
* resultant force decreases, so acceleration decreases (1)
* when air resistance equals weight, resultant force is zero and she falls at terminal velocity (1)
# 3
Explain why a skydiver reaches a lower terminal velocity after opening her parachute.
* the parachute has a large surface area, so air resistance increases greatly (1)
* air resistance is larger than weight, so she decelerates (1)
* air resistance falls with speed until it equals weight again at a lower speed (1)
# 2
A ball bearing falls through a tube of oil. Describe how you could measure its terminal velocity.
* mark equal intervals on the tube and time the ball between marks (1)
* when the time between marks becomes constant, calculate speed $=$ distance $\div$ time (1)
@ p-momentum
? What is the momentum of a 50 kg skater moving at 4 m/s?
+ $200$ kg m/s
- $12.5$ kg m/s
- $54$ kg m/s
- $400$ kg m/s
= p = mv = 50 × 4 = 200 kg m/s.
? What is the principle of conservation of momentum?
+ In a closed system, total momentum before an event equals total momentum after
- Momentum is always zero
- Momentum is lost in collisions
- Kinetic energy is always conserved
= This applies to collisions and explosions.
? Why do airbags reduce injuries?
+ They increase the time taken to stop, reducing the force
- They reduce the change in momentum
- They increase the force on the person
- They make the car lighter
= F = Δp ÷ Δt, so a longer time gives a smaller force.
? A gun fires a bullet forwards. What happens to the gun?
+ It recoils backwards with equal and opposite momentum
- It stays still
- It moves forwards
- It gains more momentum than the bullet
= Total momentum is zero before and after.
? A 2 kg ball moving at 3 m/s hits a wall and stops in 0.1 s. What is the average force?
+ $60$ N
- $6$ N
- $0.6$ N
- $600$ N
= F = mΔv ÷ Δt = 2 × 3 ÷ 0.1.
# 3
A 1500 kg car moving at 12 m/s collides with a stationary 1000 kg car. They move off together. Calculate their speed after the collision.
* momentum before $= 1500 \times 12 = 18\,000$ kg m/s (1)
* $18\,000 = 2500 \times v$ (1)
* $v = 7.2$ m/s (1)
# 3
A footballer kicks a 0.45 kg ball from rest to 20 m/s. The foot is in contact for 0.015 s. Calculate the average force on the ball.
* change in momentum $= 0.45 \times 20 = 9$ kg m/s (1)
* $F = 9 \div 0.015$ (1)
* $600$ N (1)
# 2
Explain why crumple zones make cars safer, using ideas about momentum.
* crumple zones increase the time for the car to stop in a crash (1)
* the rate of change of momentum is smaller, so the force on passengers is smaller (1)
@ p-stopping
? Stopping distance =
+ thinking distance + braking distance
- thinking distance × braking distance
- braking distance − thinking distance
- speed × reaction time
= Both parts add together.
? Which factor increases thinking distance?
+ Tiredness
- Icy roads
- Worn tyres
- Worn brakes
= Tiredness increases reaction time.
? Which factor increases braking distance?
+ A wet road
- Drinking alcohol
- Using a mobile phone
- Tiredness
= Less friction between tyres and road.
? A typical reaction time is about…
+ 0.2–0.9 s
- 2–5 s
- 0.01 s
- 10 s
= Most people react in well under a second.
? If speed doubles, what happens to the braking distance (same braking force)?
+ It quadruples
- It doubles
- It halves
- It stays the same
= Braking distance ∝ v², because work done = ½mv².
# 3
A driver's reaction time is 0.6 s. She is travelling at 20 m/s. Calculate her thinking distance, and explain how it would change if she were distracted.
* thinking distance $= 20 \times 0.6$ (1)
* $12$ m (1)
* reaction time increases, so thinking distance increases (1)
# 3
A 1000 kg car travelling at 18 m/s brakes with a constant braking force of 6000 N. Calculate the braking distance.
* $E_k = \frac12 \times 1000 \times 18^2 = 162\,000$ J (1)
* $Fd = E_k$ so $d = 162\,000 \div 6000$ (1)
* $27$ m (1)
# 2
Explain why large decelerations are dangerous.
* large decelerations need large forces (1)
* which can cause serious injury to passengers / brakes may overheat or the car may skid (1)
@ p-springs
? A spring has $k = 40$ N/m. What force stretches it by 0.05 m?
+ $2$ N
- $800$ N
- $0.00125$ N
- $40.05$ N
= F = ke = 40 × 0.05.
? What is the limit of proportionality?
+ The point beyond which extension is no longer proportional to force
- The point where the spring breaks
- The original length of the spring
- The maximum mass the spring can hold
= Beyond it, the force–extension graph curves.
? What does an elastic deformation mean?
+ The object returns to its original shape when the force is removed
- The object stays permanently stretched
- The object breaks
- The object gets shorter
= Inelastic (plastic) deformation is permanent.
? What does the gradient of a force–extension graph give (in the linear region)?
+ The spring constant
- The energy stored
- The weight of the spring
- The extension
= k = F ÷ e.
? How many forces are needed to stretch, bend or compress an object?
+ More than one
- One
- None
- Exactly three
= For example, you pull both ends of a spring.
# 3
A spring has an original length of 12.0 cm. A 3.0 N weight stretches it to 15.0 cm. Calculate the spring constant in N/m.
* extension $= 3.0$ cm $= 0.030$ m (1)
* $k = 3.0 \div 0.030$ (1)
* $100$ N/m (1)
# 4
Describe how to investigate the relationship between force and extension for a spring.
* hang the spring from a clamp stand with a ruler alongside; record the original length (1)
* add masses one at a time and measure the new length each time (1)
* calculate extension $=$ new length $-$ original length; weight $= mg$ (1)
* plot force against extension; read the pointer at eye level to avoid parallax error (1)
# 2
Calculate the energy stored in a spring of spring constant 250 N/m when it is stretched by 4.0 cm.
* $E_e = \frac12 \times 250 \times 0.04^2$ (1)
* $0.2$ J (1)
@ p-moments
? What is the moment of a 20 N force acting 0.5 m from a pivot?
+ $10$ N m
- $40$ N m
- $20.5$ N m
- $0.025$ N m
= M = Fd = 20 × 0.5 = 10 N m.
? For an object in equilibrium, which statement is true?
+ Total clockwise moment = total anticlockwise moment
- There are no forces acting
- The clockwise moment is larger
- The object must be moving
= This is the principle of moments.
? Why is it easier to open a door by pushing far from the hinge?
+ A larger distance gives a larger moment for the same force
- The door is lighter there
- Friction is smaller there
- The force is larger there
= M = Fd, so a larger d gives a larger moment for the same force.
? A small gear drives a larger gear. What happens to the larger gear?
+ It turns more slowly but with a larger moment
- It turns faster with a smaller moment
- It turns faster with a larger moment
- It does not turn
= Gears can multiply the turning effect.
? A lever is a force multiplier because…
+ a small effort at a large distance gives a large force at a small distance
- it creates energy
- it reduces the weight of the load
- it removes the pivot
= Moments balance about the pivot.
# 3
A uniform 4 m plank is balanced on a pivot at its centre. A child of weight 300 N sits 1.6 m from the pivot. Where must a child of weight 400 N sit to balance the plank?
* $300 \times 1.6 = 480$ N m (1)
* $400 \times d = 480$ (1)
* $d = 1.2$ m on the other side of the pivot (1)
# 2
A spanner 0.25 m long is used to undo a nut that needs a moment of 30 N m. Calculate the minimum force needed.
* $F = 30 \div 0.25$ (1)
* $120$ N (1)
# 2
Explain how a longer spanner makes it easier to undo a tight nut.
* the force acts at a larger distance from the pivot (1)
* so a smaller force produces the same moment (1)
@ p-pressure
? What is the pressure when a force of 600 N acts on 2 m²?
+ $300$ Pa
- $1200$ Pa
- $602$ Pa
- $0.0033$ Pa
= p = F ÷ A.
? Why does pressure in a liquid increase with depth?
+ The weight of liquid above increases
- The liquid is hotter at the bottom
- The liquid becomes less dense
- Air pressure decreases
= p = hρg: more depth means more liquid pressing down from above.
? What is the pressure due to 5 m of water? ($\rho = 1000$ kg/m³, $g = 9.8$ N/kg)
+ $49\,000$ Pa
- $5000$ Pa
- $49$ Pa
- $490$ Pa
= p = 5 × 1000 × 9.8.
? What causes upthrust on a submerged object?
+ Greater pressure on its bottom surface than on its top surface
- The object's weight
- Air pressure only
- Surface tension
= The bottom is deeper, so it feels more pressure.
? An object floats when…
+ upthrust equals its weight
- upthrust is less than its weight
- it is denser than water
- it has no weight
= Floating objects are less dense than the fluid.
# 3
A diver is 12 m below the surface of seawater (density 1030 kg/m³). Calculate the pressure due to the water on the diver. ($g = 9.8$ N/kg)
* $p = h\rho g$ (1)
* $12 \times 1030 \times 9.8$ (1)
* $121\,000$ Pa (to 3 s.f.) (1)
# 3
Explain why atmospheric pressure decreases with height above the Earth's surface.
* the atmosphere becomes less dense with height (1)
* there is less air (weight of air) above the surface (1)
* so fewer collisions of air particles and less force per unit area (1)
# 2
Explain why a woman in stiletto heels can damage a wooden floor, but an elephant usually cannot.
* the stiletto has a very small area (1)
* so the pressure $F/A$ is very large even though the force is smaller (1)
@ p-waves
? In a transverse wave, the oscillations are…
+ perpendicular to the direction of energy transfer
- parallel to the direction of energy transfer
- in all directions
- only up
= Examples: light and water ripples.
? Which is a longitudinal wave?
+ Sound
- Light
- Radio waves
- Ripples on water
= Sound has compressions and rarefactions.
? A wave has frequency 50 Hz and wavelength 4 m. What is its speed?
+ $200$ m/s
- $12.5$ m/s
- $54$ m/s
- $0.08$ m/s
= v = fλ = 50 × 4 = 200 m/s.
? What is the period of a wave of frequency 25 Hz?
+ $0.04$ s
- $25$ s
- $2.5$ s
- $0.4$ s
= T = 1 ÷ f.
? What does a wave transfer?
+ Energy, not matter
- Matter, not energy
- Both matter and energy
- Neither
= The particles oscillate about fixed points.
? The amplitude of a wave is…
+ the maximum displacement from the rest position
- the distance between two crests
- the number of waves per second
- the speed of the wave
= Measured from the middle to a peak.
# 3
A water wave has a wavelength of 0.12 m. 15 waves pass a point in 5 s. Calculate the speed of the wave.
* $f = 15 \div 5 = 3$ Hz (1)
* $v = 3 \times 0.12$ (1)
* $0.36$ m/s (1)
# 4
Describe how to measure the speed of water waves in a ripple tank.
* use a lamp above the tank to project the waves onto a screen / paper below (1)
* measure across several waves (e.g. 10) and divide to find wavelength (1)
* count waves passing a point in a measured time (e.g. 10 s) to find frequency (1)
* calculate speed using $v = f\lambda$ (1)
# 2
Describe the difference between transverse and longitudinal waves, giving one example of each.
* transverse: oscillations perpendicular to energy transfer, e.g. light / water waves (1)
* longitudinal: oscillations parallel to energy transfer, e.g. sound (1)
@ p-em-spectrum
? Which EM wave has the longest wavelength?
+ Radio waves
- Gamma rays
- Visible light
- X-rays
= Order: radio, microwave, infrared, visible, UV, X-ray, gamma.
? What is the speed of all EM waves in a vacuum?
+ $3 \times 10^8$ m/s
- $340$ m/s
- $3 \times 10^{6}$ m/s
- It depends on the wave
= All EM waves travel at the speed of light in a vacuum.
? Which EM waves are used in thermal imaging cameras?
+ Infrared
- Ultraviolet
- Microwaves
- Gamma
= All objects emit infrared.
? Which EM radiation can cause skin cancer?
+ Ultraviolet
- Radio waves
- Infrared
- Visible light
= UV is ionising at high frequencies and damages DNA.
? Which EM wave is used for satellite communication?
+ Microwaves
- Gamma rays
- Visible light
- Ultraviolet
= Microwaves pass through the atmosphere.
? Which property increases from radio waves to gamma rays?
+ Frequency
- Wavelength
- Speed in a vacuum
- Amplitude
= Energy and frequency increase; wavelength decreases.
# 3
X-rays are used in hospitals. Explain why X-rays are useful for imaging bones and why radiographers stand behind a screen.
* X-rays pass through soft tissue but are absorbed by bone (1)
* X-rays are ionising and can damage cells / cause cancer (1)
* the radiographer takes many images, so must reduce their total exposure (1)
# 2
A radio station broadcasts at a frequency of 100 MHz. Calculate the wavelength of the waves. (speed $= 3.0 \times 10^8$ m/s)
* $\lambda = 3.0 \times 10^8 \div 1.0 \times 10^8$ (1)
* $3.0$ m (1)
# 2
Explain how radio waves can be produced and absorbed by electrical circuits.
* oscillating electrons in an aerial produce radio waves of the same frequency (1)
* radio waves absorbed by a receiving aerial create an alternating current with the same frequency (1)
@ p-light
? When light passes from air into glass, it…
+ slows down and bends towards the normal
- speeds up and bends away from the normal
- does not change direction
- always reflects
= Glass is optically denser.
? The angle of incidence is measured from…
+ the normal
- the surface
- the reflected ray
- the horizontal
= The normal is at 90° to the surface.
? The law of reflection says…
+ the angle of incidence equals the angle of reflection
- the angle of reflection is double the angle of incidence
- light always reflects at 90°
- reflected light changes colour
= Both are measured from the normal.
? Why does a red object look red in white light?
+ It reflects red light and absorbs other colours
- It absorbs red light
- It emits red light
- It reflects all colours
= We see the wavelengths that are reflected.
? A convex lens is also called…
+ a converging lens
- a diverging lens
- a plane lens
- a concave lens
= It brings parallel rays to a focus.
# 3
Light passes from air into glass at an angle of incidence of 40°. The refractive index of the glass is 1.5. Calculate the angle of refraction.
* $n = \dfrac{\sin i}{\sin r}$ so $\sin r = \dfrac{\sin 40^\circ}{1.5}$ (1)
* $\sin r = 0.4285\ldots$ (1)
* $r = 25.4^\circ$ (1)
# 4
Describe an experiment to investigate how light refracts in a glass block.
* draw around the block on paper and draw a normal (1)
* shine a ray from a ray box at the block at a measured angle of incidence (1)
* mark the ray leaving the block and join the points to show the ray inside (1)
* measure the angle of refraction with a protractor; repeat for several angles (1)
# 2
Explain why a white shirt looks green when lit by green light.
* the shirt reflects all colours (1)
* only green light falls on it, so only green is reflected (1)
@ p-sound
? What is the range of human hearing?
+ 20 Hz to 20 000 Hz
- 0 Hz to 100 Hz
- 20 kHz to 200 kHz
- 1 Hz to 1000 Hz
= Higher frequencies are ultrasound.
? Why can sound not travel through a vacuum?
+ There are no particles to vibrate
- It is too cold
- Light blocks it
- It travels too fast
= Sound is a mechanical wave.
? Ultrasound is used in…
+ pre-natal scanning
- thermal imaging
- cooking food
- killing bacteria
= Partial reflections at boundaries form an image.
? A louder sound has a greater…
+ amplitude
- frequency
- wavelength
- speed
= Pitch depends on frequency.
? A ship sends a pulse of sound down. The echo returns after 0.8 s. Sound in water travels at 1500 m/s. How deep is the sea?
+ $600$ m
- $1200$ m
- $1875$ m
- $300$ m
= Distance = 1500 × 0.4, because the sound travels down and back.
# 3
A student stands 170 m from a wall and claps. She hears the echo 1.0 s later. Calculate the speed of sound.
* total distance $= 2 \times 170 = 340$ m (1)
* $v = 340 \div 1.0$ (1)
* $340$ m/s (1)
# 3
Describe how seismic waves give evidence for the structure of the Earth.
* P-waves are longitudinal and travel through solids and liquids; S-waves are transverse and only travel through solids (1)
* S-waves are not detected on the opposite side of the Earth (shadow zone) (1)
* so the outer core must be liquid; P-waves refract at boundaries, showing layers of different density (1)
# 2
Explain why sound travels faster in solids than in gases.
* particles in a solid are closer together / strongly bonded (1)
* so vibrations are passed on more quickly (1)
@ p-magnets
? Which metal is magnetic?
+ Iron
- Copper
- Aluminium
- Gold
= Iron, steel, nickel and cobalt are magnetic.
? Magnetic field lines go from…
+ north to south
- south to north
- east to west
- the middle outwards
= Field lines show the direction a north pole would move.
? Two north poles placed together will…
+ repel
- attract
- have no effect
- become south poles
= Like poles repel.
? What is an induced magnet?
+ A material that becomes magnetic when placed in a magnetic field
- A magnet that produces its own field
- A magnet made of copper
- A magnet that never loses its magnetism
= It loses most of its magnetism when removed.
? How can you increase the strength of an electromagnet?
+ Increase the current or the number of turns, or add an iron core
- Use a copper core
- Reduce the current
- Use fewer turns
= All three increase the field.
# 2
Describe how to plot the magnetic field around a bar magnet using a compass.
* place the compass near the magnet and mark the direction the needle points (1)
* move the compass to the mark and repeat, then join the dots to form field lines (1)
# 3
Explain why an electromagnet is used in a scrapyard crane rather than a permanent magnet.
* an electromagnet can be switched on and off (1)
* so the crane can pick up and release iron / steel (1)
* its strength can be changed by changing the current (1)
# 2
Describe the magnetic field around a long straight wire carrying a current.
* concentric circles around the wire (1)
* field is stronger closer to the wire / direction given by the right-hand grip rule (1)
@ p-motor-effect
? What is the force on a 0.2 m wire carrying 3 A in a 0.5 T field (at right angles)?
+ $0.3$ N
- $1.2$ N
- $3.7$ N
- $30$ N
= F = BIl = 0.5 × 3 × 0.2 = 0.3 N.
? Fleming's left-hand rule: the first finger represents…
+ the magnetic field
- the current
- the force
- the voltage
= Thumb = motion, First finger = Field, seCond finger = Current.
? Which change reverses the direction of a motor's rotation?
+ Reversing the current
- Increasing the current
- Adding more turns
- Using a stronger magnet
= Reversing the current or the field reverses the force.
? What does the split-ring commutator in a DC motor do?
+ Reverses the current every half turn
- Increases the voltage
- Stops the coil from overheating
- Makes the magnet stronger
= This keeps the coil turning in one direction.
? When is there no force on a current-carrying wire in a magnetic field?
+ When the wire is parallel to the field
- When the wire is at right angles to the field
- When the current is large
- Never
= The force is greatest when perpendicular.
# 3
A wire of length 5.0 cm carries a current of 2.4 A at right angles to a magnetic field. The force on it is 0.018 N. Calculate the magnetic flux density.
* $B = \dfrac{F}{Il}$ (1)
* $\dfrac{0.018}{2.4 \times 0.050}$ (1)
* $0.15$ T (1)
# 4
Explain how a simple DC motor works.
* current flows through a coil in a magnetic field (1)
* forces act in opposite directions on the two sides of the coil, producing a turning effect (1)
* the split-ring commutator reverses the current every half turn (1)
* so the coil keeps rotating in the same direction (1)
# 2
Give two ways to make a motor turn faster.
* increase the current / voltage (1)
* use a stronger magnet / more turns on the coil (1)
@ p-induction
? A potential difference is induced in a wire when…
+ it moves through a magnetic field, cutting field lines
- it is stationary in a magnetic field
- it is heated
- it is parallel to a constant field and at rest
= Relative motion is needed.
? What does a transformer do?
+ Changes the size of an alternating potential difference
- Changes AC to DC
- Stores charge
- Increases power
= It only works with AC.
? A step-up transformer has…
+ more turns on the secondary coil than the primary
- fewer turns on the secondary coil
- equal numbers of turns
- no iron core
= Vp/Vs = Np/Ns.
? Why does the National Grid transmit at very high voltage?
+ To reduce the current and so reduce energy losses in the cables
- To make electricity travel faster
- To increase the current
- Because it is safer
= P = I²R, so a lower current wastes less energy.
? An alternator produces…
+ alternating current
- direct current
- static charge
- only light
= It uses slip rings.
# 3
A transformer has 400 turns on its primary coil and 20 turns on its secondary coil. The primary voltage is 230 V. Calculate the secondary voltage.
* $\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}$ (1)
* $V_s = 230 \times \dfrac{20}{400}$ (1)
* $11.5$ V (1)
# 3
A transformer is 100% efficient. The input is 230 V and 0.5 A. The output voltage is 12 V. Calculate the output current.
* $V_pI_p = V_sI_s$ (1)
* $230 \times 0.5 = 12 \times I_s$ (1)
* $I_s = 9.6$ A (to 2 s.f.) (1)
# 2
A magnet is pushed into a coil connected to an ammeter. State two ways to increase the induced current.
* move the magnet faster (1)
* use a stronger magnet / more turns on the coil (1)
@ p-solar-system
? What keeps planets in orbit around the Sun?
+ Gravity
- Magnetism
- Friction
- Air resistance
= Gravity provides the centripetal force.
? Which object orbits a planet?
+ A moon
- A star
- A dwarf planet
- A comet
= Natural satellites orbit planets.
? Our galaxy is called…
+ the Milky Way
- Andromeda
- the Solar System
- the Sun
= The Solar System is one small part of it.
? As an orbit gets smaller (stable orbit), the speed must…
+ increase
- decrease
- stay the same
- become zero
= Gravity is stronger closer in.
? An object in a circular orbit at constant speed is…
+ accelerating towards the centre
- not accelerating
- accelerating away from the centre
- slowing down
= Direction changes, so velocity changes.
# 3
Explain why a satellite in a circular orbit has a changing velocity but a constant speed.
* velocity is a vector and includes direction (1)
* the direction of motion is always changing (1)
* gravity acts towards the centre and is perpendicular to the motion, so speed does not change (1)
# 2
Give two differences between a planet and a moon.
* a planet orbits a star; a moon orbits a planet (1)
* planets are usually larger than their moons (1)
# 2
Describe how the Solar System was formed.
* a cloud of dust and gas (nebula) was pulled together by gravity (1)
* forming the Sun; remaining material formed the planets (1)
@ p-stars
? What is the first stage in the life cycle of a star?
+ Nebula
- Red giant
- Main sequence
- White dwarf
= A cloud of dust and gas collapses under gravity.
? During the main sequence stage, a star is stable because…
+ outward pressure from fusion balances inward gravity
- there is no gravity
- it has stopped fusing
- it is expanding rapidly
= The two forces are in equilibrium.
? What will the Sun eventually become?
+ A white dwarf
- A black hole
- A neutron star
- A supernova
= Only massive stars form neutron stars or black holes.
? Elements heavier than iron are formed…
+ in supernovae
- in main sequence stars
- in the Earth's core
- by plants
= The huge energy of the explosion fuses heavy nuclei.
? A red supergiant can become…
+ a supernova
- a white dwarf directly
- a nebula
- a planet
= Then a neutron star or black hole.
# 4
Describe the life cycle of a star much more massive than the Sun, after the main sequence.
* the star expands to become a red supergiant (1)
* it collapses and explodes as a supernova (1)
* leaving a neutron star (1)
* or, if massive enough, a black hole (1)
# 2
Explain how fusion in stars produces new elements.
* light nuclei (e.g. hydrogen) join to form heavier nuclei (e.g. helium) (1)
* in larger stars, heavier elements up to iron are formed by further fusion (1)
# 2
Explain why a main sequence star stays the same size for billions of years.
* gravity pulls inwards (1)
* balanced by outward pressure from fusion energy (1)
@ p-redshift
? What does red-shift mean?
+ The observed wavelength of light from a galaxy is longer than expected
- The galaxy is turning red
- The wavelength is shorter than expected
- The galaxy is getting hotter
= Light is shifted towards the red end of the spectrum.
? More distant galaxies have…
+ larger red-shifts, so they are moving away faster
- smaller red-shifts
- blue-shifts
- no red-shift
= This supports an expanding universe.
? Red-shift provides evidence for…
+ the Big Bang theory
- the steady state of the universe being unchanging
- the Earth being flat
- the plum pudding model
= The universe started from a very small, hot, dense region.
? What is cosmic microwave background radiation?
+ Low-energy radiation left over from the early universe
- Radiation from mobile phones
- Microwaves from the Sun
- Gamma rays from black holes
= Further evidence for the Big Bang.
? Observations of supernovae since 1998 suggest the expansion of the universe is…
+ speeding up
- slowing down
- stopped
- reversing
= Dark energy has been suggested as a cause.
# 3
Explain how red-shift provides evidence for the Big Bang theory.
* light from distant galaxies is red-shifted, so they are moving away from us (1)
* more distant galaxies have a greater red-shift, so they are moving away faster (1)
* this suggests the universe is expanding from a single point / started in a small, dense region (1)
# 2
State two things that scientists still do not understand about the universe.
* dark matter (1)
* dark energy (1)
# 2
Light from a galaxy has a wavelength of 662 nm. The same line measured in a lab is 656 nm. Explain what this tells you about the galaxy.
* the wavelength is longer, so the light is red-shifted (1)
* the galaxy is moving away from us (1)
`);
