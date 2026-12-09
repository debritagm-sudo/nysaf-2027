/* Venue maps, redrawn as simplified SVG from the Saratoga Hilton
   "Floor Maps for Conferences & Events Rooms" PDF (Reference folder).
   Not to scale. Shapes with data-room="..." are tappable and match ids in ROOMS (data.js). */

const MAPS = {
  hotelLower: `
<svg viewBox="30 160 600 940" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Saratoga Hilton lower level and City Center lower level map">
  <!-- floor areas -->
  <polygon class="floor" points="282,172 352,198 212,606 88,606"/>
  <rect class="floor" x="62" y="602" width="186" height="290"/>
  <polygon class="hall" points="205,606 240,606 352,505 330,478"/>
  <rect class="floor" x="430" y="414" width="178" height="178"/>
  <polygon class="floor" points="245,720 445,720 445,698 552,698 448,1068 48,1068 48,918 205,918 205,892 245,892"/>

  <!-- north wing -->
  <polygon class="rm amen" points="262,300 340,328 292,442 258,430"/>
  <text x="298" y="372" class="tiny" transform="rotate(-70 298 372)">POOL · FITNESS</text>
  <polygon class="rm dark" points="166,404 192,413 173,470 147,461"/>
  <text x="170" y="437" class="tiny light" transform="rotate(-70 170 437)">BUSINESS CTR</text>
  <polygon class="rm" data-room="whitney" points="138,468 180,482 170,513 128,499"/>
  <text x="154" y="491">Whitney</text>
  <polygon class="rm" data-room="alabama" points="124,513 182,532 173,558 115,539"/>
  <text x="149" y="536">Alabama</text>
  <polygon class="rm" data-room="travers" points="114,542 172,561 163,588 105,569"/>
  <text x="139" y="565">Travers</text>

  <!-- lobby area -->
  <rect class="rm dark" x="48" y="614" width="74" height="32"/>
  <text x="85" y="624" class="tiny light">BROADWAY</text><text x="85" y="636" class="tiny light">ENTRANCE</text>
  <rect class="rm dark" x="88" y="666" width="44" height="40"/>
  <text x="110" y="680" class="tiny light">FRONT</text><text x="110" y="692" class="tiny light">DESK</text>
  <rect class="rm" data-room="upper-lobby" x="140" y="652" width="56" height="50" style="fill:#F4F2EA"/>
  <text x="168" y="671" class="tiny">UPPER</text><text x="168" y="683" class="tiny">LOBBY</text>
  <rect class="rm" data-room="lower-lobby" x="200" y="652" width="45" height="50" style="fill:#F4F2EA"/>
  <text x="222" y="671" class="tiny">LOWER</text><text x="222" y="683" class="tiny">LOBBY</text>
  <rect class="rm" data-room="gallery" x="203" y="706" width="40" height="184"/>
  <text x="223" y="798" transform="rotate(-90 223 798)">GALLERY</text>

  <rect class="rm" data-room="broadway-12" x="68" y="734" width="62" height="38"/>
  <rect class="rm" data-room="broadway-12" x="68" y="772" width="62" height="38"/>
  <rect class="rm" data-room="broadway-34" x="68" y="810" width="62" height="38"/>
  <rect class="rm" data-room="broadway-34" x="68" y="848" width="62" height="38"/>
  <text x="108" y="753">1</text><text x="108" y="791">2</text><text x="108" y="829">3</text><text x="108" y="867">4</text>
  <text x="82" y="810" class="tiny" transform="rotate(-90 82 810)">BROADWAY BALLROOM</text>
  <rect class="rm" x="146" y="734" width="48" height="68"/>
  <text x="170" y="768" class="tiny">BOARDROOM</text>
  <rect class="rm" x="148" y="808" width="46" height="78"/>
  <text x="171" y="847" class="tiny">PHILA</text>

  <rect class="rm" data-room="highrock" x="248" y="616" width="62" height="104"/>
  <text x="279" y="668" transform="rotate(-90 279 668)">HIGHROCK</text>
  <rect class="rm rest" x="312" y="590" width="143" height="130"/>
  <text x="383" y="655" class="light">Restaurant</text>

  <!-- courtyard side -->
  <polygon class="rm" points="332,478 372,456 408,500 368,526"/>
  <text x="370" y="491" class="tiny">PAVILION</text>
  <text x="362" y="565" class="street">COURTYARD</text>
  <text x="420" y="404" class="tiny light">MAIN ENTRANCE &#9660;</text>
  <rect class="rm" x="436" y="420" width="166" height="42"/>
  <text x="519" y="441" class="tiny">SARATOGA FOYER</text>
  <rect class="rm" data-room="saratoga-12" x="436" y="464" width="52" height="120"/>
  <rect class="rm" data-room="saratoga-12" x="488" y="464" width="52" height="120"/>
  <rect class="rm" x="540" y="464" width="56" height="120"/>
  <text x="516" y="482" class="tiny">SARATOGA BALLROOM</text>
  <text x="462" y="530" class="big">1</text><text x="514" y="530" class="big">2</text><text x="568" y="530" class="big">3</text>

  <!-- City Center lower level -->
  <rect class="rm cc" x="248" y="724" width="194" height="162"/>
  <text x="345" y="770" class="tiny">CITY CENTER MAIN HALL</text>
  <text x="345" y="805">Room D</text>
  <rect class="rm cc" x="248" y="886" width="64" height="92"/>
  <rect class="rm cc" x="312" y="886" width="64" height="92"/>
  <rect class="rm cc" x="376" y="886" width="66" height="92"/>
  <text x="280" y="932" class="tiny">ROOM A</text><text x="344" y="932" class="tiny">ROOM B</text><text x="409" y="932" class="tiny">ROOM C</text>
  <polygon class="rm cc" points="448,702 548,702 504,830 448,830"/>
  <polygon class="rm cc" points="448,836 502,836 448,1036"/>
  <text x="466" y="872" class="tiny">WEDGE</text>
  <rect class="rm cc" x="52" y="954" width="116" height="108"/>
  <text x="110" y="1000" class="tiny">CITY CENTER</text><text x="110" y="1013" class="tiny">MEETING ROOM 1</text>
  <rect class="rm cc" x="172" y="982" width="270" height="80"/>
  <text x="290" y="1012" class="tiny">CITY CENTER PREFUNCTION</text>
  <text x="290" y="1028" class="tiny">(Rooms 2A &amp; 2B are upstairs)</text>
  <rect class="rm dark" x="358" y="1040" width="82" height="22"/>
  <text x="399" y="1051" class="tiny light">LOWER ENTRY</text>

  <!-- streets -->
  <text x="40" y="820" class="street" transform="rotate(-90 40 820)">BROADWAY</text>
  <text x="380" y="1084" class="street">ELLSWORTH JONES PL</text>
  <text x="520" y="930" class="street" transform="rotate(-74 520 930)">MAPLE AVE</text>
</svg>`,

  cityCenterUpper: `
<svg viewBox="560 1010 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Saratoga Springs City Center upper level map">
  <polygon class="floor" points="594,1030 908,1030 908,1162 594,1162"/>
  <rect class="rm cc" data-room="cc-2ab" x="600" y="1036" width="126" height="54"/>
  <rect class="rm cc" data-room="cc-2ab" x="600" y="1092" width="126" height="64"/>
  <text x="663" y="1058" class="big">Meeting Room 2B</text>
  <text x="663" y="1072" class="tiny">General Sessions</text>
  <text x="663" y="1118" class="big">Meeting Room 2A</text>
  <text x="663" y="1132" class="tiny">General Sessions</text>
  <polygon class="rm cc" points="730,1036 762,1036 762,1078 818,1078 818,1118 902,1118 902,1156 730,1156" style="fill:#C9D3C6"/>
  <text x="800" y="1138">Prefunction</text>
  <text x="572" y="1096" class="street" transform="rotate(-90 572 1096)">BROADWAY</text>
</svg>`
};
