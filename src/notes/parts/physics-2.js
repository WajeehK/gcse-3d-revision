const r = String.raw;
export default {
'p-forces': r`
A **force** is a push or a pull caused by an interaction between objects. Forces are **vectors**: they have a size and a direction, and that direction matters when you add them.

@fig forces | Left: a free body diagram. Right: two perpendicular forces combined tip-to-tail.

## Scalars and vectors
:: Scalar :: Has magnitude (size) only, e.g. distance, speed, mass, energy, time, temperature.
:: Vector :: Has magnitude and direction, e.g. displacement, velocity, acceleration, force, momentum.
Vectors are drawn as arrows: the length shows the size and the arrow shows the direction.

## Contact and non-contact forces
- **Contact forces** need the objects to touch: friction, air resistance, tension, normal contact force.
- **Non-contact forces** act at a distance: gravitational, magnetic and electrostatic forces.

## Weight
$$ W = mg $$
Weight is the force of gravity on an object, in newtons. Mass (kg) is the amount of matter and does not change from place to place; weight depends on the gravitational field strength $g$ (9.8 N/kg on Earth, about 1.6 N/kg on the Moon). Weight acts from the object's **centre of mass**.

## Resultant forces
The **resultant force** is the single force that has the same effect as all the forces acting together.
- Forces in the **same direction** add; forces in **opposite directions** subtract.
- If the resultant is zero, the forces are **balanced**: the object stays still or keeps moving at a steady velocity.
[H] For forces at an angle, draw them **tip-to-tail** to scale; the resultant goes from the start of the first arrow to the end of the last. A single force can also be **resolved** into two perpendicular components.

!ex [H] A boat is pulled with 4 N east and 3 N north. Find the resultant.
A: Using Pythagoras, $\sqrt{4^2 + 3^2} = 5$ N, at $\tan^{-1}(3/4) = 37°$ north of east.
!end

!tip In scale drawings, always state your scale (e.g. 1 cm = 1 N) and measure angles with a protractor.
!! Giving weight in kilograms. Weight is a force, measured in newtons.
`,

'p-motion': r`
To describe motion you need speed, velocity and acceleration, and to read them off **distance–time** and **velocity–time** graphs.

@fig motion | Gradients and areas carry the physics: gradient of d–t = speed; gradient of v–t = acceleration; area under v–t = distance.

## Speed and velocity
$$ s = vt $$
:: Speed :: How fast something moves (scalar), in m/s.
:: Velocity :: Speed in a given direction (vector). An object moving in a circle at constant speed has a changing velocity.
Typical speeds: walking ≈ 1.5 m/s, running ≈ 3 m/s, cycling ≈ 6 m/s, sound in air ≈ 330 m/s.

## Acceleration
$$ a = \frac{\Delta v}{t} $$
Acceleration is the rate of change of velocity, in m/s². A negative acceleration is a deceleration.
$$ v^2 - u^2 = 2as $$
$u$ is the initial velocity, $v$ the final velocity and $s$ the distance. Use this when there is no time given. An object falling freely near the Earth accelerates at about 9.8 m/s².

## Motion graphs
- **Distance–time:** gradient = speed. A horizontal line means stationary; a curve means changing speed. [H] Draw a tangent to find the speed at an instant.
- **Velocity–time:** gradient = acceleration. A horizontal line means constant velocity. The **area under the graph = distance travelled**. [H] Count squares for curved graphs.

!ex A car accelerates uniformly from 4 m/s to 20 m/s in 8 s.
Q: Find the acceleration and the distance travelled.
$a = (20 - 4) \div 8 = 2$ m/s².
A: Using $v^2 - u^2 = 2as$: $400 - 16 = 2 \times 2 \times s$, so $s = 384 \div 4 = 96$ m. (Check: area under v–t = average speed × time = 12 × 8 = 96 m.)
!end

!tip When reading gradients, pick two points far apart on the line and include units in your answer.
!! Reading a horizontal line on a velocity–time graph as "stationary". It means constant velocity.
!! Forgetting to square u and v in v² − u² = 2as.
`,

'p-newton': r`
Newton's three laws explain how forces change motion. Almost every forces question is one of these laws in disguise.

@fig newton | The resultant force on the car is 3000 − 1000 = 2000 N, so it accelerates.

## Newton's first law
If the resultant force on an object is **zero**, a stationary object stays stationary and a moving object continues at the **same speed in the same direction**. A change in velocity needs a resultant force.
:: Inertia :: The tendency of objects to keep doing what they are doing (stay at rest or in uniform motion). [H] Inertial mass is a measure of how hard it is to change an object's velocity: m = F ÷ a.

## Newton's second law
$$ F = ma $$
The acceleration is **directly proportional** to the resultant force and **inversely proportional** to the mass. Force in N, mass in kg, acceleration in m/s².

## Newton's third law
When two objects interact, they exert **equal and opposite** forces on each other. The two forces are the **same type** and act on **different objects**. Example: you push the wall with 50 N; the wall pushes you back with 50 N.

## Required practical: force and acceleration
Pull a trolley along a bench with a string over a pulley attached to hanging masses. Use light gates (or a stopwatch and marked distances) to measure acceleration. Keep the total mass constant by moving masses from the trolley to the hanger, so only the force changes.

!ex A 1200 kg car has a driving force of 3000 N and resistive forces of 600 N. Find its acceleration.
Resultant force = 3000 − 600 = 2400 N.
A: $a = F/m = 2400/1200 = 2.0$ m/s².
!end

!tip Always find the **resultant** force before using F = ma.
!! Saying the weight of a book and the normal force on it are a Newton's third law pair. They act on the same object, so they are not.
`,

'p-terminal-velocity': r`
Falling objects speed up until air resistance balances their weight. The **terminal velocity** story is a favourite six-mark question.

@fig terminal | A skydiver's velocity: accelerating (A), terminal velocity (B), parachute opens (C), new lower terminal velocity (D).

## The skydiver step by step
1. **Jump:** speed is zero, so there is no air resistance. The only force is weight; the resultant force is downwards and acceleration is 9.8 m/s².
2. **Speeding up:** air resistance increases with speed, so the resultant force gets smaller and the acceleration decreases (the graph gets less steep).
3. **Terminal velocity:** air resistance = weight. The resultant force is zero, so the speed is constant (first law).
4. **Parachute opens:** the surface area increases, so air resistance becomes much larger than weight. The resultant force is **upwards**, so the skydiver **decelerates**.
5. As speed drops, air resistance falls until it equals the weight again: a **new, lower terminal velocity**, safe for landing.

## Falling in a fluid
The same idea applies to a ball bearing falling through oil, with **drag** instead of air resistance.
:: Terminal velocity :: The maximum, constant velocity reached when the resistive forces equal the driving force (for a falling object, the weight).

!tip Each stage needs three things: compare the forces, give the resultant force (and its direction), and state what happens to the velocity.
!! Saying the skydiver moves upwards when the parachute opens. They slow down but still fall.
!! Saying that at terminal velocity there are no forces acting.
`,

'p-momentum': r`
**Momentum** is "mass in motion". In a collision or explosion, the total momentum is the same before and after. This lets you predict what happens in crashes.

@fig momentum | Before: 2 kg × 3 m/s = 6 kg m/s. After: 6 kg m/s shared by 3 kg, so v = 2 m/s.

## Momentum
$$ p = mv $$
Momentum is a **vector**, measured in kg m/s. Direction matters: if one direction is positive, the opposite is negative.

## Conservation of momentum
In a **closed system** (no external forces), the total momentum before an event equals the total momentum after.

!ex A 2 kg trolley moving at 3 m/s hits a stationary 1 kg trolley and they stick together. Find their speed afterwards.
Momentum before = $2 \times 3 + 1 \times 0 = 6$ kg m/s.
A: After: $(2 + 1) \times v = 6$, so $v = 2$ m/s in the original direction.
!end

!ex A 50 kg skater pushes off a 70 kg skater; both start at rest. The 50 kg skater moves away at 2.8 m/s. Find the other's velocity.
Total momentum before = 0, so after: $50 \times 2.8 + 70 \times v = 0$.
A: $v = -140 \div 70 = -2.0$ m/s: 2.0 m/s in the opposite direction.
!end

## Force and change in momentum
[H] $$ F = \frac{m\Delta v}{\Delta t} $$
[H] Force equals the **rate of change of momentum**. If you increase the time over which momentum changes, the force is smaller. This is how **seat belts, air bags, crumple zones, cycle helmets and gym mats** reduce injury: they increase the collision time, reducing the force.

!tip Write "momentum before = momentum after" as your first line, and use a minus sign for anything moving the other way.
!! Forgetting that momentum is a vector, so objects moving in opposite directions need opposite signs.
`,

'p-stopping': r`
A car's **stopping distance** is how far it travels from the moment the driver sees a hazard to when it stops. It has two parts, and each is affected by different things.

@fig stopping | Thinking distance grows in proportion to speed; braking distance grows much faster.

## Stopping distance
$$ \text{stopping distance} = \text{thinking distance} + \text{braking distance} $$
:: Thinking distance :: Distance travelled during the driver's **reaction time**.
:: Braking distance :: Distance travelled while the brakes are applied.

## What affects each part
- **Thinking distance** increases with speed, tiredness, alcohol, drugs and distractions (e.g. phones). These increase the reaction time.
- **Braking distance** increases with speed, wet or icy roads, worn tyres, worn brakes and a heavier vehicle (more mass).

## Reaction time
Typical reaction times are **0.2–0.9 s**. A simple test: one person drops a ruler and the other catches it; the distance it fell gives the reaction time from $s = \frac{1}{2}gt^2$.

## Braking and energy
When the brakes are applied, friction between the brake pads and the wheel does work, transferring the car's kinetic energy to the **thermal** store of the brakes.
$$ Fd = \tfrac{1}{2}mv^2 $$
Doubling the speed **quadruples** the kinetic energy, so (with the same braking force) the braking distance is four times larger. [H] Large decelerations can cause brakes to overheat and the car to skid.

!ex A car travels at 20 m/s and the driver's reaction time is 0.7 s. Find the thinking distance.
A: $s = vt = 20 \times 0.7 = 14$ m.
!end

!tip Keep the factors in the right box: alcohol affects thinking distance, not braking distance; icy roads affect braking distance, not thinking distance.
`,

'p-springs': r`
Forces can stretch, squash and bend objects. For a spring, the extension is proportional to the force, up to a point. That point is the core of this topic.

@fig hooke | The line is straight until the limit of proportionality; after that the spring stretches more for each extra newton.

## Elastic and inelastic deformation
:: Elastic deformation :: The object returns to its original shape when the force is removed.
:: Inelastic (plastic) deformation :: The object stays permanently stretched or bent.
To stretch, compress or bend an object you need **more than one force**.

## Hooke's law
$$ F = ke $$
:: Spring constant (k) :: The force needed per metre of extension, in N/m. A stiffer spring has a larger k.
:: Extension (e) :: The increase in length (new length − original length), in m.
Hooke's law only applies up to the **limit of proportionality**. On a force–extension graph, the gradient of the straight part equals $k$.

## Energy stored
$$ E_e = \tfrac{1}{2}ke^2 $$
The work done stretching a spring is stored as elastic potential energy (if it is not stretched past its limit). It is also the **area under** the force–extension graph.

## Required practical: spring extension
Hang a spring from a clamp next to a vertical ruler. Measure its original length, then add masses in 100 g steps (1 N each) and measure the new length each time. Read the ruler at eye level, and use a pointer on the bottom of the spring to reduce error.

!ex A spring with k = 40 N/m is stretched by 15 cm. Find the force and the energy stored.
$e = 0.15$ m, so $F = ke = 40 \times 0.15 = 6.0$ N.
A: $E_e = \tfrac{1}{2} \times 40 \times 0.15^2 = 0.45$ J.
!end

!tip Plot **extension**, not length, on the graph.
!! Using the new length instead of the extension.
`,

'p-moments': r`
A force can make an object **turn** about a pivot. The turning effect is called a **moment**, and balanced objects obey a simple rule.

@fig moments | 300 N × 2 m anticlockwise = 200 N × 3 m clockwise, so the beam balances.

## Moments
$$ M = Fd $$
:: Moment :: The turning effect of a force, in newton metres (N m).
:: d :: The **perpendicular** distance from the pivot to the line of action of the force (m).
A spanner with a longer handle gives a bigger moment for the same force, which is why it is easier to undo a tight nut.

## The principle of moments
If an object is **balanced**, the total clockwise moment about a pivot equals the total anticlockwise moment.

!ex A child of weight 300 N sits 2.0 m from the pivot of a see-saw. Where must a 400 N adult sit to balance it?
Anticlockwise moment = $300 \times 2.0 = 600$ N m.
A: $400 \times d = 600$, so $d = 1.5$ m on the other side.
!end

## Levers and gears
- **Levers** make use of moments: a small force a long way from the pivot can produce a large force near it (crowbars, wheelbarrows, scissors).
- **Gears** transmit rotation. When a small gear drives a larger one, the larger gear turns more **slowly** but with a **larger moment**. A large gear driving a small one makes it turn faster with a smaller moment.

!tip Convert distances to metres if the question uses N m.
!! Using the distance along the object rather than the perpendicular distance to the line of the force.
`,

'p-pressure': r`
**Pressure** is how concentrated a force is. In liquids, pressure increases with depth, which explains dam design, deep-sea pressures and why things float.

@fig fluid-pressure | Water spurts furthest from the lowest hole because the pressure there is greatest.

## Pressure
$$ p = \frac{F}{A} $$
:: Pressure (p) :: Force per unit area, in pascals (Pa). 1 Pa = 1 N/m².
A sharp knife has a tiny area, so even a small force produces a large pressure. Snowshoes spread weight over a large area, reducing the pressure.

## Pressure in liquids
In a fluid, pressure acts in **all directions** and at right angles to any surface.
[H] $$ p = h\rho g $$
[H] $h$ is the depth (m), $\rho$ the density of the liquid (kg/m³) and $g$ the gravitational field strength. Pressure increases with **depth** and with **density**.

## Upthrust and floating
[H] An object submerged in a fluid feels a greater pressure on its bottom (deeper) than its top, giving a resultant upward force called **upthrust**. Upthrust equals the weight of fluid displaced. An object **floats** if its weight equals the upthrust before it is fully submerged, which happens if it is less dense than the fluid.

## Atmospheric pressure
The atmosphere gets less dense with height, so atmospheric pressure **decreases** as altitude increases.

!ex [H] Find the pressure due to water at a depth of 12 m. (ρ = 1000 kg/m³, g = 9.8 N/kg)
A: $p = h\rho g = 12 \times 1000 \times 9.8 = 117\,600$ Pa ≈ 118 kPa (plus atmospheric pressure of about 100 kPa).
!end

!tip Area is often given in cm². Convert to m² by dividing by 10 000 (not 100).
!! Saying pressure in a liquid only acts downwards.
`,

'p-waves': r`
Waves **transfer energy** from one place to another without transferring matter. You need to describe both types and use the wave equation fluently.

@fig waves | Transverse waves vibrate at right angles to the direction of travel; longitudinal waves vibrate along it.

## Transverse and longitudinal
- **Transverse:** oscillations are **perpendicular** to the direction of energy transfer. Examples: ripples on water, all electromagnetic waves, waves on a string.
- **Longitudinal:** oscillations are **parallel** to the direction of energy transfer, forming **compressions** and **rarefactions**. Example: sound waves.
In water ripples and sound, the wave moves forward but the water or air particles only vibrate about a fixed point.

## Describing waves
:: Amplitude :: The maximum displacement of a point from its rest position (m).
:: Wavelength (λ) :: The distance from one point on a wave to the same point on the next wave, e.g. crest to crest (m).
:: Frequency (f) :: The number of waves passing a point each second, in hertz (Hz).
:: Period (T) :: The time for one complete wave, in seconds.
$$ v = f\lambda \qquad T = \frac{1}{f} $$

!ex A wave has a frequency of 250 Hz and a wavelength of 1.32 m. Find its speed and period.
$v = f\lambda = 250 \times 1.32 = 330$ m/s.
A: $T = 1/f = 1/250 = 0.004$ s.
!end

## Required practical: measuring wave speed
- **Ripple tank:** use a strobe to "freeze" the waves; measure across 10 waves on a ruler and divide by 10 for λ. Count waves passing a point in 10 s for f. Then $v = f\lambda$.
- **Waves on a string:** use a vibration generator and adjust it until a clear standing wave appears; measure λ with a metre rule and read f from the signal generator.

!tip Measuring across several wavelengths and dividing reduces the uncertainty.
!! Measuring amplitude from trough to crest. It is from the rest position to the crest.
`,

'p-em-spectrum': r`
Electromagnetic (EM) waves are **transverse** waves that all travel at the same speed in a vacuum, 3 × 10⁸ m/s. They form a continuous spectrum, and their uses and dangers depend on where they sit in it.

@fig em | From radio to gamma: wavelength decreases while frequency and energy increase.

## The spectrum
In order of **increasing frequency** (decreasing wavelength): **radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays**. Our eyes only detect visible light, from red (longest wavelength) to violet (shortest).
EM waves transfer energy from a source to an absorber. They can be produced or absorbed by changes in atoms and nuclei: for example, gamma rays come from changes in the nucleus.

## Uses
- **Radio waves:** television and radio broadcasting. [H] They can be produced by oscillations in electrical circuits, and induce an alternating current in a receiving aerial.
- **Microwaves:** satellite communications, cooking food.
- **Infrared:** electrical heaters, cooking, infrared cameras.
- **Visible light:** fibre optic communications, photography.
- **Ultraviolet:** energy-efficient lamps, sun tanning, detecting forged banknotes.
- **X-rays and gamma rays:** medical imaging and treatments (X-ray photos, radiotherapy), sterilising.

## Dangers
- **Ultraviolet** can cause skin to age prematurely and increases the risk of skin cancer.
- **X-rays and gamma rays** are **ionising**: they can cause mutation of genes and cancer.
Radiation dose (in sieverts) measures the risk of harm from exposure.

!tip Learn the order with a mnemonic, e.g. "Rich Men In Vegas Use eXpensive Gadgets".
!! Saying different EM waves travel at different speeds in a vacuum. They all travel at 3 × 10⁸ m/s.
`,

'p-light': r`
When light hits a boundary it can be **reflected**, **refracted** or absorbed. Lenses use refraction to focus light, and ray diagrams show where images form.

@fig refraction | Light slows down entering glass and bends towards the normal. A convex lens brings parallel rays to the principal focus F.

## Reflection
:: Normal :: An imaginary line at 90° to a surface where the ray hits it. Angles are measured from the normal.
The **law of reflection**: angle of incidence = angle of reflection. Smooth surfaces give **specular** reflection (a clear image); rough surfaces give **diffuse** reflection (scattered light).

## Refraction
Refraction is the change in direction of a wave when it crosses a boundary between materials at an angle, because its **speed changes**.
- Into a denser material (air → glass): it slows down and bends **towards** the normal.
- Into a less dense material (glass → air): it speeds up and bends **away from** the normal.
- Along the normal (at 0°): it changes speed but does not change direction.
The frequency stays the same; the wavelength changes.

## Lenses
- A **convex (converging)** lens brings parallel rays together at the **principal focus**. It can produce real or virtual images (e.g. a magnifying glass).
- A **concave (diverging)** lens spreads rays out; they appear to come from a principal focus. It always gives a virtual image.
:: Focal length :: The distance from the centre of the lens to the principal focus.
$$ \text{magnification} = \frac{\text{image height}}{\text{object height}} $$

## Colour
White light is a mixture of all colours. An object looks red because it **reflects** red light and absorbs the other colours. A red filter only **transmits** red light.

!tip In ray diagrams, use a ruler, draw arrows on rays and draw the normal as a dashed line.
!! Measuring angles from the surface instead of from the normal.
`,

'p-sound': r`
Sound is a **longitudinal** wave caused by vibrating objects. Frequency and amplitude decide what we hear; ultrasound is sound too high for us to hear at all.

@fig scope | Bigger amplitude = louder. Higher frequency (waves closer together) = higher pitch.

## Sound waves
Sound needs a **medium** (solid, liquid or gas) and cannot travel through a vacuum. It travels fastest in solids and slowest in gases (about 330 m/s in air). Humans can hear frequencies from about **20 Hz to 20 000 Hz**.
- **Pitch** depends on the **frequency**.
- **Loudness** depends on the **amplitude**.

## Echoes
An echo is a reflected sound wave. To find the distance to a wall, remember the sound travels there **and back**:
$$ \text{distance} = \frac{v \times t}{2} $$

!ex A ship sends a pulse to the seabed; the echo returns after 0.40 s. Sound travels at 1500 m/s in sea water. How deep is the sea?
Total distance = $1500 \times 0.40 = 600$ m.
A: Depth = 600 ÷ 2 = 300 m.
!end

## Ultrasound
:: Ultrasound :: Sound with a frequency above 20 000 Hz.
When ultrasound reaches a boundary between two different media, some is **reflected**. The time taken for the reflections shows how far away each boundary is. Uses: **prenatal scans** (safe, non-ionising), medical imaging and **industrial imaging** to find flaws in materials, and sonar.
[H] Seismic waves: **P-waves** are longitudinal and travel through solids and liquids; **S-waves** are transverse and only travel through solids. S-waves not reaching the far side of the Earth showed the outer core is liquid.

!tip In echo questions, divide by 2. It is the most common lost mark.
!! Saying sound can travel through space.
`,

'p-magnets': r`
Magnets exert forces on each other and on magnetic materials. The region where these forces act is a **magnetic field**, and currents create fields too.

@fig magnet | Field lines leave the north pole and enter the south pole; they are closest together (strongest field) at the poles.

## Magnets and poles
- Like poles **repel**; unlike poles **attract**. These are non-contact forces.
- **Permanent magnets** produce their own magnetic field.
- **Induced magnets** become magnetic only when placed in a magnetic field, and always **attract**. They lose most or all of their magnetism when removed.
- Magnetic materials: **iron, steel, cobalt and nickel**.

## Magnetic fields
The field is strongest at the poles. Field lines point from **north to south**, and show the direction of force on a north pole. A **compass** contains a small bar magnet that lines up with the field; it points north because the Earth has a magnetic core.

## Electromagnetism
A current in a wire creates a magnetic field around it in **concentric circles**. The direction is given by the **right-hand grip rule** (thumb = current, fingers = field). The field is stronger with a larger current and closer to the wire.
Winding the wire into a **solenoid** concentrates the field: inside it is strong and uniform, and outside it looks like a bar magnet's. Adding an **iron core** makes an **electromagnet**, which can be switched on and off. Uses: scrapyard cranes, door locks, relays and loudspeakers.

!tip When drawing field lines, make them continuous, never crossing, with arrows from N to S.
!! Saying all metals are magnetic. Only iron, steel, nickel and cobalt (and their alloys) are.
`,

'p-motor-effect': r`
A wire carrying a current in a magnetic field feels a **force**. This **motor effect** is what makes electric motors and loudspeakers work.

@fig motor | Fleming's left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion.

## The motor effect
When a current-carrying wire is placed in a magnetic field, the field of the wire and the field of the magnet interact, producing a force. The force is biggest when the wire is at **90°** to the field, and zero when it is parallel.
**Fleming's left-hand rule** gives the direction: hold your thumb, first finger and second finger at right angles to each other.
[H] $$ F = BIl $$
[H] $F$ is the force (N), $B$ the magnetic flux density (tesla, T), $I$ the current (A) and $l$ the length of wire in the field (m).

!ex [H] A 0.25 m wire carries 4.0 A at right angles to a 0.15 T field. Find the force.
A: $F = BIl = 0.15 \times 4.0 \times 0.25 = 0.15$ N.
!end

## Electric motors
A coil of wire carrying a current sits in a magnetic field. The forces on the two sides act in **opposite directions**, so the coil rotates. A **split-ring commutator** reverses the current every half-turn, keeping it spinning in the same direction.
To make the motor spin **faster**: increase the current, use a stronger magnet, or add more turns. Reversing the current or the field reverses the direction of rotation.

## Loudspeakers
A changing alternating current flows through a coil attached to a cone, in the field of a permanent magnet. The force on the coil changes direction with the current, so the cone vibrates, creating sound waves.

!tip Practise the left-hand rule with real fingers. In 3D diagrams, a dot means current out of the page; a cross means into the page.
!! Using the right hand for the motor effect.
`,

'p-induction': r`
Moving a wire through a magnetic field, or changing the field through a coil, **induces** a potential difference. This is how generators and transformers work.

@fig transformer | A step-up transformer: more turns on the secondary coil gives a larger output p.d.

## Electromagnetic induction
[H] If a conductor **moves relative to a magnetic field**, or the field through a coil **changes**, a p.d. is induced across the conductor. If it is part of a complete circuit, a current flows. The induced current creates its own field that **opposes** the original change.
[H] The induced p.d. is bigger with faster movement, a stronger field or more turns.

## Generators
[H] An **alternator** (a.c. generator) rotates a coil in a magnetic field, using **slip rings**, and gives an alternating current. A **dynamo** (d.c. generator) uses a **split-ring commutator** to give a current in one direction.
[H] **Microphones** use induction: sound waves move a diaphragm attached to a coil in a magnetic field, generating a current that matches the sound.

## Transformers
A transformer has a primary coil and a secondary coil wrapped around an **iron core**. An alternating current in the primary creates a changing magnetic field in the core, which induces an alternating p.d. in the secondary. Transformers only work with **a.c.**
[H] $$ \frac{V_p}{V_s} = \frac{n_p}{n_s} $$
[H] $$ V_s I_s = V_p I_p $$
- **Step-up:** more turns on the secondary, so a higher output p.d. (used at power stations).
- **Step-down:** fewer turns on the secondary, so a lower output p.d. (used before homes).

!ex [H] A transformer has 200 turns on the primary and 4000 on the secondary. The input is 230 V. Find the output p.d.
A: $V_s = V_p \times n_s/n_p = 230 \times 4000/200 = 4600$ V. It is a step-up transformer.
!end

!tip Write the ratio equation with the unknown on top before substituting.
!! Saying a transformer works with direct current.
`,

'p-solar-system': r`
The solar system formed from a cloud of dust and gas. Gravity keeps everything in orbit, from planets around the Sun to satellites around the Earth.

@fig orbits | An object in a circular orbit moves at constant speed but its velocity keeps changing, so it is accelerating towards the centre.

## The solar system
Our solar system has one star (the **Sun**), eight **planets**, **dwarf planets** (e.g. Pluto), **moons** (natural satellites) and **artificial satellites**. It is part of the **Milky Way** galaxy.
The Sun formed from a cloud of dust and gas (a **nebula**) pulled together by gravity.

## Orbits
- Planets orbit the Sun and moons orbit planets in (nearly) circular paths. The **gravitational force** provides the force towards the centre.
- In a circular orbit the speed is constant, but the direction keeps changing, so the **velocity changes**: the object is **accelerating** towards the centre.
[H] If the speed of an object in a stable orbit changes, the radius of its orbit must change. A smaller orbit needs a **higher speed**.

## Satellites
- **Geostationary** satellites orbit above the equator once every 24 hours, so they stay above the same point. Used for communications and TV.
- **Polar/low orbit** satellites orbit much lower and faster, passing over the poles. Used for weather monitoring, mapping and spying.

!tip Use "the force of gravity acts towards the centre of the orbit" in your explanations.
!! Saying a satellite at constant speed is not accelerating.
`,

'p-stars': r`
Stars form from clouds of dust and gas, spend most of their lives fusing hydrogen, and end in ways that depend on their **mass**. Every element heavier than iron was made in a supernova.

@fig stars | A star's mass decides its fate: Sun-sized stars become white dwarfs; very massive ones explode as supernovae.

## Life cycle
1. **Nebula:** a cloud of dust and gas (mostly hydrogen).
2. **Protostar:** gravity pulls the material together; it gets denser and hotter.
3. **Main sequence star:** the core is hot enough for hydrogen nuclei to **fuse** into helium. The outward pressure from fusion energy **balances** the inward pull of gravity, so the star is stable for billions of years.
4. When the hydrogen runs out, the star swells into a **red giant** (Sun-sized stars) or **red supergiant** (much more massive stars). Helium and heavier elements fuse in the core.

### Sun-sized stars
**Red giant → white dwarf → black dwarf.** The outer layers drift away; the hot, dense core cools to a white dwarf and eventually a black dwarf.

### Much more massive stars
**Red supergiant → supernova → neutron star or black hole.** The star explodes as a supernova. The most massive leave a **black hole**, whose gravity is so strong that not even light can escape.

## Making the elements
Fusion in stars makes elements up to **iron**. Elements heavier than iron are formed in **supernovae**, which scatter them through the universe. This is where the atoms in your body came from.

!tip Draw the life cycle as a branching flow chart; examiners accept it and it is quick.
!! Saying the Sun will become a supernova. It is not massive enough.
`,

'p-redshift': r`
Light from distant galaxies is shifted towards the red end of the spectrum. This evidence suggests the universe is **expanding** and started with a **Big Bang**.

@fig redshift | The same pattern of dark absorption lines appears in a galaxy's light, but shifted towards longer (redder) wavelengths.

## Red-shift
When a light source moves **away** from us, the waves are stretched: the wavelength increases and the frequency decreases. The light is **red-shifted**.
Observations show that:
- light from almost all distant galaxies is red-shifted, so they are moving **away** from us;
- the **further away** the galaxy, the **greater** the red-shift, so the faster it is moving away.
This means the universe is **expanding**: space itself is stretching.

## The Big Bang theory
If the galaxies are moving apart now, they must once have been closer together. The Big Bang theory says the universe began from a **very small, extremely hot and dense** region about 13.8 billion years ago, and has been expanding ever since.
Evidence: red-shift of distant galaxies and the **cosmic microwave background radiation (CMBR)**, the leftover radiation from the early universe, detected in every direction.

## Open questions
Since 1998, observations of supernovae suggest that distant galaxies are moving away **faster and faster**: the expansion is accelerating. Scientists think **dark mass** and **dark energy** exist to explain observations, but we do not yet know what they are.

!tip The answer to "what does red-shift show?" is two things: galaxies are moving away, and the further they are, the faster they move.
!! Saying the galaxy itself looks red. The lines in its spectrum shift towards the red end.
`,
};
