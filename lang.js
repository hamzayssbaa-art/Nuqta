// النصوص الإنجليزية ونصوص الواجهة. English content and interface strings (order matches data.js)
const STAGES_EN=[
['The atom','A tiny nucleus inside a cloud of electrons. If the atom grew to the size of a stadium, the nucleus would be a small bead at its centre.','The smallest place we begin is not a hard stone. It is possibility and motion.'],
['The ribbon of life','Atoms fell into line and became writing. Four chemical letters carry the recipe of an entire living thing.','When did matter become a message?'],
['The cell','A whole city behind a thin membrane, with power, transport and memory. Your body holds about thirty trillion of them.','A cell does not know it is part of you. So what are you part of?'],
['The web of nerves','About 86 billion neurons pass signals to one another in a single brain.','Not one of them says “I”. And yet you do.'],
['The human','Here the question wakes up. Matter made from stardust looks back at the stars.','You sleep and vanish. You rise and say “I”. Zero, then one.'],
['A living planet','A ball of rock, water and thin air, turning with everyone who ever lived, loved and died on it.','“No creature walks the earth, nor bird flies on its two wings, but they are communities like you.” Qur’an 6:38 (meaning)'],
['The Sun and its family','One star holds its planets by gravity. From here, Earth is a point you can barely see.','Every orbit goes around something. What do you go around?'],
['The galaxy','Hundreds of billions of stars in a turning disc. Our Sun sits on an arm, far from the centre.','Touch any point here to visit an imagined world around it.'],
['The cosmic web','Galaxies form threads and knots around vast emptiness. The observable universe is about 93 billion light-years across.','“Look again: do you see any crack?” Qur’an 67:3 (meaning). It resembles the web of nerves we passed. The likeness is in the shape. It does not prove that the universe thinks.'],
['Other universes','Is our universe one bubble among many? This is a hypothesis. Nobody has observed it.','“And He creates what you do not know.” Qur’an 16:8 (meaning)'],
['A point in the dark','We grew until all that was and will be became a single point.','This is an image, not a measurement. Keep zooming out.'],
['It filled with light','“God is the Light of the heavens and the earth.” Qur’an 24:35 (meaning)','The light on this screen is a symbol. Nothing is like God.']];
const KINDS_EN=[
['World of Dragons','Mountains of fire, and lords of the sky who guard eggs older than their own memory.',['Fire dragon','Resting dragon','Ash lizard']],
['World of Sky Whales','Here the ocean is both above and below, and whales swim between two clouds.',['Sky whale','Light gull','Shore lizard']],
['The Glowing Forest','A night that never ends, lit by trees whenever they speak to each other.',['Glow stag','Forest lantern']],
['World of Obelisks','A desert whose people raised stones that point at the sky, then forgot whom they point to.',['Sand scarab','Caravan strider','Noon falcon']],
['The Crystal World','Every word spoken here echoes a thousand times, so its people learned silence.',['Mirror beetle','Crystal phantom','Quartz stag']],
['World of Frost','The giants walk in single file, and each one warms the one behind.',['Dawn mammoth','Snow owl','Aurora reindeer']],
['The Hanging Isles','Nobody knows what holds them up. The children ask. The adults got used to it.',['Wind horse','Bridge bird','Meadow foal']],
['City of Guardians','They were given power over every danger. One rival remained: the question of why they were given it.',['City guardian','Bridge guardian','Rooftop dove']],
['The Mushroom Realm','Everything on the surface is the fruit of one being asleep underground.',['Dome bearer','Spore salamander','Drifting spore']],
['Plains of Giants','Their heads are in the clouds, so they had to learn humility to see the grass.',['Longneck','Plains hunter','Leatherwing']],
['World of Machines','Their makers left long ago. They search their own code for a signature.',['Seeker machine','Rust sentinel','Flying eye']],
['Sea of Lanterns','An ocean of heavy air. Life here neither walks nor flies. It floats.',['Cloud lantern','Dusk whale']]];
const QS_EN=['Who woke me this morning?','When I sleep, where do I go?','I saw my reflection in the water. Who is the one seeing it?','I have a heart that beats, and I never asked it to. Who did?','Before I was born, was I an idea?','My father had a father, and he had a father. Where does the chain end?','If the sky had two kings, which one would the sun obey?','I fear death. So who taught me that I am alive?','I know beauty when I see it. How did I come to know it?','Everything here needs something. Who is it that needs nothing?','My ancestors called on a hundred names. Were they calling on one?','Do you think the stars ask questions too?','I am so small. Why is there room in my head for the sky?','If I am a dream, who is dreaming? If I am real, what makes me real?','I counted the days and found they begin with one. What came before it?','I give thanks when I am full. Whom am I thanking?'];
const SY_EN=[['Or','Nar','Sid','Li','Zuh','Ro','Tam','Hil','Mid','Qaf','Sham','Yar','Bar','Saf','Ghay','Dan'],['a','i','u','an','ar','ul','is'],['a','on','ar','in','ad','il','os','am']];
const T={
ar:{title:'النقطة والواحد',brand:'النقطة',jT:'الرحلة',wT:'العوالم',eT:'المقال',hT:'الحكايات',tales:'ميناء الحكايات',on:'صوت',off:'كتم',other:'English',
h1:'النقطة والواحد',hp:'في الظلام نقطة واحدة. ادخلها حتى تبلغ الذرة، ثم اكبُر حتى ترى الأكوان كلها نقطةً من جديد.',enter:'ادخل النقطة',others:'اكتشف نقاطًا أخرى',play:'أكمل الرحلة',replay:'أعد الرحلة',goW:'ادخل نقطة أخرى',goE:'اقرأ المقال',
mh:'كل نقطة عالم',mp:'اختر نقطة، أو اكتب أي اسم فيولد منه عالمه الخاص، والاسم نفسه يعيد العالم نفسه دائمًا.',ph:'اسم عالمك',gen:'ولّد العالم',rnd:'نقطة عشوائية',land:'انزل إلى السطح',nx:'عالم آخر',bk:'كل النقاط',up:'اصعد إلى الفضاء',near:'المخلوق التالي',src:'اتبع الأسئلة إلى مصدرها',
canvas:'مشهد ثلاثي الأبعاد: اسحب للدوران، وقرّب إصبعيك للتكبير',zi:'إلى الأصغر',zo:'إلى الأكبر',zr:'المقياس من الذرة إلى النور',nogl:'متصفحك لا يدعم الرسم ثلاثي الأبعاد، لكن المقال كامل هنا.',
kind:k=>`من نوع «${k}». `,facts:(d,g,m,l)=>`يومه ${d} ساعة، جاذبيته ${g} من جاذبية الأرض، ${['بلا أقمار','له قمر واحد','له قمران','له ثلاثة أقمار'][m]}. يسكنه: ${l.join('، ')}.`,surf:n=>n+': المس مخلوقًا لتسمع سؤاله، والمس الأرض لتنتقل إليها.',heard:n=>` سمعت ${n} من 7 أسئلة`,sum:n=>n>16?'وعند اللانهاية يصير المجموع 1 تمامًا.':'والمربع كله: 1'},
en:{title:'The Point and the One',brand:'The Point',jT:'Journey',wT:'Worlds',eT:'Essay',hT:'Tales',tales:'The Harbor of Tales',on:'Sound',off:'Mute',other:'العربية',
h1:'The Point and the One',hp:'There is one point in the dark. Enter it until you reach the atom, then grow until every universe is a point again.',enter:'Enter the point',others:'Discover other points',play:'Continue the journey',replay:'Replay the journey',goW:'Enter another point',goE:'Read the essay',
mh:'Every point is a world',mp:'Pick a point, or type any name and a world of its own is born. The same name always brings back the same world.',ph:'Name your world',gen:'Create world',rnd:'Random point',land:'Land on the surface',nx:'Another world',bk:'All points',up:'Rise to space',near:'Next creature',src:'Follow the questions to their source',
canvas:'3D scene: drag to turn, pinch to zoom',zi:'Smaller',zo:'Larger',zr:'Scale from the atom to the light',nogl:'Your browser does not support 3D graphics, but the full essay is here.',
kind:k=>`A world of the kind “${k}”. `,facts:(d,g,m,l)=>`Its day lasts ${d} hours, its gravity is ${g} times Earth’s, and it has ${['no moons','one moon','two moons','three moons'][m]}. Home to: ${l.join(', ')}.`,surf:n=>n+': touch a creature to hear its question, or touch the ground to move there.',heard:n=>` ${n} of 7 questions heard`,sum:n=>n>16?'At infinity the total becomes exactly 1.':'The whole square: 1'}};
