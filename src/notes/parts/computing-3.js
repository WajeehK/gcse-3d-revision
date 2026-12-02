const r = String.raw;
export default {
'cs-memory': r`
## Primary memory
:: RAM :: Random Access Memory. **Volatile** (loses its contents when power is off), read and write. Holds the operating system, programs and data currently in use. More RAM means more programs can run at once without slowing down.
:: ROM :: Read Only Memory. **Non-volatile**, cannot normally be changed. Holds the **BIOS / boot-up instructions** that start the computer.
:: Cache :: Small, very fast memory in or near the CPU (faster than RAM, more expensive per GB).
:: Virtual memory :: When RAM is full, part of secondary storage is used as if it were RAM. Data is swapped back and forth, which is **much slower** – the computer "lags". Adding RAM reduces the need for it.

## Why secondary storage?
RAM is volatile and relatively small, so files and programs must be stored **permanently** on non-volatile secondary storage.

## Types of secondary storage
:: Magnetic (HDD, tape) :: Spinning platters with a moving read/write head. Large capacity, cheap per GB, but has moving parts (can break if dropped) and is slower. Tape is used for archive backups.
:: Solid state (SSD, USB flash, SD card) :: Flash memory with no moving parts. Fast access, durable, light and low-power, but more expensive per GB and has a limited number of write cycles.
:: Optical (CD, DVD, Blu-ray) :: A laser reads pits and lands on a disc. Cheap and portable but low capacity, slow and easily scratched.

## Choosing storage
Compare **capacity, speed, portability, durability, reliability and cost**. A laptop suits an SSD (fast, survives being knocked); a home media server suits a large HDD (lots of cheap space); distributing a film suits Blu-ray or cloud storage.

**Cloud storage** keeps files on remote servers accessed over the internet: available anywhere and automatically backed up, but needs a connection and relies on the provider's security.

!tip "Explain why" questions about storage need a feature *linked* to the scenario: "an SSD, because it has no moving parts, so it is less likely to be damaged when the camera is dropped".
!! Calling RAM "storage" for files. Saved files are on secondary storage.
`,

'cs-software': r`
**Software** is divided into **system software** (runs the computer) and **application software** (does user tasks, like a word processor).

## The operating system
The OS sits between the hardware and applications. Its jobs:
:: User interface :: GUI (windows, icons, menus, pointer) or command-line interface.
:: Memory management :: Allocates RAM to programs, moves data between RAM and virtual memory, keeps programs from overwriting each other.
:: Multitasking / processor management :: Shares CPU time between programs by scheduling them in turns, so they appear to run at once.
:: Peripheral management :: Uses **device drivers** to communicate with printers, keyboards and so on.
:: User management :: Accounts, passwords and access rights.
:: File management :: Folders, naming, moving, deleting and access permissions.

## Utility software
Utilities help maintain and protect the computer:
- **Encryption** software scrambles files so they cannot be read without the key.
- **Defragmentation** rearranges pieces of files on a magnetic hard disk so each file is stored contiguously, speeding up access. It is not needed (and wastes write cycles) on an SSD.
- **Compression** software reduces file sizes.
- **Backup** software copies data: a **full backup** copies everything; an **incremental backup** copies only what has changed since the last backup (quicker, smaller, but restoring needs the full backup plus every increment).
- **Anti-malware** scans for and removes malicious software.

!tip Describe what the OS does, then *how*: "memory management – it allocates each program its own area of RAM".
!! Saying defragmentation deletes files or frees up space – it only reorganises them.
`,

'cs-languages': r`
## High- and low-level languages
:: High-level (Python, Java, C#) :: Uses English-like statements. One statement may become many machine instructions. Easier to write, read and debug, and **portable** (runs on different processors after translation).
:: Low-level :: **Machine code** (binary instructions the CPU executes directly) and **assembly language** (mnemonics such as LDA, ADD, STO, each matching one machine instruction). Gives direct control of hardware and memory, produces very fast, small programs, but is processor-specific and hard to write.

## Translators
Processors only execute machine code, so other code must be translated.
:: Compiler :: Translates the **whole program** at once into an executable file. Reports errors after translation. The executable runs fast and can be shared without the source code, but must be recompiled after every change and for each type of processor.
:: Interpreter :: Translates and runs the source code **one line at a time**, stopping at the first error. Good for development and debugging; but runs more slowly, and the interpreter is needed every time it runs.
:: Assembler :: Translates assembly language into machine code.

## Integrated Development Environments (IDEs)
An IDE provides tools for writing programs:
- **Editor** with line numbers, auto-indentation, syntax highlighting and auto-complete.
- **Error diagnostics** – highlights and explains errors.
- **Run-time environment** – run and test code inside the IDE.
- **Debugging tools** – breakpoints, stepping through code, watching variables.
- A built-in **translator**.

!tip Pick the translator for the situation: a game sold to customers → compiler (fast, source code protected); learning to code → interpreter (errors found line by line).
!! Saying an interpreter produces an executable file.
`,

'cs-networks': r`
A **network** is two or more computers connected to share resources: files, printers, internet access.

## LANs and WANs
:: LAN :: Local Area Network – covers a small geographical area (a home, school or office) using hardware the organisation owns.
:: WAN :: Wide Area Network – covers a large area (between cities or countries) using third-party communication links (leased lines, satellites). The **internet** is the biggest WAN.

## Client–server and peer-to-peer
:: Client–server :: Servers provide services (files, email, web pages) to clients. Central backups, security and management, but servers are expensive and a single point of failure.
:: Peer-to-peer :: Every computer has equal status and shares directly. Cheap and simple, but no central backup or security.

## Topologies
:: Star :: Each device connects to a central **switch**. Reliable (one cable failure only affects one device), fast, easy to add devices; but if the switch fails the whole network fails, and it needs a lot of cable.
:: Mesh :: Devices connect to many others; data can take several routes. Very reliable (no single point of failure); expensive to cable fully, so wireless mesh is common.
:: Bus (Cambridge) :: All devices share one backbone cable; cheap but slow with many devices and the whole network fails if the backbone breaks.

## Hardware
- **NIC** – network interface card, gives a device its MAC address.
- **Switch** – connects devices in a LAN and sends data only to the intended device.
- **Router** – sends packets between networks (e.g. LAN to internet).
- **Wireless access point** – lets wireless devices join.
- **Transmission media** – copper Ethernet, fibre optic (fast, long distance), wireless (Wi-Fi, Bluetooth).

## Performance factors
Bandwidth, number of users, transmission media, interference and errors, distance (latency).

!tip In topology questions, give an advantage *and* a disadvantage, each linked to the scenario.
!! Confusing a switch (within a LAN) with a router (between networks).
`,

'cs-protocols': r`
A **protocol** is a set of rules that devices follow so they can communicate.

## Common protocols
:: TCP :: Splits data into packets, numbers them and checks they all arrive, requesting any that are missing.
:: IP :: Addresses and routes packets across networks.
:: HTTP / HTTPS :: Requests and delivers web pages; HTTPS encrypts the data.
:: FTP :: Transfers files.
:: SMTP :: Sends email to and between mail servers.
:: POP / IMAP :: Retrieve email. POP downloads and usually deletes from the server; IMAP keeps mail on the server, synced across devices.
:: Ethernet / Wi-Fi :: Rules for wired and wireless LANs.

## Layers
Protocols are grouped into **layers**, each doing one job and passing data to the layer above or below. The **TCP/IP model** has four:
1. **Application** – HTTP, FTP, SMTP: what the user's software needs.
2. **Transport** – TCP: splits data into packets and checks delivery.
3. **Internet (network)** – IP: addresses and routes packets.
4. **Link (data link)** – Ethernet, Wi-Fi: sends bits along the physical network.
Benefits: each layer can be developed or changed independently; problems are easier to find; manufacturers can build compatible hardware and software.

## Packet switching
1. Data is split into **packets**. Each has a **header** (source and destination IP addresses, sequence number), the **payload** (data) and a **trailer** (error check, e.g. checksum).
2. Routers send each packet the best available way, so packets may take **different routes** and arrive out of order.
3. At the destination, packets are reassembled in sequence order; missing or damaged ones are re-requested.

## Addresses
**IP addresses** identify a device on a network: IPv4 is 32 bits (e.g. 192.168.0.12), IPv6 is 128 bits, giving vastly more addresses. **MAC addresses** are 48-bit, fixed to a NIC by the manufacturer and written in hex.

!tip Packet switching is efficient because it uses whatever links are free and is resilient – if one route fails, packets go another way.
!! Saying all packets take the same route.
`,

'cs-security': r`
## Threats
:: Malware :: Malicious software: **viruses** (attach to files and spread when run), **worms** (self-replicate across networks), **trojans** (disguised as useful software), **ransomware** (encrypts files and demands payment), **spyware** (records keystrokes or activity).
:: Phishing :: Fake emails or websites that trick users into giving passwords or bank details.
:: Social engineering :: Manipulating people rather than technology: phishing, **blagging** (inventing a scenario), **shouldering** (watching someone type a PIN).
:: Brute-force attack :: Trying every possible password combination with software.
:: Denial of service (DoS / DDoS) :: Flooding a server with requests so real users cannot access it.
:: Data interception :: Capturing data packets as they travel across a network.
:: SQL injection :: Typing SQL code into an input box so the database runs it, e.g. to reveal or delete records.

## Prevention
- **Firewall** – checks incoming and outgoing traffic against rules and blocks unauthorised access.
- **Anti-malware** – scans for and quarantines known malware; must be updated.
- **Encryption** – intercepted data cannot be read without the key.
- **Strong passwords** and **two-factor authentication**.
- **User access levels** – staff only access what they need.
- **Penetration testing** – authorised people attack the system to find weaknesses first.
- **Input validation / parameterised queries** – stop SQL injection.
- **Physical security** – locks, ID cards, CCTV.
- **Staff training** – recognise phishing and social engineering.
- **Backups** – recover after ransomware.

## Password strength
The number of combinations is $c^n$, where c is the number of possible characters and n is the length. Lowercase only (26), length 6: $26^6 ≈ 3 \times 10^8$. Upper, lower, digits and symbols (about 94), length 12: $94^{12} ≈ 4.8 \times 10^{23}$ – billions of times harder to brute-force.

!tip Questions often give a scenario (a school, a hospital). Match each threat to a specific prevention and explain *how* it protects.
!! Saying a firewall removes viruses. That is anti-malware.
`,

'cs-databases': r`
A **database** is a persistent, organised store of data. Most are **relational**: data is held in linked tables.

## Key terms
:: Table :: Stores data about one type of thing (an entity), e.g. Students.
:: Record :: One row – all the data about one item.
:: Field :: One column – one piece of data, with a data type.
:: Primary key :: A field that **uniquely** identifies each record, e.g. StudentID.
:: Foreign key :: A field in one table that is the primary key of another table, creating a link.

## Why link tables?
Storing each fact once reduces **data redundancy** (repeated data) and so avoids **inconsistency** (two copies that disagree). Updating a customer's address in one place updates it everywhere.

## SQL
~~~
SELECT Name, Town
FROM Students
WHERE Year = 11 AND Town = "Leeds"
ORDER BY Name ASC;
~~~
- **SELECT** chooses fields (@@*@@ means all fields).
- **FROM** names the table(s).
- **WHERE** filters records with conditions (=, <>, <, >, AND, OR, LIKE).
- **ORDER BY** sorts ascending (ASC) or descending (DESC).
Some boards also expect **INSERT INTO**, **UPDATE … SET** and **DELETE FROM**, and joining two tables with a WHERE condition linking the keys (e.g. @@WHERE Orders.CustomerID = Customers.CustomerID@@).

!tip Copy field and table names exactly from the question; put text in quotes and leave numbers without.
!! Forgetting the WHERE clause in UPDATE or DELETE – it changes every record.
`,

'cs-impacts': r`
Computing affects society in ways that are ethical, legal, cultural and environmental. Extended questions reward balanced arguments that consider different **stakeholders**.

## Legislation (UK)
:: Data Protection Act 2018 (UK GDPR) :: Personal data must be used fairly, lawfully and transparently; collected for specified purposes; adequate and limited to what is necessary; accurate; kept no longer than needed; and kept secure. People have the right to see the data held about them.
:: Computer Misuse Act 1990 :: Makes it illegal to gain **unauthorised access** to a computer, to do so with intent to commit further crimes, or to **impair** a computer (e.g. spreading malware, DoS attacks).
:: Copyright, Designs and Patents Act 1988 :: Protects creative work, including software, from being copied or shared without permission.

## Software licensing
:: Open source :: Source code is available to view, modify and share. Usually free and community-supported, but may have less formal support.
:: Proprietary :: Source code is closed; users buy a licence to use it. Usually supported and tested, but costly and cannot be modified.

## Ethical and cultural issues
- **Privacy** – tracking, data collection, CCTV and facial recognition.
- **Digital divide** – unequal access to technology between rich and poor, young and old, urban and rural.
- **Automation and AI** – productivity and new jobs versus job losses; biased training data can lead to unfair decisions.
- **Online behaviour** – cyberbullying, misinformation, addiction.

## Environmental issues
- Data centres and devices use a lot of **energy**.
- Manufacturing uses **rare metals**, mined with environmental and human costs.
- **E-waste** contains toxic materials and is often shipped abroad.
- Positives: remote working reduces travel; smart systems reduce energy use.

!tip Use a structure: point → stakeholder → impact → counter-point → judgement.
!! Naming the wrong act – unauthorised hacking is the Computer Misuse Act, not the Data Protection Act.
`,
};
