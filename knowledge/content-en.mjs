export const englishCategories = [
  { id: 'cameras', path: 'cameras', name: 'Security cameras', description: 'Work out what each camera needs to show, which cable routes are possible and what to compare in a quote.', serviceUrl: '/en/security-cameras/' },
  { id: 'alarms', path: 'alarms', name: 'Alarms and detection', description: 'Plan an alarm around your doors, windows, pets and daily routine, including who should receive each alert.', serviceUrl: '/en/alarm-systems/' },
  { id: 'smart-home', path: 'smart-home', name: 'Smart home', description: 'Choose between wired and wireless control, then turn your daily routines into a clear plan for the electrician.', serviceUrl: '/en/smart-home/' },
  { id: 'network', path: 'network', name: 'Home networking and Wi-Fi', description: 'Plan wired outlets and Wi-Fi access points for a new home, or find the cause of weak coverage in an existing one.', serviceUrl: '/en/#services' },
  { id: 'intercom', path: 'intercom', name: 'Intercom and access control', description: 'Plan a new gate intercom or check whether an older building system can be upgraded without replacing every cable.', serviceUrl: '/en/intercom/' },
  { id: 'audio', path: 'audio', name: 'Audio and multimedia', description: 'Plan speakers, listening zones, volume controls, sources and cabling before the ceiling is closed.', serviceUrl: '/en/#services' },
];

const disclaimer = 'These guides are based on our professional experience and provide general direction. Your property and equipment still need to be checked before a system can be recommended. If you are unsure, contact us before changing any equipment or wiring.';

export const englishArticles = [
  {
    id: 'en-cameras-existing-home', translationKey: 'cameras-existing-home', path: 'en/knowledge/cameras/existing-home', lang: 'en', category: 'cameras', journeys: ['Building and renovating', 'Existing system'],
    title: 'Can cameras be installed in a finished home without visible cables?',
    meta: 'Find out when existing conduits or cables can help hide a camera installation, what to photograph and when an on-site visit is needed.',
    summary: 'An existing conduit, cable or hidden route may be reusable. If there is no suitable route and you do not want drilling or surface trunking, you may need to choose a different camera position.',
    aliases: ['cameras without chasing walls', 'security cameras without visible cables', 'camera installation in a finished house'],
    hebrewPath: '/knowledge/cameras/existing-home/', serviceUrl: '/en/security-cameras/', cta: 'Check possible camera routes in your home',
    standaloneQuestion: 'Can a camera be installed without visible trunking?',
    standaloneAnswer: 'Sometimes an existing conduit, usable cable or hidden route can reach the camera position. If no such route exists and you do not want drilling or surface trunking, you may need to choose a different position.',
    body: `
      <section><h2>First, say what you want to avoid</h2><p>Sometimes an existing conduit, usable cable or hidden route can reach the camera position. If no such route exists and you do not want drilling or surface trunking, you may need to choose a different position.</p><p>Tell the installer what concerns you: drilling, a channel fixed to the wall, a visible cable or damage to the finish. Each restriction changes the routes worth checking.</p></section>
      <section><h2>Send photos before the first conversation</h2><ul class="knowledge-list"><li>Photograph the area you want to see from the proposed camera position.</li><li>Show the wall or ceiling route back to the communications cabinet or recorder.</li><li>Include nearby network outlets, communications boxes or conduits if you know they are active.</li><li>For a route between the house and garden, show both sides of the wall.</li></ul><p>Photos help identify the next questions. They cannot show whether a conduit is clear, whether a cable works or whether another cable will fit.</p></section>
      <section><h2>When an on-site visit is needed</h2><p>A visit is useful when the conduit route is unclear, the cable must cross floors, the route needs to be hidden in joinery or a ceiling, or the work needs to be coordinated with an electrician or contractor. The visit also covers camera height, lighting, weather exposure and future access for maintenance.</p></section>
      <section><h2>Wireless cameras still need infrastructure</h2><p>A camera that sends data wirelessly will usually still need power and a stable connection at its final position. Wireless is one option to check, not an automatic answer wherever a network cable is unwanted.</p></section>`,
    related: ['cameras-coverage', 'cameras-installation-cost'], sources: [], disclaimer,
  },
  {
    id: 'en-cameras-coverage', translationKey: 'cameras-coverage', path: 'en/knowledge/cameras/coverage', lang: 'en', category: 'cameras', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How many cameras do you need, and what will they show at night?',
    meta: 'Plan camera coverage for each entrance, garden and parking area, including the lighting, distance and angle that affect night images.',
    summary: 'Start with what you need to see in each area, not with a camera count. Colour and detail at night depend on the actual lighting, distance, angle and camera model.',
    aliases: ['how many security cameras', 'colour cameras at night', 'camera coverage for a house'],
    hebrewPath: '/knowledge/cameras/coverage/', serviceUrl: '/en/security-cameras/', cta: 'Plan camera coverage for your property',
    standaloneQuestion: 'Will I be able to see my dog in colour at night?',
    standaloneAnswer: 'Whether you see colour at night depends on the light in that area, the distance and angle to the subject, and the camera model. Check the real lighting or plan a suitable light source before relying on a colour image.',
    body: `
      <section><h2>Give every camera a job</h2><p>Decide what you need to know at each point. Do you need to see who is at the gate, whether a vehicle entered, what moved in the garden or whether a parcel is still by the door? Each question calls for a different angle, distance and level of detail.</p><div class="knowledge-example"><strong>Example:</strong> A wide view may show that the dog is in the garden but not what it is carrying. If that detail matters, the distance and angle need to be planned around it.</div></section>
      <section><h2>Check night images area by area</h2><p>Whether you see colour at night depends on the light in that area, the distance and angle to the subject, and the camera model. Check the real lighting or plan a suitable light source before relying on a colour image.</p><p>A bright light can also hide detail when it shines into the camera or sits behind a person at the gate. Mark the direction of the light as well as the camera position.</p></section>
      <section><h2>Make a simple coverage map</h2><table class="knowledge-table"><thead><tr><th>Area</th><th>What you need to know</th><th>When it matters</th></tr></thead><tbody><tr><td>Gate</td><td>Who is at the entrance</td><td>Day and night</td></tr><tr><td>Parking</td><td>Which vehicles enter or leave</td><td>At all hours</td></tr><tr><td>Garden</td><td>Whether a person or animal is moving there</td><td>Based on the household routine</td></tr></tbody></table><p>This map does not choose the model or the number of cameras. It gives each proposed camera a clear purpose.</p></section>
      <section><h2>What affects the number of cameras</h2><ul class="knowledge-list"><li>How many entrances and areas need their own angle.</li><li>Whether you need an overview, a recognisable person or a small detail.</li><li>Plants, walls, sunlight, street lighting and distance.</li><li>Whether the cable route and future maintenance are practical.</li></ul></section>`,
    related: ['cameras-existing-home', 'cameras-installation-cost', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-cameras-installation-cost', translationKey: 'cameras-installation-cost', path: 'en/knowledge/cameras/installation-cost', lang: 'en', category: 'cameras', journeys: ['Choosing and upgrading'],
    title: 'What should a security camera installation quote include?',
    meta: 'Compare camera installation quotes by camera type and quantity, recorder, storage, cabling, accessories, installation and setup.',
    summary: 'A clear quote lists the cameras, recorder, storage, cabling, accessories and installation work. The final price depends on the coverage and cable routes at the property.',
    aliases: ['security camera installation cost', 'what is included in a CCTV quote', 'camera estimate for a house'],
    hebrewPath: '/knowledge/cameras/installation-cost/', serviceUrl: '/en/security-cameras/', cta: 'Request an estimate for your property',
    standaloneQuestion: 'What is included in an installer’s estimate?',
    standaloneAnswer: 'A camera installation quote should list the number and type of cameras, recorder and storage, power or network equipment, cabling, installation and setup. The final price depends on the coverage and cable routes at the property.',
    body: `
      <section><h2>Check what the quote includes</h2><p>A camera installation quote should list the number and type of cameras, recorder and storage, power or network equipment, cabling, installation and setup. The final price depends on the coverage and cable routes at the property.</p><p>Two quotes with the same number of cameras may still cover different image quality, recording time and infrastructure work.</p></section>
      <section><h2>Compare quotes side by side</h2><table class="knowledge-table"><thead><tr><th>Compare</th><th>Quote A</th><th>Quote B</th></tr></thead><tbody><tr><td>Number and type of cameras</td><td></td><td></td></tr><tr><td>Recorder and storage</td><td></td><td></td></tr><tr><td>Cables, trunking and accessories</td><td></td><td></td></tr><tr><td>Installation, setup and handover</td><td></td><td></td></tr><tr><td>What is not included</td><td></td><td></td></tr></tbody></table></section>
      <section><h2>What changes the installation work</h2><p>A finished home may need careful work around existing finishes. In a new build, conduits and camera points can be coordinated earlier. Height, access, routes between floors and work shared with an electrician all change the scope. Check whether setup, remote viewing and an explanation of the system are included.</p></section>
      <section><h2>What to send for a useful estimate</h2><ul class="knowledge-list"><li>The property type and the current stage of the project.</li><li>The areas you want to see and the detail you need in each one.</li><li>Photos of possible camera positions and cable routes.</li><li>Existing equipment you would like checked for reuse.</li></ul><p>We have not published a general price range because no verified range covers all of these conditions.</p></section>`,
    related: ['cameras-coverage', 'cameras-existing-home'], sources: [], disclaimer,
  },
  {
    id: 'en-alarms-pets', translationKey: 'alarms-pets', path: 'en/knowledge/alarms/pets', lang: 'en', category: 'alarms', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'How do you choose an alarm when a dog roams indoors or a window stays open for a cat?',
    meta: 'Plan a home alarm around pets, open windows and the family routine, with the detector model and installation checked for each area.',
    summary: 'Whether a detector works with a pet depends on its model, position and settings. A window left open needs a separate decision about what you want the alarm to detect.',
    aliases: ['alarm with a dog at home', 'motion detector and pets', 'open window for cat alarm'],
    hebrewPath: '/knowledge/alarms/pets/', serviceUrl: '/en/alarm-systems/', cta: 'Plan an alarm around your family routine',
    standaloneQuestion: 'Will the motion detector trigger when the dog is in the living room?',
    standaloneAnswer: 'The dog’s weight alone is not enough to tell. Whether the detector triggers depends on the model, its height and angle, the furniture and the route the dog takes through the room.',
    body: `
      <section><h2>Start with your family routine</h2><p>The dog’s weight alone is not enough to tell. Whether the detector triggers depends on the model, its height and angle, the furniture and the route the dog takes through the room.</p><p>Describe where the dog sleeps, which rooms it enters at night, whether it climbs onto furniture or stairs, and which areas should stay protected while the family is home.</p></section>
      <section><h2>An open window for a cat is a different question</h2><p>When a window remains open, decide which event matters: opening the window, movement through the opening or motion inside the room. The possible solution depends on the window, the gap and the detectors supported by the system.</p></section>
      <section><h2>Check the model in the planned position</h2><p>A detector sold as pet-friendly still has limits and installation instructions for that model. Furniture, stairs, heat sources and the detector’s view of the room can all affect it.</p></section>
      <section><h2>Answer these questions before choosing equipment</h2><ul class="knowledge-list"><li>Which animals move through each protected area?</li><li>Which windows or doors remain open?</li><li>Which areas should stay protected while people or pets are inside?</li><li>What event do you want reported at each opening?</li></ul></section>`,
    related: ['alarms-home-israel', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-alarms-home-israel', translationKey: 'alarms-home-israel', path: 'en/knowledge/alarms/home-in-israel', lang: 'en', category: 'alarms', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'What happens if there is a break-in or water alert at your home in Israel while you are abroad?',
    meta: 'How a break-in or water alert travels from your home in Israel to the right person, and why you still need someone who can respond locally.',
    summary: 'The system needs the right sensor, an active control panel and a working way to send the alert. The right person must also be set up to receive it. An alert does not provide an on-site response.',
    aliases: ['alarm at my home in israel while abroad', 'water leak alert overseas', 'who checks my house when i am abroad'],
    hebrewPath: '/knowledge/alarms/home-in-israel/', serviceUrl: '/en/alarm-systems/', cta: 'Plan security for a home that may be empty',
    standaloneQuestion: 'How will a water alert reach me while I am abroad?',
    standaloneAnswer: 'The system needs a suitable water sensor, an active control panel and a working way to send the alert. You also need to set the right person as a recipient. The alert will not stop the water, so decide who can reach the property or shut off the supply.',
    body: `
      <section><h2>How the alert reaches someone who can act</h2><ol class="knowledge-steps"><li><strong>A sensor detects an event.</strong> A door, motion or water sensor reports the event it was designed to detect.</li><li><strong>The control panel processes the signal.</strong> What happens next depends on the equipment and its settings.</li><li><strong>The system sends the alert.</strong> It needs a working communication method supported by the equipment, such as an app, internet connection, cellular connection or another service.</li><li><strong>The right person receives it.</strong> The homeowner, a relative, a neighbour or a service provider needs to be set up to receive the alert and know what to do next.</li></ol></section>
      <section><h2>A water alert does not stop the leak</h2><p>The system needs a suitable water sensor, an active control panel and a working way to send the alert. You also need to set the right person as a recipient. The alert will not stop the water, so decide who can reach the property or shut off the supply.</p><p>If you want a valve to close automatically, the valve, plumbing and control system need a separate assessment.</p></section>
      <section><h2>What can prevent or delay an alert</h2><ul class="knowledge-list"><li>A power cut and the backup available to the panel and communication equipment.</li><li>An internet outage or weak cellular service, where the system uses one of those methods.</li><li>App permissions and the people or phone numbers set to receive alerts.</li><li>The mode in which the alarm was left.</li><li>Whether someone with a key can check the property.</li></ul></section>
      <section><h2>Check the system before you travel</h2><p>Confirm who receives each alert, that the system can send it and that your local contact knows the difference between an alarm and a fault. Do not change wiring or settings just before a trip unless the whole system is checked afterwards.</p></section>`,
    related: ['alarms-pets'], sources: [], disclaimer,
  },
  {
    id: 'en-smart-wired-wireless', translationKey: 'smart-wired-wireless', path: 'en/knowledge/smart-home/wired-or-wireless', lang: 'en', category: 'smart-home', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'Wired or wireless smart home: which suits your property?',
    meta: 'Compare wired and wireless smart-home systems by project stage, existing wiring, property size, number of floors and future plans.',
    summary: 'A new build can include wired controls from the start. In a finished home, a wireless system may let you add controls gradually, if the wiring and coverage are suitable.',
    aliases: ['wired vs wireless smart home', 'smart home for existing house', 'home automation in a large house'],
    hebrewPath: '/knowledge/smart-home/wired-or-wireless/', serviceUrl: '/en/smart-home/', cta: 'Choose an approach for your property',
    standaloneQuestion: 'Is a wireless smart home suitable for a large multi-storey house?',
    standaloneAnswer: 'The wireless smart-home system must reach every control point reliably. The layout, the selected system and the actual coverage decide whether extra equipment is needed to extend its range.',
    body: `
      <section><h2>Your project stage changes the options</h2><p>During construction or a major renovation, wired communication between the system components can be planned with the electrical work. In a finished home, a wireless control system may let you add controls without running a communication cable to every switch.</p></section>
      <section><h2>Wireless controls still use wiring</h2><p>A wireless smart switch may still use the existing electrical wiring to operate the light, shutter or other load. Compatibility depends on the circuit, the available conductors and the selected device. Check the wiring before choosing a product.</p></section>
      <section><h2>Check coverage in large or multi-storey homes</h2><p>The wireless smart-home system must reach every control point reliably. The layout, the selected system and the actual coverage decide whether extra equipment is needed to extend its range. The name and purpose of that equipment vary by manufacturer.</p></section>
      <section><h2>Questions to ask before you choose</h2><ul class="knowledge-list"><li>Can the electrical plan still be changed?</li><li>Which lights, circuits and shutters should be controlled now?</li><li>What might you add later?</li><li>How many floors and control points need to communicate?</li><li>Which controls should still work manually?</li></ul></section>`,
    related: ['smart-planning-scenes', 'before-closing-walls'], sources: [{ label: 'KNX: wired and wireless communication', url: 'https://knx.org/news/knx-rf-multi-next-generation-knx-rf-standard' }, { label: 'Lutron Caséta system range', url: 'https://support.lutron.com/us/en/product/casetawireless/article/product-selection/what-is-the-range-of-a-caseta-system' }], disclaimer,
  },
  {
    id: 'en-smart-planning-scenes', translationKey: 'smart-planning-scenes', path: 'en/knowledge/smart-home/planning-scenes', lang: 'en', category: 'smart-home', journeys: ['Building and renovating'],
    title: 'How do you turn an away or Shabbat scene into a plan the electrician can build?',
    meta: 'Turn lighting, shutter, air-conditioning and water-heater routines into a smart-home plan that can be checked with the electrician.',
    summary: 'You decide what should happen in an away or Shabbat scene. The installer checks what the system supports, marks the devices and coordinates the electrical preparation.',
    aliases: ['away scene smart home', 'Shabbat smart home planning', 'smart home plan for electrician'],
    hebrewPath: '/knowledge/smart-home/planning-scenes/', serviceUrl: '/en/smart-home/', cta: 'Send the electrical plan for an initial review',
    standaloneQuestion: 'Who decides what turns off when we leave, and who coordinates the preparation?',
    standaloneAnswer: 'Your household decides which lights, shutters and appliances belong in the away scene. The installer checks what the proposed system supports, marks the devices on the electrical plan and coordinates the relevant preparation with the electrician.',
    body: `
      <section><h2>You decide what the scene should do</h2><p>Your household decides which lights, shutters and appliances belong in the away scene. The installer checks what the proposed system supports, marks the devices on the electrical plan and coordinates the relevant preparation with the electrician.</p></section>
      <section><h2>Write down your Shabbat routine first</h2><p>List what should happen, at what times and in which rooms. Then check which actions the selected system and appliances support. Do not assume every device can be scheduled in the same way.</p></section>
      <section><h2>Mark each control point on the plan</h2><p>Mark the switches, shutters, lighting circuits, air-conditioning controls and water heater you may want to include. Note where manual control is still needed and who needs to use it.</p></section>
      <section><h2>Give the electrician these details</h2><ul class="knowledge-list"><li>The proposed device and control-point locations.</li><li>The circuits or shutters assigned to each control.</li><li>Any cabinet space, power or communication preparation.</li><li>Which work belongs to the electrician and which belongs to the smart-home installer.</li></ul></section>`,
    related: ['smart-wired-wireless', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-network-safe-room', translationKey: 'network-safe-room', path: 'en/knowledge/network/safe-room-wifi', lang: 'en', category: 'network', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'Wi-Fi works in the living room, but video calls freeze in the safe room. What can you do?',
    meta: 'Understand the difference between a wired access point and a wireless range extender when Wi-Fi is weak in an Israeli safe room, or mamad.',
    summary: 'If the safe room has an active network outlet, a wired access point can provide Wi-Fi in the room. Without one, a range extender still needs a position with good reception from the existing network.',
    aliases: ['wifi in mamad', 'video calls freeze in safe room', 'access point vs range extender'],
    hebrewPath: '/knowledge/network/safe-room-wifi/', serviceUrl: '/en/#services', cta: 'Improve Wi-Fi in the safe room',
    standaloneQuestion: 'There is a network outlet in the safe room. What does it allow?',
    standaloneAnswer: 'If the safe room, or mamad, has an active network outlet connected to the home network, you can connect a wired access point there to provide Wi-Fi in the room.',
    body: `
      <section><h2>Find where the connection starts to fail</h2><p>Note where the call freezes and whether the problem affects Wi-Fi only or also a device connected by cable. This helps separate weak Wi-Fi coverage from a wider internet or home-network problem.</p></section>
      <section><h2>An active network outlet can support an access point</h2><p>If the safe room, or mamad, has an active network outlet connected to the home network, you can connect a wired access point there to provide Wi-Fi in the room.</p><p>The outlet must also be connected at the communications cabinet. A socket in the wall does not prove that the link is active.</p></section>
      <section><h2>A range extender needs a good signal</h2><p>If there is no usable wired link, a wireless range extender is one option to check. It must be placed where the existing Wi-Fi signal is still strong enough to relay. Putting it inside the dead zone does not fix the source problem.</p></section>
      <section><h2>Check these details before choosing equipment</h2><ul class="knowledge-list"><li>The exact room and working position.</li><li>Whether a network outlet exists and is active.</li><li>The router or network equipment already in use.</li><li>Whether you need the connection for video calls, streaming, gaming or general browsing.</li></ul></section>`,
    related: ['network-outlets', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-network-outlets', translationKey: 'network-outlets', path: 'en/knowledge/network/network-outlets', lang: 'en', category: 'network', journeys: ['Building and renovating'],
    title: 'Where should network outlets go when you are building a home?',
    meta: 'Plan network outlets for desks, televisions, gaming areas and Wi-Fi access points before the electrical plan is final.',
    summary: 'Start at the communications cabinet, then mark desks, televisions and gaming positions on the furniture plan. A wired device and a Wi-Fi access point may need different cable positions.',
    aliases: ['network points in a new house', 'ethernet outlet by desk', 'wifi access point wiring'],
    hebrewPath: '/knowledge/network/network-outlets/', serviceUrl: '/en/#services', cta: 'Review the network plan for your rooms',
    standaloneQuestion: 'Where should a network outlet go in a room used as an office?',
    standaloneAnswer: 'Mark the desk and computer on the furniture plan. Put the network outlet where the computer can connect without a cable crossing the room. Then decide whether the room also needs a separate cable for a Wi-Fi access point.',
    body: `
      <section><h2>Start at the communications cabinet</h2><p>Confirm where the internet connection and network equipment will sit, how much space the cabinet has and where power is available. The room outlets and access-point cables return to this location.</p></section>
      <section><h2>Mark the furniture, not just the room names</h2><p>Mark the desk and computer on the furniture plan. Put the network outlet where the computer can connect without a cable crossing the room. Then decide whether the room also needs a separate cable for a Wi-Fi access point.</p></section>
      <section><h2>Plan separately for wired devices and Wi-Fi</h2><p>A television, desktop computer or game console can use a nearby network outlet. A Wi-Fi access point also needs a network cable at its planned position so it can serve the room.</p></section>
      <section><h2>Mark these points before meeting the electrician</h2><ul class="knowledge-list"><li>Desks and fixed computers.</li><li>Televisions, media units and game consoles.</li><li>Ceiling or wall positions for Wi-Fi access points.</li><li>The main communications cabinet and any secondary cabinet.</li></ul></section>`,
    related: ['network-safe-room', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-intercom-private-gate', translationKey: 'intercom-private-gate', path: 'en/knowledge/intercom/private-gate', lang: 'en', category: 'intercom', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How do you choose a gate intercom you can answer from home and from your phone?',
    meta: 'Plan a private-gate intercom by checking the cable route, indoor screens, phone access and any manual opening needed on Shabbat.',
    summary: 'Check which cables or conduits reach the gate, where you want indoor screens and who should answer by phone. Manual opening on Shabbat depends on the gate, lock and selected system.',
    aliases: ['intercom for private gate', 'open gate from phone', 'manual gate opening on Shabbat'],
    hebrewPath: '/knowledge/intercom/private-gate/', serviceUrl: '/en/intercom/', cta: 'Plan the intercom for your gate',
    standaloneQuestion: 'Can the gate be opened manually on Shabbat?',
    standaloneAnswer: 'Manual opening on Shabbat depends on the gate, the lock and the intercom system. First define how the household wants to open the gate, then check that the gate and selected model support it.',
    body: `
      <section><h2>Check what reaches the gate</h2><p>Find out whether a network cable or conduit already reaches the gate, where the route returns inside the property, and where the power supply and other equipment can be installed.</p></section>
      <section><h2>Choose where you want to answer</h2><p>You may want a screen by the entrance, another screen near a bedroom, phone access or a combination. The selected system, network connection and user permissions decide which options can work together.</p></section>
      <section><h2>Check Shabbat use before choosing a model</h2><p>Manual opening on Shabbat depends on the gate, the lock and the intercom system. First define how the household wants to open the gate, then check that the gate and selected model support it. A request to disable a feature must also be checked against the chosen model.</p><p>This is a technical check, not a halachic ruling or a general promise that every system will be suitable.</p></section>
      <section><h2>Send these details for the first check</h2><ul class="knowledge-list"><li>Photos of the gate, lock and existing panel.</li><li>Any known conduit or cable routes.</li><li>The places inside the home where you want to answer.</li><li>Any phone access or manual opening you need.</li></ul></section>`,
    related: ['intercom-apartment', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-intercom-apartment', translationKey: 'intercom-apartment', path: 'en/knowledge/intercom/apartment-upgrade', lang: 'en', category: 'intercom', journeys: ['Choosing and upgrading', 'Existing system'],
    title: 'Must an apartment building replace all its wiring to upgrade to video intercom?',
    meta: 'Check whether an apartment-building intercom can be upgraded by identifying the current system and wiring before comparing two-wire and IP options.',
    summary: 'Not always. A two-wire video system may reuse suitable wiring. An IP intercom needs compatible network cabling and PoE equipment, which carries power and data over the same cable.',
    aliases: ['upgrade old building intercom', 'two wire video intercom', 'does video intercom need new wiring'],
    hebrewPath: '/knowledge/intercom/apartment-upgrade/', serviceUrl: '/en/intercom/', cta: 'Check the building before planning an upgrade',
    standaloneQuestion: 'Does video intercom require new wiring to every apartment?',
    standaloneAnswer: 'Not every upgrade needs new wiring. A two-wire video system may reuse suitable existing cable, but its type, condition, length and layout must be checked first.',
    body: `
      <section><h2>Identify the system already in the building</h2><p>If no one knows the model, describe what happens when a visitor calls. Does the call ring a telephone, an intercom handset or a screen? The next step is to check the actual cable and where it runs.</p></section>
      <section><h2>A two-wire system may reuse suitable wiring</h2><p>Not every upgrade needs new wiring. A two-wire video system may reuse suitable existing cable, but its type, condition, length and layout must be checked first.</p></section>
      <section><h2>PoE carries power and data on one network cable</h2><p>PoE stands for Power over Ethernet. In an IP intercom that supports it, compatible equipment sends both data and electrical power over the network cable. That does not mean every old cable is suitable or every intercom supports PoE.</p></section>
      <section><h2>What the building committee should collect</h2><ul class="knowledge-list"><li>A photo of the entrance panel and a typical unit inside an apartment.</li><li>The manufacturer and model, if visible.</li><li>The number of apartments and entrances.</li><li>Existing faults and the features residents need, such as video or phone access.</li></ul></section>`,
    related: ['intercom-private-gate'], sources: [{ label: 'Hikvision: IP and two-wire intercom overview', url: 'https://www.hikvision.com/content/dam/hikvision/usa/marketing/materials/brochures/21-intercom-brochure.pdf' }], disclaimer,
  },
  {
    id: 'en-audio-home', translationKey: 'audio-home', path: 'en/knowledge/audio/home-audio', lang: 'en', category: 'audio', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'Want music in the living room and on the terrace? What should you plan before closing the ceiling?',
    meta: 'Plan home audio before closing the ceiling, including listening areas, speakers, subwoofer position, volume controls and separate music sources.',
    summary: 'Mark where people will sit and where they want to hear music. Separate volume controls can turn one area down. Playing different music at the same time needs a separate source for each area.',
    aliases: ['home audio before plasterboard', 'speakers in living room and terrace', 'different music in two zones'],
    hebrewPath: '/knowledge/audio/home-audio/', serviceUrl: '/en/#services', cta: 'Plan the audio layout before closing the ceiling',
    standaloneQuestion: 'If I can change the terrace volume, can I also play a different song there?',
    standaloneAnswer: 'Separate volume control lets you turn the terrace down while the same music plays in both areas. To play different music at the same time, each area needs its own source.',
    body: `
      <section><h2>Start with where people will listen</h2><p>Mark the living room, terrace and any other listening areas on the plan. Speaker positions depend on where people sit, the furniture, the available ceiling depth and the cable route.</p></section>
      <section><h2>Separate volume is not the same as separate music</h2><p>Separate volume control lets you turn the terrace down while the same music plays in both areas. To play different music at the same time, each area needs its own source.</p></section>
      <section><h2>Plan these points before closing the ceiling</h2><ul class="knowledge-list"><li>Speaker positions in relation to the seating.</li><li>Enough depth and a cable route for each speaker.</li><li>Space, power and ventilation for the equipment.</li><li>The terrace speakers’ exposure to water and weather.</li></ul></section>
      <section><h2>Choose a separate position for the subwoofer</h2><p>If the living room will also serve as a home cinema, mark a possible subwoofer position beside the furniture and equipment. The ceiling-speaker layout does not determine it.</p></section>`,
    related: ['audio-business', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-audio-meeting', translationKey: 'audio-meeting', path: 'en/knowledge/audio/meeting-room', lang: 'en', category: 'audio', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How do you plan a meeting room so remote participants can hear everyone?',
    meta: 'Plan a video meeting room around the seating layout, table connections, microphone, screen, camera and existing speakers.',
    summary: 'Start with where people sit. A socket in the middle of the table may not suit the microphone, so identify the connection before choosing the system.',
    aliases: ['zoom microphone for meeting room', 'meeting room audio', 'table socket for microphone'],
    hebrewPath: '/knowledge/audio/meeting-room/', serviceUrl: '/en/#services', cta: 'Discuss the meeting room layout',
    standaloneQuestion: 'There is a socket in the centre of the table. Will it work for a video-call microphone?',
    standaloneAnswer: 'A socket alone does not tell you. Check whether it carries network, telephone, power or another connection, then confirm that it suits the planned microphone and video-meeting system.',
    body: `
      <section><h2>Plan around the seating</h2><p>Mark where each person sits, how far they are from the proposed microphone and whether anyone speaks from elsewhere in the room. Without that information, you cannot assume that every seat will be heard equally well.</p></section>
      <section><h2>Identify the connection in the table</h2><p>A socket alone does not tell you. Check whether it carries network, telephone, power or another connection, then confirm that it suits the planned microphone and video-meeting system.</p></section>
      <section><h2>List the equipment already in the room</h2><p>The screen, speakers, camera and room computer need compatible connections. Record the models and available connections, then decide how people should start a call, share a screen and adjust the volume.</p></section>
      <section><h2>Bring these details to the discussion</h2><ul class="knowledge-list"><li>The room and table dimensions and the usual number of participants.</li><li>Photos of the table connections and existing equipment.</li><li>The video-meeting platforms you use.</li><li>The current problem: who cannot be heard, when you hear an echo and what the camera misses.</li></ul></section>`,
    related: ['audio-business', 'network-outlets'], sources: [], disclaimer,
  },
  {
    id: 'en-audio-business', translationKey: 'audio-business', path: 'en/knowledge/audio/business-zones', lang: 'en', category: 'audio', journeys: ['Building and renovating', 'Choosing and upgrading'],
    title: 'How can a business play music inside and outside with separate volume controls?',
    meta: 'Plan business audio zones around separate volume controls, music sources, seating, acoustics and outdoor conditions.',
    summary: 'The same music can play inside and outside at different volumes. Different music at the same time needs a separate source for each area, and outdoor speakers must suit the actual conditions.',
    aliases: ['lower music outside', 'music indoors and outdoors business', 'separate audio zone volume'],
    hebrewPath: '/knowledge/audio/business-zones/', serviceUrl: '/en/#services', cta: 'Plan audio zones for the business',
    standaloneQuestion: 'Can the same song play inside and outside while only the outdoor volume is lowered?',
    standaloneAnswer: 'The same music source can serve the indoor and outdoor areas, with a separate volume control for each one. To play different music at the same time, each area needs its own source.',
    body: `
      <section><h2>Decide what each area should do</h2><p>The same music source can serve the indoor and outdoor areas, with a separate volume control for each one. To play different music at the same time, each area needs its own source.</p></section>
      <section><h2>Plan around the seating and background noise</h2><p>Mark where customers and staff sit and where conversation needs to stay comfortable. Speaker size and quantity depend on the room shape, background noise, height, distance and the volume you need.</p></section>
      <section><h2>Match outdoor speakers to the conditions</h2><p>Check whether the speakers will face direct or indirect water, sun or dust, and how they will be mounted. Check the selected model for that exact position instead of relying on a general “outdoor speaker” label.</p></section>
      <section><h2>Make these four decisions first</h2><ol class="knowledge-steps"><li>How many areas need separate volume control?</li><li>Will they use the same music source or different sources?</li><li>Where do people sit, and what volume feels comfortable there?</li><li>Where will the equipment sit, and how will the speaker cables reach it?</li></ol></section>`,
    related: ['audio-home', 'audio-meeting', 'before-closing-walls'], sources: [], disclaimer,
  },
  {
    id: 'en-before-closing-walls', translationKey: 'before-closing-walls', path: 'en/knowledge/before-closing-walls', lang: 'en', category: null, journeys: ['Building and renovating'],
    title: 'Building or renovating? What should you plan before closing the walls and ceilings?',
    meta: 'Use this printable checklist to plan cameras, alarms, networking, intercom, smart home and audio before walls and ceilings are closed.',
    summary: 'Use this printable checklist to record decisions for the gate, garden, safe room, living room, terrace and lighting plan, and when each one needs to be coordinated.',
    aliases: ['what to prepare before plaster', 'home technology renovation checklist', 'coordinate with electrician before walls close'],
    hebrewPath: '/knowledge/before-closing-walls/', serviceUrl: '/en/#contact', cta: 'Review the plan before the walls are closed',
    standaloneQuestion: 'What should be marked for the safe room before meeting the electrician?',
    standaloneAnswer: 'Mark the desk position and decide whether the room needs an outlet for the computer, cabling for an access point or both.',
    printable: true,
    body: `
      <section><h2>How to use the checklist</h2><p>Go through each row with the floor plan. On the printed copy, fill in “Our decision” and “Coordinate with”. Use the links when you need more detail about a decision.</p></section>
      <section class="print-checklist" aria-labelledby="checklist-title"><div class="checklist-toolbar"><h2 id="checklist-title">Preparation checklist</h2><button type="button" class="btn btn--outline" data-print-checklist>Print checklist</button></div><table class="knowledge-table checklist-table"><thead><tr><th>Area</th><th>When to decide</th><th>Decision to record</th><th>Our decision</th><th>Coordinate with</th></tr></thead><tbody>
      <tr><th>Gate and entrance</th><td>Before fixing the conduit route to the gate</td><td>Mark what you need to see and where you want to answer and open the gate. <a href="/en/knowledge/cameras/coverage/">Camera coverage</a> · <a href="/en/knowledge/intercom/private-gate/">Gate intercom</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Windows and garden</th><td>Before choosing detector and camera positions</td><td>Mark which areas need a view or alert and which windows remain open. <a href="/en/knowledge/alarms/pets/">Alarms and pets</a> · <a href="/en/knowledge/cameras/coverage/">Night images</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Office and safe room</th><td>Before approving network points with the electrician</td><td>Mark the desk position and decide whether the room needs an outlet for the computer, cabling for an access point or both. <a href="/en/knowledge/network/network-outlets/">Network outlets</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Living room and children’s rooms</th><td>Before fixing network outlet positions</td><td>Mark televisions, consoles and fixed work positions so a wired device has a nearby outlet. <a href="/en/knowledge/network/network-outlets/">Wired positions</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Terrace and living-room ceiling</th><td>Before closing the plasterboard ceiling</td><td>Mark listening positions, speaker types and whether zones need separate volume or independent sources. <a href="/en/knowledge/audio/home-audio/">Home audio planning</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      <tr><th>Lighting and shutters</th><td>Before finishing coordination with the electrician</td><td>List the actions required in an away or Shabbat scene and who will coordinate the layout. <a href="/en/knowledge/smart-home/planning-scenes/">Scenes and electrical plan</a></td><td class="write-cell"></td><td class="write-cell"></td></tr>
      </tbody></table></section>
      <section><h2>Check decisions across the whole plan</h2><p>If the renovation includes a gate camera, internet in the safe room and music on the terrace, record three separate decisions: what the camera must show, which network point the safe room needs, and which speakers and music sources need preparation before the ceiling closes.</p></section>`,
    related: ['cameras-coverage', 'network-outlets', 'audio-home', 'smart-planning-scenes'], sources: [], disclaimer,
  },
];
