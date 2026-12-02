// The garden's dictionary: plain common English words, 3 to 8 letters. A harvested word must
// be in this set. The prefix set lets the screenshot autopilot prune its search for a word on
// the board, so it never guesses blindly.
const WORDS = `
act add age ago air ale all and ant ape apt arc arm art ash ask ate
bad bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cod cog cow cry cub cup cut dab dad dam day den dew did die dig dim din dip
dog dot dry dub due dug ear eat egg ego elf elk elm end era eve eye
fan far fat fee few fig fin fir fit fix flu fly fog for fox fun fur
gag gal gap gas gem get gig gin got gum gun gut guy gym ham has hat hay hen her hey hid him hip
his hit hog hot how hub hue hug hum hut ice ill ink inn ion jam jar jaw joy jug jut
keg ken key kid kin kit lab lad lag lap law lay leg let lid lie lip lit log lot low
mad man map mat may men met mix mob mom moo mop mud mug mum nap net new nil nod nor not now nut
oak oar oat odd off oil old one opt orb ore our out owl own pad pal pan pat paw pay pea pen per
pet pie pig pin pit ply pod pop pot pry pub pun pup put rag ram ran rap rat raw ray red rib rid
rig rim rip rob rod rot row rub rug rum run rut sad sag sap sat saw say sea see set sew she shy
sir sit six ski sky sly sob son sow soy spa spy sty sub sue sum sun tab tag tan tap tar tea ten
the tie tin tip toe ton top toy try tub tug two use van vat vet via vow war was wax way web wed
wet who why win wit wok won yak yam yap yaw yes yet you zip zoo
able acid acre aged aide airy alarm album alert alike alive alley allow alloy almost alone aloud alpha
altar amber amend among ample angel anger angle angry animal ankle answer apart apple apply apron arch
area arena argue arise armor army around arrive arrow aside asleep asset atlas atom attic audio audit
avoid awake award aware awful bacon badge badly bagel baker ball band bank bare bark barn base bash
basic basil basin basis batch bath bay beach beam bean bear beard beast beat beauty beef been beer before
began begin begun behave behind being belief bell belly below belt bench bend benefit bent berry beside
best beta better beyond bid big bike bill bind bird birth bit bite bitter black blade blame blank blast
blaze blend bless blind block blood bloom blow blue board boast boat body boil bold bolt bond bone bonus
book boom boost boot border born borrow boss both bother bottle bottom bought bounce bound bowl brain
branch brand brave bread break breath breeze brick bride bridge brief bright bring broad broke bronze
brook broom brother brown brush bubble bucket budget build bulb bulk bull bump bunch bundle burden burn
burst bury bus bush busy butter button buyer cable cage cake calm came camp canal cancel candy cap
career careful carpet carry cart case cash cast castle cat catch cattle cause cease cedar ceiling cell
center chain chair chalk chance change chaos chapter charge charm chart chase cheap check cheese chef
chest chicken chief child chill chip choice choose chop church circle cite city civil claim class clean
clear clerk clever click cliff climb clock close cloth cloud club coach coast coat code coffee coin cold
collar collect college color column comb come comfort comic command comment common company compare
compete complete complex compose concert conclude condition conduct confirm congress connect consent
consider consist constant contact contain content contest context control cook cool cope copy core corn
corner correct cost cotton couch cough could count county couple course court cousin cover crack craft
crash crazy cream create credit crew crime crisis crisp critic crop cross crowd crown crucial cruel
crush cry culture cup cure curious current curtain curve custom cut cycle daily damage dance danger dare
dark data date daughter dawn day dead deal dear death debate debt decade decide decision deep deer defeat
defend define degree delay deliver demand demo dense deny depart depend deposit depth deputy derive
describe desert design desire desk despite detail detect develop device devote diagram dial diamond
diary did die diet differ difficult dig digital dinner direct dirt dirty disagree disappear disaster
discover discuss disease dish dismiss display distance distinct dive divide do doc doctor dog dollar domain
done door dose dot double doubt down dozen draft drag drain drama draw dream dress drift drink drive drop
drum dry duck due dull dump dust duty each eager ear early earn earth easily east easy eat echo edge edit
editor effect effort egg eight either elbow elder elect elegant element elephant else email embark empty
end enemy energy engage engine enjoy enough enter entire entry equal error escape essay essential estate
even event every exact exam example exceed except exchange excite excuse exercise exist exit expect
expense expert explain explode export expose express extend extra eye face fact factor fail fair faith fall
false family famous fancy far farm fashion fast fat fate father fault favor fear feather feature fee feed
feel fellow fence fever few field fierce fifteen fifth fifty fight figure file fill film final finance find
fine finger finish fire firm first fish fit fix flag flame flash flat flavor flee fleet flesh flex flight
float flood floor flour flow flower fluent fluid fly focus fog fold folk follow food fool foot for force
forest forget form former forth fortune forward found four frame free freeze fresh friend from front frost
fruit fuel full fun fund funny fur future gain game gap garden gas gate gather gear gem general gentle
get ghost giant gift girl give glad glass global glory glove go goal goat god gold golf good got govern
grab grace grade grain grand grant grape graph grasp grass grateful grave gray great green greet grey grid
grief grin grip grocery ground group grow growth guard guess guest guide guilty guitar gun guy habit hair
half hall hand handle hang happen happy hard harm harvest hat hate have hawk head heal health hear heart
heat heavy heel height hello help her here hero hers hey hidden high hill him hint hire his history hit
hobby hold hole holiday hollow home honest honor hope horizon horn horse hospital host hotel hour house
however huge human humor hundred hunt hurry hurt husband ice icon idea ideal identify idle ignore ill
image imagine immediate impact import improve inch incident include income increase indeed index indicate
indoor industry infant inform injury inner input insect inside insist inspire install instance instead
instrument insult intact intake intend intense interest internal into invent invest invite involve iron
island issue it item itself jacket jazz jeans jewel job join joint joke journal journey joy judge juice
jump junior jury just justice keen keep key kick kid kill kind king kiss kit kitchen knee knife knock know
label labor lack ladder lady lake lamp land language lap large largely laser last late laugh launch law
layer lazy lead leaf league lean learn least leather leave lecture left leg legal lemon lend length less
lesson let letter level liar liberty library license lid life lift light like likely limb limit line link
lion lip liquid list listen little live load loan local locate lock log lone long look loose lord lose loss
lot loud love low lower luck lunch lung machine mad magic mail main major make male mall man manage manner
many map march margin marine mark market marriage married marry mask mass master match mate math matter
may maybe mayor meal mean measure meat media medical meet melody member memory mental mention menu mercy
mere mess metal meter method middle might mild mile milk mill mind mine minor minute mirror miss mission
mistake mix mode model modern modest moment money monitor month mood moon moral more morning most mother
motion motor mount mouse mouth move movie much mud multiple muscle museum music must mutual my myself
nail name narrow nation native nature near neat neck need needle negative neighbor neither nerve nest net
never new news next nice night nine no noble nod noise none nor normal north nose note nothing notice
notion novel now nuclear number nurse nut object obtain obvious occasion occupy occur ocean odd off offer
officer official often oil old on once one only onto open operate opinion oppose option or orange order
organ origin other our out outcome outer output outside over own owner pace pack page pain paint pair
pale pan panel panic paper parade parent park part party pass past path patient pattern pause pay peace
peak pen pencil people pepper per perfect perform perhaps period permanent permit person pet phase phone
photo phrase piano pick picture piece pig pilot pin pink pipe pitch place plain plan plane planet plant
plastic plate play pleasant please plenty plot plus pocket poem poet point pole police policy polish
polite pool poor pop popular port pose position positive possess possible post pot potato pound pour
powder power praise pray precise predict prefer prepare present press pressure pretty prevent price
pride priest prime prince print prior prison private prize probably problem proceed process produce
product profile profit program progress project promise prompt proof proper property propose protect
proud prove provide public pull pulse pump punch pupil purchase pure purple purpose push put quality
quarter queen question quick quiet quit quite rabbit race radio rail rain raise range rank rapid rare
rate rather raw reach react read ready real reason rebel recall receive recent recipe record red reduce
refer reflect reform refuse regard region regret regular relate release relief remain remark remember
remind remote remove rent repair repeat replace reply report represent require rescue research reserve
resist resolve resort respect respond rest result return reveal review reward rice rich ride right ring
rise risk river road roar rock role roll roof room root rope rose rough round route row royal rub rude
rug rule run rural rush sad safe sail salad sale salt same sample sand save say scale scan scar scene
school science scope score sea seal search season seat second secret section sector secure see seed seek
seem select sell send senior sense sent sentence separate series serious serve session set settle seven
several severe shade shake shall shame shape share sharp she sheep sheet shelf shell shift shine ship
shirt shock shoe shoot shop shore short shot should shoulder shout show shut shy sick side sigh sight
sign signal silent silk silly silver similar simple since sing single sink sir sister sit site situation
six size ski skill skin skirt sky sleep slice slide slight slim slip slope slow small smart smell smile
smoke smooth snake snow so soap soccer social sock soft soil solar soldier solid solve some son song soon
sorry sort soul sound soup source south space spare speak special speed spell spend sphere spill spin
spirit split spoke sport spot spread spring square squeeze stable staff stage stair stand star start
state station stay steady steak steal steel steep stem step stick still sting stir stock stomach stone
stop store storm story stove straight strange strap straw stream street stress stretch strict strike
string strip stroke strong struggle student studio study stuff stupid style subject submit success such
sudden suffer sugar suggest suit summer sun super supply support suppose sure surface surprise survey
survive sweet swim swing switch symbol system table tail take tale talk tall tank tape target task taste
tax tea teach team tear tech tell ten tend tennis tent term test text than thank that the their them then
there these they thick thin thing think third this those though thought thousand threat three throat
through throw thumb thus ticket tide tie tight time tin tiny tip tire title to today toe together toilet
tomato tomorrow tone tongue tonight too tool tooth top topic total touch tough tour toward towel tower town
toy trace track trade train travel tray treat tree trend trial tribe trick trip troop trouble truck true
trust truth try tube tune turn twelve twenty twice twin two type ugly ultimate unable uncle under union
unit unite universe until up upon upper upset urban urge us use used useful usual valley value van various
vast vegetable vehicle venture verb very vessel veteran via victim victory video view village violate
violent virtual visible vision visit visual vital voice volume vote voyage wage wait wake walk wall want
war warm warn wash waste watch water wave way we weak wealth weapon wear weather web wedding week weird
welcome well west wet what wheel when where which while white who whole why wide wife wild will win wind
window wine wing winner winter wipe wire wisdom wise wish with within without witness wolf woman wonder
wood word work world worry worth would wound wrap wrist write wrong yard year yellow yes yet yield you
young your youth zone
about above abroad absent absorb abstract absurd accent accept access accident account accurate accuse
achieve acid acquire across action active activity actor actual adapt add address adjust admire admit adopt
advance advice advise affair affect afford afraid after again age agency agent agree ahead alarm album alert
alike alive allow almost alone along aloud alpha already also alter always amateur amazing ambition amount
amuse ancient anger angle angry animal announce annual another answer antique anxiety apart apology appeal
appear apple apply appoint approve april arch area argue arise army around arrange arrest arrive arrow art
article artist ashamed asleep aspect assess asset assign assist assume assure athlete atlas attach attack
attempt attend attention attitude attract auction audience author autumn avenue average avoid awake award
aware awful awkward axis baby back badge bagage balance ball band bank bar bare bargain barn base basic
basis basket bath battle bay beach beam bean bear beard beast beat beauty beef been beer before began
behave behind belief bell belong below belt bench bend benefit berry beside best bet better beyond bid
big bike bill bind bird birth bit bite bitter black blade blame blank blast blaze blend bless blind block
blood bloom blow blue board boast boat body boil bold bolt bond bone bonus book boom boost boot border
born borrow boss both bother bottle bottom bought bounce bound bowl brain branch brand brave bread break
breath breeze brick bride bridge brief bright bring broad broke bronze brook broom brother brown brush
bubble bucket budget build bulb bulk bull bump bunch bundle burden burn burst bury bus bush busy butter
button buyer cable cage cake calm came camp canal cancel candy cap capital captain capture car carbon card
care career careful carpet carry cart case cash cast castle cat catch cattle cause cease cedar ceiling cell
center chain chair chalk chance change chaos chapter charge charm chart chase cheap check cheese chef chest
chicken chief child chill chip choice choose chop church circle cite city civil claim class clean clear
clerk clever click cliff climb clock close cloth cloud club coach coast coat code coffee coin cold collar
collect college color column comb come comfort comic command comment common company compare compete
complete complex compose concert conclude condition conduct confirm congress connect consent consider
consist constant contact contain content contest context control cook cool cope copy core corn corner
correct cost cotton couch cough could count county couple course court cousin cover crack craft crash crazy
cream create credit crew crime crisis crisp critic crop cross crowd crown crucial cruel crush cry culture
cup cure curious current curtain curve custom cut cycle daily damage dance danger dare dark data date
daughter dawn day dead deal dear death debate debt decade decide decision deep deer defeat defend define
degree delay deliver demand demo dense deny depart depend deposit depth deputy derive describe desert
design desire desk despite detail detect develop device devote diagram dial diamond diary did die diet
differ difficult dig digital dinner direct dirt dirty disagree disappear disaster discover discuss disease
dish dismiss display distance distinct dive divide do doc doctor dog dollar domain done door dose dot
double doubt down dozen draft drag drain drama draw dream dress drift drink drive drop drum dry duck due
dull dump dust duty each eager ear early earn earth easily east easy eat echo edge edit editor effect
effort egg eight either elbow elder elect elegant element elephant else email embark empty end enemy energy
engage engine enjoy enough enter entire entry equal error escape essay essential estate even event every
exact exam example exceed except exchange excite excuse exercise exist exit expect expense expert explain
explode export expose express extend extra eye face fact factor fail fair faith fall false family famous
fancy far farm fashion fast fat fate father fault favor fear feather feature fee feed feel fellow fence
fever few field fierce fifteen fifth fifty fight figure file fill film final finance find fine finger
finish fire firm first fish fit fix flag flame flash flat flavor flee fleet flesh flex flight float flood
floor flour flow flower fluent fluid fly focus fog fold folk follow food fool foot for force forest forget
form former forth fortune forward found four frame free freeze fresh friend from front frost fruit fuel
full fun fund funny fur future gain game gap garden gas gate gather gear gem general gentle get ghost giant
gift girl give glad glass global glory glove go goal goat god gold golf good got govern grab grace grade
grain grand grant grape graph grasp grass grateful grave gray great green greet grey grid grief grin grip
grocery ground group grow growth guard guess guest guide guilty guitar gun guy habit hair half hall hand
handle hang happen happy hard harm harvest hat hate have hawk head heal health hear heart heat heavy heel
height hello help her here hero hers hey hidden high hill him hint hire his history hit hobby hold hole
holiday hollow home honest honor hope horizon horn horse hospital host hotel hour house however huge human
humor hundred hunt hurry hurt husband ice icon idea ideal identify idle ignore ill image imagine immediate
impact import improve inch incident include income increase indeed index indicate indoor industry infant
inform injury inner input insect inside insist inspire install instance instead instrument insult intact
intake intend intense interest internal into invent invest invite involve iron island issue it item itself
jacket jazz jeans jewel job join joint joke journal journey joy judge juice jump junior jury just justice
keen keep key kick kid kill kind king kiss kit kitchen knee knife knock know label labor lack ladder lady
lake lamp land language lap large largely laser last late laugh launch law layer lazy lead leaf league lean
learn least leather leave lecture left leg legal lemon lend length less lesson let letter level liar
liberty library license lid life lift light like likely limb limit line link lion lip liquid list listen
little live load loan local locate lock log lone long look loose lord lose loss lot loud love low lower
luck lunch lung machine mad magic mail main major make male mall man manage manner many map march margin
marine mark market marriage married marry mask mass master match mate math matter may maybe mayor meal
mean measure meat media medical meet melody member memory mental mention menu mercy mere mess metal meter
method middle might mild mile milk mill mind mine minor minute mirror miss mission mistake mix mode model
modern modest moment money monitor month mood moon moral more morning most mother motion motor mount
mouse mouth move movie much mud multiple muscle museum music must mutual my myself nail name narrow
nation native nature near neat neck need needle negative neighbor neither nerve nest net never new news
next nice night nine no noble nod noise none nor normal north nose note nothing notice notion novel now
nuclear number nurse nut object obtain obvious occasion occupy occur ocean odd off offer officer official
often oil old on once one only onto open operate opinion oppose option or orange order organ origin other
our out outcome outer output outside over own owner pace pack page pain paint pair pale pan panel panic
paper parade parent park part party pass past path patient pattern pause pay peace peak pen pencil people
pepper per perfect perform perhaps period permanent permit person pet phase phone photo phrase piano pick
picture piece pig pilot pin pink pipe pitch place plain plan plane planet plant plastic plate play
pleasant please plenty plot plus pocket poem poet point pole police policy polish polite pool poor pop
popular port pose position positive possess possible post pot potato pound pour powder power praise pray
precise predict prefer prepare present press pressure pretty prevent price pride priest prime prince print
prior prison private prize probably problem proceed process produce product profile profit program progress
project promise prompt proof proper property propose protect proud prove provide public pull pulse pump
punch pupil purchase pure purple purpose push put quality quarter queen question quick quiet quit quite
rabbit race radio rail rain raise range rank rapid rare rate rather raw reach react read ready real reason
rebel recall receive recent recipe record red reduce refer reflect reform refuse regard region regret
regular relate release relief remain remark remember remind remote remove rent repair repeat replace reply
report represent require rescue research reserve resist resolve resort respect respond rest result return
reveal review reward rice rich ride right ring rise risk river road roar rock role roll roof room root
rope rose rough round route row royal rub rude rug rule run rural rush sad safe sail salad sale salt same
sample sand save say scale scan scar scene school science scope score sea seal search season seat second
secret section sector secure see seed seek seem select sell send senior sense sent sentence separate
series serious serve session set settle seven several severe shade shake shall shame shape share sharp she
sheep sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shot should shoulder
shout show shut shy sick side sigh sight sign signal silent silk silly silver similar simple since sing
single sink sir sister sit site situation six size ski skill skin skirt sky sleep slice slide slight slim
slip slope slow small smart smell smile smoke smooth snake snow so soap soccer social sock soft soil solar
soldier solid solve some son song soon sorry sort soul sound soup source south space spare speak special
speed spell spend sphere spill spin spirit split spoke sport spot spread spring square squeeze stable
staff stage stair stand star start state station stay steady steak steal steel steep stem step stick still
sting stir stock stomach stone stop store storm story stove straight strange strap straw stream street
stress stretch strict strike string strip stroke strong struggle student studio study stuff stupid style
subject submit success such sudden suffer sugar suggest suit summer sun super supply support suppose sure
surface surprise survey survive sweet swim swing switch symbol system table tail take tale talk tall tank
tape target task taste tax tea teach team tear tech tell ten tend tennis tent term test text than thank
that the their them then there these they thick thin thing think third this those though thought thousand
threat three throat through throw thumb thus ticket tide tie tight time tin tiny tip tire title to today
toe together toilet tomato tomorrow tone tongue tonight too tool tooth top topic total touch tough tour
toward towel tower town toy trace track trade train travel tray treat tree trend trial tribe trick trip
troop trouble truck true trust truth try tube tune turn twelve twenty twice twin two type ugly ultimate
unable uncle under union unit unite universe until up upon upper upset urban urge us use used useful usual
valley value van various vast vegetable vehicle venture verb very vessel veteran via victim victory video
view village violate violent virtual visible vision visit visual vital voice volume vote voyage wage wait
wake walk wall want war warm warn wash waste watch water wave way we weak wealth weapon wear weather web
wedding week weird welcome well west wet what wheel when where which while white who whole why wide wife
wild will win wind window wine wing winner winter wipe wire wisdom wise wish with within without witness
wolf woman wonder wood word work world worry worth would wound wrap wrist write wrong yard year yellow
yes yet yield you young your youth zone
`;

/** The dictionary as a set, for O(1) word checks. */
export const WORD_SET = new Set(WORDS.split(/\s+/).filter((word) => word.length >= 3));

/** Every proper prefix of every dictionary word, for pruning the board search. */
export const WORD_PREFIXES = new Set();
for (const word of WORD_SET) {
  for (let end = 1; end < word.length; end += 1) WORD_PREFIXES.add(word.slice(0, end));
}

/** Is `word` a harvestable word? */
export function isWord(word) {
  return WORD_SET.has(word);
}
