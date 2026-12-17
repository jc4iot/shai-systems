export const englishCategories = [
  { id: 'cameras', path: 'cameras', name: 'Security cameras', description: 'Guides to help you define what you need to see, check the available infrastructure and compare camera and recorder options.', serviceUrl: '/en/security-cameras/' },
  { id: 'alarms', path: 'alarms', name: 'Alarms and detection', description: 'Plan an alarm around the openings, daily routine, pets and the way you want to receive and act on an alert.', serviceUrl: '/en/alarm-systems/' },
  { id: 'smart-home', path: 'smart-home', name: 'Smart home', description: 'Choose between wired and wireless control and turn the household routine into a plan your electrician can follow.', serviceUrl: '/en/smart-home/' },
  { id: 'network', path: 'network', name: 'Networking and Wi-Fi', description: 'Decide where wired connections, access points and network outlets belong before building, renovating or improving coverage.', serviceUrl: '/en/#services' },
  { id: 'intercom', path: 'intercom', name: 'Intercom and access control', description: 'Check the infrastructure for a new gate or assess an existing apartment-building system before deciding what must be replaced.', serviceUrl: '/en/intercom/' },
  { id: 'audio', path: 'audio', name: 'Audio and multimedia', description: 'Plan audio zones, speakers, sources, microphones and cabling before closing a ceiling or choosing equipment.', serviceUrl: '/en/#services' },
];

const disclaimer = 'This knowledge centre is based on our professional experience and provides general guidance. Diagnosing and recommending a system for your property requires an individual assessment. If you are unsure what to do, contact us before changing equipment or wiring.';

export const englishArticles = [
  {
    id: 'en-cameras-existing-home', translationKey: 'cameras-existing-home', path: 'en/knowledge/cameras/existing-home', lang: 'en', category: 'cameras', journeys: ['Building and renovating', 'Existing system'],
    title: 'Can cameras be installed in a finished home without visible cables?',
    meta: 'How to assess camera installation in a finished home, including existing conduits, cable routes, photographs and the limits of a remote assessment.',
    summary: 'An existing conduit, cable or route can sometimes be reused. If there is no suitable path and you do not want drilling or surface trunking, a particular camera position may not be practical.',
    aliases: ['cameras without chasing walls', 'security cameras without visible cables', 'camera installation in a finished house'],
    hebrewPath: '/knowledge/cameras/existing-home/', serviceUrl: '/en/security-cameras/', cta: 'Ask about camera routes in your home',
    standaloneQuestion: 'Can a camera be installed without visible trunking?',
    standaloneAnswer: 'Sometimes an existing conduit, cable or route can be reused. If there is no suitable path and you do not want drilling or surface trunking, a particular camera position may not be practical.',
    body: `
      <section><h2>Start with what you do not want to see</h2><p>Sometimes an existing conduit, cable or route can be reused. If there is no suitable path and you do not want drilling or surface trunking, a particular camera position may not be practical.</p><p>It helps to say whether the concern is drilling, a surface channel or any visible cable. Each limit changes the routes that can be considered.</p></section>
      <section><h2>Photographs can narrow down the options</h2><p>Send a wide photograph of the area to be covered, the proposed camera position and the nearby walls or ceiling. Add a photograph of the communications cabinet, recorder or relevant existing cable if there is one.</p><p>Photographs can rule out some routes and help prepare for a visit. They cannot confirm what is inside a wall or whether a conduit is open.</p></section>
      <section><h2>When a site visit is useful</h2><p>A visit is useful when the route crosses floors, the finish is sensitive, an existing conduit must be tested or access requires special equipment. The installer can then check the route and agree on the visible finish before work starts.</p></section>
      <section><h2>What to send for an initial check</h2><ul class="knowledge-list"><li>The areas you want to see and why.</li><li>Possible camera positions and nearby ceilings or walls.</li><li>Any known conduit, network outlet or old camera cable.</li><li>Which kinds of drilling, trunking or visible cable are unacceptable.</li></ul></section>`,
    related: ['cameras-coverage', 'cameras-installation-cost'], sources: [], disclaimer,
  },
  {
    id: 'en-cameras-coverage', translationKey: 'cameras-coverage', path: 'en/knowledge/cameras/coverage', lang: 'en', category: 'cameras', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How many cameras do you need, and what will they show at night?',
    meta: 'Plan security camera coverage by defining what you need to see at each entrance, garden or parking area, including the conditions that affect night images.',
    summary: 'Start with the question each area should answer, not a camera count. Night colour and visible detail depend on the actual lighting, distance, angle and camera model.',
    aliases: ['how many security cameras', 'colour cameras at night', 'camera coverage for a house'],
    hebrewPath: '/knowledge/cameras/coverage/', serviceUrl: '/en/security-cameras/', cta: 'Review coverage for your property',
    standaloneQuestion: 'Will I be able to see my dog in colour at night?',
    standaloneAnswer: 'A colour night image depends on the light in that area, the distance and angle to the subject and the capabilities of the selected camera. Check the actual lighting or plan suitable lighting before promising a colour image.',
    body: `
      <section><h2>Give each camera a clear job</h2><p>Decide what you need to know at each location: who is standing at the gate, whether a vehicle entered, what moved in the garden or whether a package is still by the door. Each job requires a different angle, distance and level of detail.</p><div class="knowledge-example"><strong>Example:</strong> A wide view may show that the dog is in the garden without showing clearly what it is carrying. If that detail matters, plan the distance and image around it.</div></section>
      <section><h2>Night images are a separate decision for each area</h2><p>A colour night image depends on the light in that area, the distance and angle to the subject and the capabilities of the selected camera. Check the actual lighting or plan suitable lighting before promising a colour image.</p><p>A strong light can also reduce detail if it shines into the camera or sits behind a person at the gate. Mark the direction of the light as well as the camera position.</p></section>
      <section><h2>Make a short coverage map</h2><table class="knowledge-table"><thead><tr><th>Area</th><th>What you need to know</th><th>When it matters</th></tr></thead><tbody><tr><td>Gate</td><td>Who is at the entrance</td><td>Day and night</td></tr><tr><td>Parking</td><td>Vehicles entering or leaving</td><td>At all hours</td></tr><tr><td>Garden</td><td>Movement of people or animals</td><td>According to the household routine</td></tr></tbody></table><p>This map does not choose a model or camera count. It gives the planner a defined goal for every point.</p></section>
      <section><h2>What changes the camera count</h2><ul class="knowledge-list"><li>The number of entrances and areas that cannot share one angle.</li><li>Whether you need a general view or identification of a person or small detail.</li><li>Obstacles, plants, sunlight, street lighting and distance.</li><li>Whether cabling and future maintenance are practical.</li></ul></section>`,
    related: ['cameras-existing-home', 'cameras-installation-cost', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-cameras-installation-cost', translationKey: 'cameras-installation-cost', path: 'en/knowledge/cameras/installation-cost', lang: 'en', category: 'cameras', journeys: ['Choosing and upgrading'],
    title: 'What should a security camera installation quote include?',
    meta: 'Compare security camera quotes by camera type and quantity, recorder and storage, cabling, accessories, installation and setup.',
    summary: 'A useful estimate lists the cameras, recorder and storage, infrastructure accessories and installation work. A reliable final price requires the cable routes and coverage to be understood.',
    aliases: ['security camera installation cost', 'what is included in a CCTV quote', 'camera estimate for a house'],
    hebrewPath: '/knowledge/cameras/installation-cost/', serviceUrl: '/en/security-cameras/', cta: 'Request an estimate for your property',
    standaloneQuestion: 'What is included in an installer’s estimate?',
    standaloneAnswer: 'A camera installation estimate should list the number and type of cameras, the recorder and storage, power or network equipment, cable infrastructure, installation and configuration. A final price requires the cable routes and actual coverage to be understood.',
    body: `
      <section><h2>Four parts should be clear in the quote</h2><p>A camera installation estimate should list the number and type of cameras, the recorder and storage, power or network equipment, cable infrastructure, installation and configuration. A final price requires the cable routes and actual coverage to be understood.</p><p>Two quotes with the same camera count may not provide the same image, recording period or infrastructure work.</p></section>
      <section><h2>A short comparison table</h2><table class="knowledge-table"><thead><tr><th>Compare</th><th>Quote A</th><th>Quote B</th></tr></thead><tbody><tr><td>Camera quantity and type</td><td></td><td></td></tr><tr><td>Recorder and storage</td><td></td><td></td></tr><tr><td>Cables, trunking and accessories</td><td></td><td></td></tr><tr><td>Installation, setup and training</td><td></td><td></td></tr><tr><td>What is not included</td><td></td><td></td></tr></tbody></table></section>
      <section><h2>What affects the installation work</h2><p>A finished home may require careful work around existing finishes. A new build allows conduits and points to be coordinated in advance. Height, access, routes between floors and work shared with an electrician all affect the scope. Confirm whether user setup, remote viewing and household training are included.</p></section>
      <section><h2>Details that make an estimate more useful</h2><ul class="knowledge-list"><li>The property type and the stage of the project.</li><li>The areas you want to see and the detail required in each one.</li><li>Photographs of camera positions and possible cable routes.</li><li>Existing equipment you would like assessed for reuse.</li></ul><p>No general price range is shown because no verified range has been supplied that covers all of these conditions.</p></section>`,
    related: ['cameras-coverage', 'cameras-existing-home'], sources: [], disclaimer,
  },
  {
    id: 'en-alarms-pets', translationKey: 'alarms-pets', path: 'en/knowledge/alarms/pets', lang: 'en', category: 'alarms', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'How do you choose an alarm when a dog roams indoors or a window stays open for a cat?',
    meta: 'Plan a home alarm around pets, open windows, movement patterns, detector models and installation conditions without assuming one setting fits every home.',
    summary: 'Pet compatibility depends on the detector model, its installation and its settings. A window left open requires a separate decision about the opening and the event you need to detect.',
    aliases: ['alarm with a dog at home', 'motion detector and pets', 'open window for cat alarm'],
    hebrewPath: '/knowledge/alarms/pets/', serviceUrl: '/en/alarm-systems/', cta: 'Discuss an alarm that fits the household routine',
    standaloneQuestion: 'Will the motion detector trigger when the dog is in the living room?',
    standaloneAnswer: 'The dog’s weight alone is not enough to answer. The result depends on the detector model, its height and angle, the furniture and the route the dog takes through the room.',
    body: `
      <section><h2>Start with the household routine</h2><p>The dog’s weight alone is not enough to answer. The result depends on the detector model, its height and angle, the furniture and the route the dog takes through the room.</p><p>Describe where the dog sleeps, which rooms it enters at night, whether it climbs onto furniture or stairs and which areas should stay active while the family is home.</p></section>
      <section><h2>An open window for a cat is a different question</h2><p>When a window remains open, decide which event matters: opening the window, movement through the opening or motion inside the room. The possible solution depends on the window, the gap and the detectors supported by the system.</p></section>
      <section><h2>Model and installation conditions matter</h2><p>A detector described as suitable for pets still has model-specific limits and installation instructions. Furniture, stairs, heat sources and the detector’s field of view can affect the result. Check the selected model in the proposed position.</p></section>
      <section><h2>Questions to answer before choosing equipment</h2><ul class="knowledge-list"><li>Which animals move through each protected area.</li><li>Which windows or doors remain open.</li><li>Which areas should be active when people or pets are inside.</li><li>What type of event you want reported at each opening.</li></ul></section>`,
    related: ['alarms-home-israel', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-alarms-home-israel', translationKey: 'alarms-home-israel', path: 'en/knowledge/alarms/home-in-israel', lang: 'en', category: 'alarms', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'What happens if there is a break-in or water alert at your home in Israel while you are abroad?',
    meta: 'How a break-in or water alert travels from a sensor at your Israeli home to a notification, and why someone still needs a plan to respond locally.',
    summary: 'Receiving an alert abroad requires a suitable sensor, an active control panel or system, a working communication path and a configured recipient. A notification is not an on-site response.',
    aliases: ['alarm at my home in israel while abroad', 'water leak alert overseas', 'who checks my house when i am abroad'],
    hebrewPath: '/knowledge/alarms/home-in-israel/', serviceUrl: '/en/alarm-systems/', cta: 'Plan security for a home that may be empty',
    standaloneQuestion: 'How will a water alert reach me while I am abroad?',
    standaloneAnswer: 'A water alert can reach you only when a suitable sensor, an active control panel or system, a working communication path and the correct recipient settings are all in place. Receiving the alert does not stop the water, so decide who can reach the property or close the supply.',
    body: `
      <section><h2>From the sensor to the person who can respond</h2><ol class="knowledge-steps"><li><strong>A sensor detects an event.</strong> A door, motion or water sensor reports according to its purpose.</li><li><strong>The control panel or system processes it.</strong> What happens depends on the equipment and its settings.</li><li><strong>A working communication path sends the alert.</strong> An app, internet connection, cellular path or other service must be active and supported.</li><li><strong>A person decides what to do.</strong> The homeowner, a relative, a neighbour or a service provider needs a response plan.</li></ol></section>
      <section><h2>A water alert is not the same as stopping the leak</h2><p>A water alert can reach you only when a suitable sensor, an active control panel or system, a working communication path and the correct recipient settings are all in place. Receiving the alert does not stop the water, so decide who can reach the property or close the supply.</p><p>If you want an automatic valve to close, the valve, plumbing and control system need to be assessed separately.</p></section>
      <section><h2>What can change the outcome</h2><ul class="knowledge-list"><li>A power cut and the backup available to the panel and communications equipment.</li><li>An internet outage or weak cellular service.</li><li>App permissions and the recipients configured in the system.</li><li>The state in which the alarm was left.</li><li>Who has a key and can physically check the property.</li></ul></section>
      <section><h2>Before you travel</h2><p>Confirm who receives alerts, that the communication path is active and that the local contact knows what an alarm and a fault look like. Avoid changing wiring or settings immediately before a trip unless the complete system has been checked afterwards.</p></section>`,
    related: ['alarms-pets'], sources: [], disclaimer,
  },
  {
    id: 'en-smart-wired-wireless', translationKey: 'smart-wired-wireless', path: 'en/knowledge/smart-home/wired-or-wireless', lang: 'en', category: 'smart-home', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'Wired or wireless smart home: which suits your property?',
    meta: 'Compare wired and wireless smart home control by construction stage, existing wiring, property size, number of floors and future expansion.',
    summary: 'A new build can include wired communication from the start. A wireless system may allow a finished home to be upgraded gradually, subject to wiring and reliable coverage.',
    aliases: ['wired vs wireless smart home', 'smart home for existing house', 'home automation in a large house'],
    hebrewPath: '/knowledge/smart-home/wired-or-wireless/', serviceUrl: '/en/smart-home/', cta: 'Discuss the right approach for your property',
    standaloneQuestion: 'Is a wireless smart home suitable for a large multi-storey house?',
    standaloneAnswer: 'In a large or multi-storey property, check that commands from the wireless smart home system reach every control point reliably. The selected system and actual coverage determine whether an additional range component is needed.',
    body: `
      <section><h2>The building stage changes the decision</h2><p>During construction or a major renovation, wired communication between system components can be planned with the electrical work. In a finished home, a wireless control system may allow points to be added without running a communication cable to every switch.</p></section>
      <section><h2>Wireless does not mean there is no wiring</h2><p>A wireless smart switch may still use the existing electrical wiring to operate the load. Compatibility depends on the circuit, the available conductors and the selected device. Check the wiring before choosing a product.</p></section>
      <section><h2>Large and multi-storey homes need a coverage check</h2><p>In a large or multi-storey property, check that commands from the wireless smart home system reach every control point reliably. The selected system and actual coverage determine whether an additional range component is needed.</p></section>
      <section><h2>Questions that help compare the options</h2><ul class="knowledge-list"><li>Is the electrical plan still open to changes?</li><li>Which circuits and shutters should be controlled now?</li><li>Which additions might be made later?</li><li>How many floors and control points must communicate?</li><li>What manual control should remain available?</li></ul></section>`,
    related: ['smart-planning-scenes', 'before-closing-walls'], sources: [{ label: 'KNX: wired and wireless communication', url: 'https://knx.org/news/knx-rf-multi-next-generation-knx-rf-standard' }, { label: 'Lutron Caséta system range', url: 'https://support.lutron.com/us/en/product/casetawireless/article/product-selection/what-is-the-range-of-a-caseta-system' }], disclaimer,
  },
  {
    id: 'en-smart-planning-scenes', translationKey: 'smart-planning-scenes', path: 'en/knowledge/smart-home/planning-scenes', lang: 'en', category: 'smart-home', journeys: ['Building and renovating'],
    title: 'How do you turn an away or Shabbat scene into a plan the electrician can build?',
    meta: 'Turn lighting, shutter, climate and water-heater routines into a smart home plan that can be checked and coordinated with the electrician.',
    summary: 'The household defines what should happen in an away or Shabbat scene. Supported actions are then checked, device locations are marked and the required preparation is coordinated with the electrician.',
    aliases: ['away scene smart home', 'Shabbat smart home planning', 'smart home plan for electrician'],
    hebrewPath: '/knowledge/smart-home/planning-scenes/', serviceUrl: '/en/smart-home/', cta: 'Send the electrical plan for an initial review',
    standaloneQuestion: 'Who decides what turns off when we leave, and who coordinates the preparation?',
    standaloneAnswer: 'The household decides which lights, shutters and appliances belong in the away scene. The proposed devices and positions are then marked on the electrical plan, and the preparation within the smart-home scope can be coordinated directly with the electrician.',
    body: `
      <section><h2>The household defines the scene</h2><p>The household decides which lights, shutters and appliances belong in the away scene. The proposed devices and positions are then marked on the electrical plan, and the preparation within the smart-home scope can be coordinated directly with the electrician.</p></section>
      <section><h2>Write the Shabbat routine before choosing devices</h2><p>List which actions should happen, at what times and in which rooms. Then check which actions the selected system and appliances support. Do not assume every device can be scheduled in the same way.</p></section>
      <section><h2>Mark control points on the electrical plan</h2><p>Mark switches, shutters, lighting circuits, climate controls and the water heater that may be included. Also note where manual control is required and who needs to use it.</p></section>
      <section><h2>What the electrician needs to know</h2><ul class="knowledge-list"><li>The proposed device and control-point locations.</li><li>The circuits or shutters assigned to each control.</li><li>Any cabinet space, power or communication preparation.</li><li>Which preparation belongs to the electrician and which belongs to the smart-home installer.</li></ul></section>`,
    related: ['smart-wired-wireless', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-network-safe-room', translationKey: 'network-safe-room', path: 'en/knowledge/network/safe-room-wifi', lang: 'en', category: 'network', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'The internet is fine in the living room, but video calls freeze in the safe room. What can you do?',
    meta: 'Understand the practical difference between a wired access point and a wireless range extender when Wi-Fi is weak in an Israeli safe room.',
    summary: 'If the safe room has an active network outlet, a wired access point can provide Wi-Fi in the room. Without one, a range extender still needs a position with good reception from the existing network.',
    aliases: ['wifi in mamad', 'video calls freeze in safe room', 'access point vs range extender'],
    hebrewPath: '/knowledge/network/safe-room-wifi/', serviceUrl: '/en/#services', cta: 'Ask about coverage in the room',
    standaloneQuestion: 'There is a network outlet in the safe room. What does it allow?',
    standaloneAnswer: 'If the safe room has an active network outlet connected to the home network, a wired access point can be connected there to provide Wi-Fi in the room.',
    body: `
      <section><h2>First check the exact point where the connection fails</h2><p>Note where the call freezes and whether the problem affects Wi-Fi only or also a device connected by cable. This separates a coverage problem from a wider internet or network problem.</p></section>
      <section><h2>An active network outlet can feed an access point</h2><p>If the safe room has an active network outlet connected to the home network, a wired access point can be connected there to provide Wi-Fi in the room.</p><p>The outlet must be connected at the communications cabinet. A wall socket on its own does not confirm that the link is active.</p></section>
      <section><h2>A range extender needs good reception where it is placed</h2><p>Without a usable wired link, a wireless range extender is one option to assess. It must sit where the existing Wi-Fi signal is still good enough to relay. Placing it inside the area with no usable signal does not solve the source problem.</p></section>
      <section><h2>Details to check before choosing equipment</h2><ul class="knowledge-list"><li>The exact room and working position.</li><li>Whether a network outlet exists and is active.</li><li>The router or network equipment currently in use.</li><li>Whether the requirement is video calls, streaming, gaming or general browsing.</li></ul></section>`,
    related: ['network-outlets', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-network-outlets', translationKey: 'network-outlets', path: 'en/knowledge/network/network-outlets', lang: 'en', category: 'network', journeys: ['Building and renovating'],
    title: 'Where should network outlets go when you are building a home?',
    meta: 'Plan network outlets from the communications cabinet to desks, televisions, gaming areas and wired access points before the electrical plan closes.',
    summary: 'Start at the communications cabinet and mark fixed furniture, desks, televisions and gaming positions. Distinguish between an outlet for a wired device and cabling for an access point.',
    aliases: ['network points in a new house', 'ethernet outlet by desk', 'wifi access point wiring'],
    hebrewPath: '/knowledge/network/network-outlets/', serviceUrl: '/en/#services', cta: 'Send the room plan for a network review',
    standaloneQuestion: 'Where should a network outlet go in a room used as an office?',
    standaloneAnswer: 'Mark the desk and fixed computer position on the furniture plan. Place the network outlet where a device can connect by cable without crossing the room, and decide separately whether the room also needs cabling for a wireless access point.',
    body: `
      <section><h2>Begin with the communications cabinet</h2><p>Confirm where the incoming service and network equipment will sit, how much cabinet space is available and where power is provided. The room outlets and access-point cables return to this location.</p></section>
      <section><h2>Use the furniture plan, not only the room names</h2><p>Mark the desk and fixed computer position on the furniture plan. Place the network outlet where a device can connect by cable without crossing the room, and decide separately whether the room also needs cabling for a wireless access point.</p></section>
      <section><h2>Fixed devices and Wi-Fi access points have different roles</h2><p>A television, desktop computer or game console can use a nearby wired outlet. An access point also needs a network cable at its planned position so it can provide wireless coverage to the area.</p></section>
      <section><h2>Mark these locations before meeting the electrician</h2><ul class="knowledge-list"><li>Work desks and fixed computers.</li><li>Televisions, media units and game consoles.</li><li>Ceiling or wall positions for access points.</li><li>The communications cabinet and any secondary cabinet.</li></ul></section>`,
    related: ['network-safe-room', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-intercom-private-gate', translationKey: 'intercom-private-gate', path: 'en/knowledge/intercom/private-gate', lang: 'en', category: 'intercom', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How do you choose a gate intercom you can answer from home and from your phone?',
    meta: 'Plan a private-gate intercom by checking the route to the gate, indoor screens, phone answering and the required manual operation.',
    summary: 'Check what infrastructure reaches the gate, where indoor screens should go and who should answer by phone. Manual opening on Shabbat depends on the gate, lock and selected system.',
    aliases: ['intercom for private gate', 'open gate from phone', 'manual gate opening on Shabbat'],
    hebrewPath: '/knowledge/intercom/private-gate/', serviceUrl: '/en/intercom/', cta: 'Discuss the entrance and gate',
    standaloneQuestion: 'Can the gate be opened manually on Shabbat?',
    standaloneAnswer: 'Manual opening on Shabbat depends on the gate, locking mechanism and the specific intercom system. Define the action the household needs, then check the gate and selected model before relying on it.',
    body: `
      <section><h2>Start with the route to the gate</h2><p>Check whether a network cable or conduit already reaches the gate, where it returns inside the property and where equipment can be powered and protected.</p></section>
      <section><h2>Decide where calls should be answered</h2><p>List the useful answering points: a screen near the entrance, another screen by a bedroom or a phone. A combination may be possible, but compatibility depends on the selected system and its network connection.</p></section>
      <section><h2>Manual opening on Shabbat requires a specific check</h2><p>Manual opening on Shabbat depends on the gate, locking mechanism and the specific intercom system. Define the action the household needs, then check the gate and selected model before relying on it.</p></section>
      <section><h2>Information that helps the first assessment</h2><ul class="knowledge-list"><li>Photographs of the gate, lock and existing panel.</li><li>Known conduit or cable routes.</li><li>The indoor points where the household wants to answer.</li><li>Any required phone or manual operation.</li></ul></section>`,
    related: ['intercom-apartment', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-intercom-apartment', translationKey: 'intercom-apartment', path: 'en/knowledge/intercom/apartment-upgrade', lang: 'en', category: 'intercom', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'Must an apartment building replace all its wiring to upgrade to video intercom?',
    meta: 'Assess an apartment-building intercom upgrade by identifying the existing system and cable before comparing two-wire video and IP options.',
    summary: 'Not always. Identify the current system and cable first. A two-wire video system may reuse suitable wiring, while an IP intercom requires compatible network and PoE equipment.',
    aliases: ['upgrade old building intercom', 'two wire video intercom', 'does video intercom need new wiring'],
    hebrewPath: '/knowledge/intercom/apartment-upgrade/', serviceUrl: '/en/intercom/', cta: 'Arrange an intercom upgrade assessment for the building',
    standaloneQuestion: 'Does video intercom require new wiring to every apartment?',
    standaloneAnswer: 'Not always. A two-wire video system may be able to reuse suitable existing wiring, but the cable type, condition, length and system layout must be checked before deciding.',
    body: `
      <section><h2>Identify what is installed now</h2><p>If the model is unknown, describe what happens when someone calls: does it ring a telephone, an intercom handset or a screen? Then check the actual cable and where it runs.</p></section>
      <section><h2>A two-wire system may reuse suitable cable</h2><p>Not always. A two-wire video system may be able to reuse suitable existing wiring, but the cable type, condition, length and system layout must be checked before deciding.</p></section>
      <section><h2>What PoE means in an IP intercom</h2><p>In an IP intercom that supports PoE, a compatible network cable and power-sourcing device carry both data and power to the unit. This does not mean every old cable is suitable or every unit supports PoE.</p></section>
      <section><h2>What the building committee should prepare</h2><ul class="knowledge-list"><li>A photograph of the entrance panel and a typical apartment unit.</li><li>The manufacturer and model if visible.</li><li>The number of apartments and entrances.</li><li>Existing faults and the required features, such as video or phone answering.</li></ul></section>`,
    related: ['intercom-private-gate'], sources: [{ label: 'Hikvision: IP and two-wire intercom overview', url: 'https://www.hikvision.com/content/dam/hikvision/usa/marketing/materials/brochures/21-intercom-brochure.pdf' }], disclaimer,
  },
  {
    id: 'en-audio-home', translationKey: 'audio-home', path: 'en/knowledge/audio/home-audio', lang: 'en', category: 'audio', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'Want music in the living room and on the terrace? What should be prepared before the ceiling closes?',
    meta: 'Plan home audio before closing a ceiling, including listening areas, speakers, subwoofer position, volume control and independent sources.',
    summary: 'Mark where people sit and where music should be heard. Separate volume control can lower one zone, while different music at the same time requires independent sources.',
    aliases: ['home audio before plasterboard', 'speakers in living room and terrace', 'different music in two zones'],
    hebrewPath: '/knowledge/audio/home-audio/', serviceUrl: '/en/#services', cta: 'Coordinate the audio layout before the ceiling closes',
    standaloneQuestion: 'If I can change the terrace volume, can I also play a different song there?',
    standaloneAnswer: 'Playing different music in the living room and terrace at the same time requires an independent source for each zone. If the same music plays in both and you only want to lower the terrace, separate volume control is enough.',
    body: `
      <section><h2>Map the listening positions</h2><p>Mark the living room, terrace and other rooms according to where people sit and how each area is used. Speaker position depends on the listeners, furniture, available ceiling depth and cable route.</p></section>
      <section><h2>Separate volume and separate music are different features</h2><p>Playing different music in the living room and terrace at the same time requires an independent source for each zone. If the same music plays in both and you only want to lower the terrace, separate volume control is enough.</p></section>
      <section><h2>What to coordinate before closing the ceiling</h2><ul class="knowledge-list"><li>Speaker positions in relation to the seating.</li><li>Available depth and a cable route for every speaker.</li><li>Equipment, power and ventilation locations.</li><li>Exposure to water and weather on the terrace.</li></ul></section>
      <section><h2>The subwoofer position is a separate decision</h2><p>If the living room will be used for home cinema, mark a possible subwoofer position beside the furniture and equipment. Its position is not determined automatically by the ceiling speakers.</p></section>`,
    related: ['audio-business', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-audio-meeting', translationKey: 'audio-meeting', path: 'en/knowledge/audio/meeting-room', lang: 'en', category: 'audio', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How do you plan a meeting room so remote participants can hear everyone?',
    meta: 'Plan a video meeting room around the seating layout, table connections, microphone, screen and existing speakers.',
    summary: 'Start with the seating positions. A socket in the centre of the table does not guarantee microphone compatibility; identify the connection and check it against the planned system.',
    aliases: ['zoom microphone for meeting room', 'meeting room audio', 'table socket for microphone'],
    hebrewPath: '/knowledge/audio/meeting-room/', serviceUrl: '/en/#services', cta: 'Discuss the meeting room layout',
    standaloneQuestion: 'There is a socket in the centre of the table. Will it work for a video-call microphone?',
    standaloneAnswer: 'The presence of a socket is not enough. Identify whether it is network, telephone, power or another connection, then check whether it suits the planned microphone and conferencing system.',
    body: `
      <section><h2>Seating determines the microphone requirement</h2><p>Mark where each person sits, the distance to the proposed microphone and whether people also speak from other parts of the room. Without this information, equal pickup from every seat cannot be assumed.</p></section>
      <section><h2>Identify the connection in the table</h2><p>The presence of a socket is not enough. Identify whether it is network, telephone, power or another connection, then check whether it suits the planned microphone and conferencing system.</p></section>
      <section><h2>Check what is already installed</h2><p>A screen, speakers, camera and room computer can work together only when their connections and systems are compatible. Record the models and connections and define how users should start a call, share a screen and control volume.</p></section>
      <section><h2>Information to bring to the discussion</h2><ul class="knowledge-list"><li>Room and table dimensions and the usual number of participants.</li><li>Photographs of table connections and existing equipment.</li><li>The conferencing platforms in use.</li><li>The current problem: who cannot be heard, when echo occurs and what is missing from the image.</li></ul></section>`,
    related: ['audio-business', 'network-outlets'], sources: [], disclaimer,
  },
  {
    id: 'en-audio-business', translationKey: 'audio-business', path: 'en/knowledge/audio/business-zones', lang: 'en', category: 'audio', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How do you play music indoors and outdoors at a business with separate volume control?',
    meta: 'Plan business audio zones by volume control, sources, seating, acoustics and the exposure of outdoor speakers.',
    summary: 'The same music can play in two zones with separate volume control. Different music at the same time requires independent sources, and outdoor speakers must suit the actual exposure.',
    aliases: ['lower music outside', 'music indoors and outdoors business', 'separate audio zone volume'],
    hebrewPath: '/knowledge/audio/business-zones/', serviceUrl: '/en/#services', cta: 'Plan audio zones for the business',
    standaloneQuestion: 'Can the same song play inside and outside while only the outdoor volume is lowered?',
    standaloneAnswer: 'The same music source can serve indoor and outdoor zones with separate volume control for each one. Different songs at the same time also require an independent source for each zone.',
    body: `
      <section><h2>Start with the result required in each zone</h2><p>The same music source can serve indoor and outdoor zones with separate volume control for each one. Different songs at the same time also require an independent source for each zone.</p></section>
      <section><h2>Seating and acoustics affect the choice</h2><p>Mark where customers and staff sit and where comfortable conversation matters. Speaker size and quantity depend on the room shape, background noise, height, distances and the sound level required.</p></section>
      <section><h2>Outdoor equipment must suit the actual exposure</h2><p>Check direct or indirect exposure to water, sun and dust and the intended mounting method. Confirm the selected model’s specification for that position rather than relying on a general “outdoor speaker” label.</p></section>
      <section><h2>Four decisions before choosing equipment</h2><ol class="knowledge-steps"><li>How many zones need separate control.</li><li>Whether the zones use the same source or different sources.</li><li>Where people sit and what volume is comfortable.</li><li>Where equipment will sit and how speaker cables will run.</li></ol></section>`,
    related: ['audio-home', 'audio-meeting', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-before-closing-walls', translationKey: 'before-closing-walls', path: 'en/knowledge/before-closing-walls', lang: 'en', category: null, journeys: ['Building and renovating'],
    title: 'Building or renovating? What should be prepared before walls and ceilings close?',
    meta: 'A printable checklist for cameras, alarms, networking, intercom, smart home and audio before walls and ceilings close.',
    summary: 'A printable preparation list for the gate, garden, safe room, living room, terrace and lighting plan, with the stage at which each decision should be coordinated.',
    aliases: ['what to prepare before plaster', 'home technology renovation checklist', 'coordinate with electrician before walls close'],
    hebrewPath: '/knowledge/before-closing-walls/', serviceUrl: '/en/#contact', cta: 'Send the plan for early coordination',
    standaloneQuestion: 'What should be marked for the safe room before meeting the electrician?',
    standaloneAnswer: 'Mark the desk position and decide whether the room needs an outlet for the computer, cabling for an access point or both.',
    printable: true,
    body: `
      <section><h2>How to use this checklist</h2><p>Review every row with the floor plan. On the printed copy, fill in “Our decision” and “Coordinate with”. Each link opens the full guide for that decision.</p></section>
      <section class="print-checklist" aria-labelledby="checklist-title"><div class="checklist-toolbar"><h2 id="checklist-title">Preparation checklist</h2><button type="button" class="btn btn--outline" data-print-checklist>Print checklist</button></div><table class="knowledge-table checklist-table"><thead><tr><th>Area</th><th>When to decide</th><th>Decision to record</th><th>Our decision</th><th>Coordinate with</th></tr></thead><tbody>
      <tr><th>Gate and entrance</th><td>Before fixing the conduit route to the gate</td><td>Mark what you need to see and where you want to answer and open the gate. <a href="/en/knowledge/cameras/coverage/">Camera coverage</a> · <a href="/en/knowledge/intercom/private-gate/">Gate intercom</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Windows and garden</th><td>Before choosing detector and camera positions</td><td>Mark which areas need a view or alert and which windows remain open. <a href="/en/knowledge/alarms/pets/">Alarms and pets</a> · <a href="/en/knowledge/cameras/coverage/">Night images</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Office and safe room</th><td>Before approving network points with the electrician</td><td>Mark the desk position and decide whether the room needs an outlet for the computer, cabling for an access point or both. <a href="/en/knowledge/network/network-outlets/">Network outlets</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Living room and children’s rooms</th><td>Before fixing network outlet positions</td><td>Mark televisions, consoles and fixed work positions so a wired device has a nearby outlet. <a href="/en/knowledge/network/network-outlets/">Wired positions</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Terrace and living-room ceiling</th><td>Before closing the plasterboard ceiling</td><td>Mark listening positions, speaker types and whether zones need separate volume or independent sources. <a href="/en/knowledge/audio/home-audio/">Home audio planning</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Lighting and shutters</th><td>Before finishing coordination with the electrician</td><td>List the actions required in an away or Shabbat scene and who will coordinate the layout. <a href="/en/knowledge/smart-home/planning-scenes/">Scenes and electrical plan</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      </tbody></table></section>
      <section><h2>Check three decisions across the plan</h2><p>If the renovation includes a gate camera, internet in the safe room and music on the terrace, the plan should record three clear decisions: what the camera must show, which network point the safe room needs, and which speakers and audio sources must be prepared before the ceiling closes.</p></section>`,
    related: ['cameras-coverage', 'network-outlets', 'audio-home', 'smart-planning-scenes'], sources: [], disclaimer,
  },
];
