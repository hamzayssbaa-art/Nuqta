// نص قصة ميناء الحكايات باللغتين. [[مذكر|مؤنث]] يختار صيغة المخاطَب. Harbor of Tales script; [[m|f]] picks the address form.
// كل الشخصيات والأسماء أصلية. لا آيات ولا أحاديث ولا شخصيات تاريخية في هذا الفصل.
const TALES={
people:{
 you:['أنت','You'],nawwar:['نوّار','Nawwar'],samar:['الراوية سمر','Samar the storyteller'],nada:['ندى الخبّازة','Nada the baker'],sakhr:['صخر الصياد','Sakhr the fisher'],
 layan:['ليان رسّامة الخرائط','Layan the mapmaker'],ghaida:['الريّسة غيداء','Captain Ghaida'],badr:['بدر حارس الجسر','Badr of the bridge'],waddah:['وضّاح موقد المصابيح','Waddah the lamplighter'],
 munir:['منير بائع الشاي','Munir the tea seller'],jaber:['جابر الحمّال','Jaber the porter'],taym:['تيم','Taym'],jood:['جود','Jood'],sys:['',''],tell:['','']},
ch1:{
 title:['الفصل الأول: السؤال الأول','Chapter 1: The First Question'],
 pick:['من المسافر؟','Who is the traveler?'],m:['مسافر','A traveler (he)'],f:['مسافرة','A traveler (she)'],
 intro:[
  ['كل العوالم خرجت من نقطة واحدة.','Every world came out of a single point.'],
  ['ثم تفرّقت في البحر الكبير، ونسي كل عالم طريقه إلى البداية.','Then they scattered across the great sea, and each world forgot its way back to the beginning.'],
  ['إلا ميناءً واحدًا ترسو فيه سفن العوالم كلها: ميناء الحكايات.','Except one harbor, where ships from every world drop anchor: the Harbor of Tales.'],
  ['وفي مساء وصول [[المسافر|المسافرة]]، انطفأت منارته.','On the evening the traveler arrived, its lighthouse went dark.']],
 obj:{meet:['[[تحدّث|تحدّثي]] إلى نوّار عند الرصيف','Talk to Nawwar on the pier'],ask:['[[اسمع|اسمعي]] ثلاثة أسئلة من أهل الميناء','Hear three questions from the harbor folk'],house:['[[ادخل|ادخلي]] دار الحكايات في الساحة','Enter the House of Tales on the square'],
  samar:['[[تحدّث|تحدّثي]] إلى الراوية سمر','Talk to Samar the storyteller'],light:['[[اذهب|اذهبي]] إلى المنارة في آخر الرصيف الشرقي','Go to the lighthouse at the end of the east jetty'],done:['انتهى الفصل الأول. [[تجوّل|تجوّلي]] في الميناء كما [[تشاء|تشائين]]','Chapter 1 complete. Explore the harbor as you like']},
 d:{
 nawwar1:[
  ['nawwar','[[أنت|أنتِ]]! نعم، [[أنت الذي نزل|أنتِ التي نزلت]] من السفينة الأخيرة. أهلًا بك في ميناء الحكايات.','You! Yes, you, off the last ship. Welcome to the Harbor of Tales.'],
  ['nawwar','أنا نوّار. جدّي حامد حارس المنارة، لكنه مريض منذ أمس.','I’m Nawwar. My grandfather Hamid keeps the lighthouse, but he has been ill since yesterday.'],
  ['nawwar','والليلة انطفأت المنارة، ولا أحد هنا يعرف كيف يشعلها.','And tonight the lighthouse went dark. Nobody here knows how to light it.'],
  ['nawwar','جدّي يقول دائمًا: المنارة لا تشتعل بالزيت، بل بالأسئلة. لم أفهم يومًا ما يقصد.','Grandpa always says the lighthouse doesn’t burn oil. It burns questions. I never understood what he meant.'],
  ['you','وأنا جئت أحمل سؤالًا واحدًا، ولا أعرف جوابه.','And I came here carrying one question I can’t answer.'],
  ['nawwar','إذن [[خذ|خذي]] هذا الفانوس. كان لجدّي.','Then take this lantern. It was my grandfather’s.',{fx:'lantern'}],
  ['nawwar','[[اسأل|اسألي]] أهل الميناء عمّا يحيّرهم. إن كان جدّي محقًّا، [[فستعرف|فستعرفين]] ماذا تفعل بالأسئلة.','Ask the harbor folk what puzzles them. If Grandpa is right, you’ll know what to do with their questions.'],
  ['sys','حصلت على فانوس الأسئلة. علامة الاستفهام فوق رأس أحدهم تعني أن عنده سؤالًا.','You got the Lantern of Questions. A question mark over someone’s head means they have a question.']],
 nawwarHint:[['nawwar','الفانوس ما زال باردًا. [[اسمع|اسمعي]] أسئلة الناس أولًا: في السوق، وعند الجسر، وعلى الرصيف.','The lantern is still cold. Hear people’s questions first: at the market, by the bridge, on the quay.']],
 three:[['sys','توهّج الفانوس قليلًا. قال نوّار إن الراوية سمر تعرف حكاية المنارة، وهي في دار الحكايات عند الساحة.','The lantern glows a little. Nawwar said Samar the storyteller knows the lighthouse’s tale. She is in the House of Tales by the square.']],
 samar:[
  ['samar','أهلًا بك في دار الحكايات. أرى فانوس حامد معك.','Welcome to the House of Tales. I see you carry Hamid’s lantern.'],
  ['samar','سأحكي لك أقدم حكاية في هذا الميناء: حكاية النقطة.','Let me tell you the oldest tale in this harbor: the tale of the Point.'],
  ['samar','قبل الميناء، وقبل البحر، كانت نقطة واحدة من نور.','Before the harbor, before the sea, there was a single point of light.',{fx:'mural'}],
  ['samar','منها خرجت السفن كلها، كل سفينة إلى عالم. وكل عالم نسي من أين جاء.','All the ships came out of it, each to its own world. And every world forgot where it came from.'],
  ['samar','لكن كل عالم احتفظ بشيء صغير: سؤال.','But every world kept one small thing: a question.'],
  ['samar','المنارة لا تشتعل بالزيت يا [[مسافر|مسافرة]]. تشتعل حين تجتمع فيها الأسئلة الصادقة.','The lighthouse doesn’t burn oil, traveler. It lights when true questions gather in it.'],
  ['samar','الطريق إلى المنارة طويل في الليل. [[هل ستذهب|هل ستذهبين]] وحدك؟','The way to the lighthouse is long at night. Will you go alone?'],
  {choice:[{t:['سأذهب وحدي، فالسؤال سؤالي.','I’ll go alone. The question is mine.'],set:{companion:0},go:'samarA'},{t:['سأطلب من نوّار أن يرافقني.','I’ll ask Nawwar to come with me.'],set:{companion:1},go:'samarB'}]}],
 samarA:[['samar','إذن [[خذ|خذي]] معك صمت الليل. أحيانًا نسمع فيه ما لا نسمعه في النهار.','Then take the night’s silence with you. Sometimes we hear in it what we miss by day.'],
  ['sys','حلّ الليل وبدأ المطر. المنارة في آخر الرصيف الشرقي.','Night has fallen and the rain has begun. The lighthouse is at the end of the east jetty.']],
 samarB:[['samar','حسنًا فعلت. الطريق يقصر حين يمشيه اثنان.','Good. A road grows shorter when two walk it.'],
  ['sys','حلّ الليل. نوّار ينتظرك عند باب الدار، والمنارة في آخر الرصيف الشرقي.','Night has fallen. Nawwar is waiting at the door, and the lighthouse is at the end of the east jetty.']],
 sakhrNight:[
  ['sakhr','في هذا المطر؟ إلى المنارة؟','In this rain? To the lighthouse?'],
  ['sakhr','في الليل لا أرى البحر، لكني أسمعه، وأعرف أنه هنا.','At night I can’t see the sea, but I hear it, and I know it’s there.'],
  ['sakhr','كيف أعرف يقينًا شيئًا لا أراه؟','How can I be sure of something I can’t see?',{q:'sakhrNight'}],
  ['sakhr','[[خذ|خذي]] هذا السؤال معك أيضًا. سأنتظر عند قاعدة المنارة.','Take this question with you too. I’ll wait at the foot of the lighthouse.']],
 nawwarWalk:[
  ['nawwar','جدّي كان يشعل مصابيح الرصيف واحدًا واحدًا. سأشعلها أنا الليلة.','Grandpa used to light the jetty lamps one by one. Tonight I’ll do it.'],
  ['nawwar','وعندي سؤال لم أقله لأحد من قبل.','And I have a question I never told anyone.'],
  ['nawwar','لماذا نحب النور قبل أن يعلّمنا أحد أن نحبه؟','Why do we love light before anyone teaches us to?',{q:'nawwar'}]],
 top:[
  ['tell','في أعلى المنارة مصباح كبير بارد. وضعت الفانوس أمامه، فارتجفت فيه الأسئلة.','At the top stands a great cold lamp. You set the lantern before it, and the questions tremble inside.'],
  {choice:[{t:['أبدأ بسؤالي: من أنا، ومن أين جئت؟','I’ll start with my own: who am I, and where did I come from?'],set:{light:'own'},go:'endA'},{t:['أبدأ بأسئلة أهل الميناء كلها معًا.','I’ll start with all the harbor folk’s questions together.'],set:{light:'all'},go:'endB'}],ask:['بأي سؤال [[تبدأ|تبدئين]]؟','Which question do you start with?']}],
 endA:[['tell','اشتعل ضوء صغير ثابت. ثم اشتعلت بجانبه أسئلة الآخرين، واحدًا بعد واحد.','A small, steady light caught. Then the others’ questions caught beside it, one after another.',{fx:'light'}],
  ['tell','وكلما اشتعل سؤال بدا شبيهًا بالذي قبله، كأنها كلها تسأل عن الشيء نفسه.','Each question that caught looked like the one before, as if they were all asking about the same thing.'],{go:'endC'}],
 endB:[['tell','اشتعلت المنارة دفعة واحدة، فرأى الصيادون في البحر نورًا لم يروه من قبل.','The lighthouse blazed all at once, and the fishers at sea saw a light they had never seen before.',{fx:'light'}],
  ['tell','أسئلة كثيرة، لكن النور الذي خرج منها كان نورًا واحدًا.','Many questions, yet the light that came out of them was one light.'],{go:'endC'}],
 endC:[{if:'companion',then:[['nawwar','جدّي كان محقًّا. لكن صار عندي سؤال أكبر: من أين جاء النور الأول؟','Grandpa was right. But now I have a bigger question: where did the first light come from?']],
   else:[['tell','ومن تحت رفع صخر رأسه، وسمعته يسأل الريح: من أين جاء النور الأول؟','Below, Sakhr looked up, and you heard him ask the wind: where did the first light come from?']]},
  ['tell','ومع الضوء ظهر في الأفق ما لم يره أحد من قبل: مدن كاملة على ظهور عمالقة نائمين.','And in the beam, something appeared on the horizon that nobody had seen before: whole cities on the backs of sleeping giants.',{fx:'giants'}],
  ['tell','وأحدهم فتح عينه.','And one of them opened an eye.'],
  ['sys','انتهى الفصل الأول، وحُفظ تقدّمك على هذا الجهاز. الفصل الثاني يأتي مع مدن العمالقة النائمين.','Chapter 1 complete, and your progress is saved on this device. Chapter 2 arrives with the Cities of the Sleeping Giants.',{fx:'done'}]]},
 // أسئلة أهل الميناء: سطران ثم السؤال
 q:{
  nada:[['أعجن الخبز كل فجر منذ عشرين سنة.','I’ve kneaded bread every dawn for twenty years.'],['لكني لم أصنع حبة قمح واحدة، ولا قطرة ماء، ولا شعاع الشمس الذي يُنضج السنابل.','But I never made a single grain of wheat, nor a drop of water, nor the sunlight that ripens the ears.'],['فمن صنعها؟','So who made them?']],
  sakhr:[['البحر يعطيني سمكه كل يوم، ولا يطلب مني شيئًا.','Every day the sea gives me its fish and asks for nothing.'],['أقول له شكرًا فلا يردّ. وأظن أنه ليس هو من يستحق الشكر.','I say thank you and it never answers. I don’t think it’s the one who deserves the thanks.'],['لمن أقول شكرًا إذن؟','So whom should I thank?']],
  layan:[['أرسم خرائط لكل شارع في الميناء، ولكل جزيرة رأيتها.','I draw maps of every street in the harbor and every island I’ve seen.'],['لكن الخريطة تأتي بعد الأرض دائمًا. لا أحد يرسم بحرًا قبل أن يوجد.','But a map always comes after the land. Nobody draws a sea before it exists.'],['فمن رسم الأرض قبل أن نرسمها؟','So who drew the land before we drew it?']],
  ghaida:[['سفن هذا الميناء جاءت من عوالم لا يعرف بعضها بعضًا.','The ships in this harbor come from worlds that don’t know each other.'],['ومع ذلك تبحر كلها بالريح نفسها، وتهتدي بالنجوم نفسها.','Yet they all sail on the same wind and steer by the same stars.'],['كيف تتفق عوالم لم تلتقِ قط على ريح واحدة؟','How do worlds that never met agree on one wind?']],
  badr:[['أحرس هذا الجسر منذ أربعين سنة.','I’ve kept this bridge for forty years.'],['والماء يمر تحته كل يوم، لم يتوقف مرة ولم يتأخر.','The water has passed beneath it every single day. It never stopped and was never late.'],['من يُجري هذا الماء وأنا نائم؟','Who keeps this water moving while I sleep?']],
  waddah:[['أشعل مئة مصباح كل مساء، وأطفئها كل صباح.','I light a hundred lamps every evening and put them out every morning.'],['لكني لم أشعل الشمس مرة، ولم أطفئ القمر مرة.','But I’ve never once lit the sun, nor put out the moon.'],['فمن يشعل ما لا يصل إليه أحد؟','So who lights what nobody can reach?']],
  munir:[['أغلي الماء فيصير بخارًا ويختفي.','I boil water, it turns to steam and vanishes.'],['ثم يعود مطرًا بعد أيام، كأنه يعرف طريق العودة.','Days later it comes back as rain, as if it knows the way home.'],['من علّم الماء طريق العودة؟','Who taught the water its way back?']]},
 got:['أضيف السؤال إلى الفانوس','The question joins the lantern'],
 // كلام عابر
 chat:{
  nawwar:[['المنارة هناك، في آخر الرصيف الشرقي. [[انظر|انظري]]، إنها مطفأة.','The lighthouse is over there, at the end of the east jetty. Look, it’s dark.']],
  nada:[['الخبز يخرج من الفرن مع الفجر.','The bread comes out of the oven at dawn.']],sakhr:[['الشباك تحتاج إلى صبر أكثر مما تحتاج إلى قوة.','Nets need more patience than strength.']],
  layan:[['هل رأيت الجزر في الأفق؟ لم أرسم نصفها بعد.','Have you seen the islands on the horizon? I haven’t drawn half of them yet.']],ghaida:[['سفينتي تعرف هذا الميناء أكثر مما أعرفه أنا.','My ship knows this harbor better than I do.']],
  badr:[['لا تركض على الجسر، حجارته قديمة.','Don’t run on the bridge. Its stones are old.']],waddah:[['المصابيح تحب أن تُشعل في وقتها.','Lamps like to be lit on time.']],munir:[['شاي بالنعناع؟ الكوب الأول مجانًا للمسافرين.','Mint tea? The first cup is free for travelers.']],
  jaber:[['هذه الصناديق جاءت من عالم البلور. إنها تغنّي إن هززتها.','These crates came from the Crystal World. They sing if you shake them.']],
  taym:[['جدّي يقول إن حوت سماء مرّ من فوق الميناء مرة!','My grandpa says a sky whale once flew over the harbor!']],jood:[['أنا أسرع من تيم. [[اسأله|اسأليه]]!','I’m faster than Taym. Ask him!']],
  samar:[['الحكايات لا تنتهي، بل تنتظر من يكملها.','Tales don’t end. They wait for someone to carry them on.']]},
 ui:{talk:['[[تحدّث|تحدّثي]]','Talk'],enter:['[[ادخل|ادخلي]]','Enter'],leave:['[[اخرج|اخرجي]]','Go out'],climb:['[[اصعد|اصعدي]] المنارة','Climb the lighthouse'],skip:['[[تخطَّ|تخطّي]]','Skip'],next:['التالي','Next'],
  exit:['خروج','Leave'],cont:['[[تابع|تابعي]] القصة','Continue the story'],restart:['[[ابدأ|ابدئي]] من جديد','Start over'],qs:n=>[`الأسئلة: ${n}`,`Questions: ${n}`],run:['[[اركض|اركضي]]','Run'],
  saved:['حُفظ تقدّمك','Progress saved'],load:['جارٍ تحميل الميناء…','Loading the harbor…'],house:['دار الحكايات','House of Tales'],light:['المنارة','The lighthouse'],
  help:['[[اسحب|اسحبي]] بإصبع على يسار الشاشة [[لتمشي|لتمشي]]، [[وأبعد|وأبعدي]] إصبعك [[لتركض|لتركضي]]. [[واسحب|واسحبي]] على يمينها [[لتدير|لتديري]] الكاميرا.','Drag on the left of the screen to walk, further to run. Drag on the right to turn the camera.']}}};
// نصوص مشتركة بين العوالم. Strings shared by every world.
TALES.ui=Object.assign(TALES.ch1.ui,{title:['حكايات النقطة والواحد','Tales of the Point and the One'],pick:TALES.ch1.pick,m:TALES.ch1.m,f:TALES.ch1.f,got:TALES.ch1.got,
 fly:['[[طِر|طيري]]','Fly'],seaMap:['خريطة البحر','Sea map'],here:['أنت هنا','You are here'],soon:['قريبًا','Coming soon'],close:['إغلاق','Close'],
 isl:{harbor:['ميناء الحكايات','The Harbor of Tales'],giants:['مدن العمالقة النائمين','Cities of the Sleeping Giants'],tower:['برج المرايا','The Tower of Mirrors'],isles:['أرخبيل الرحّالة','The Travelers’ Archipelago']},
 sailing:[['السفينة تشق البحر الكبير…','The ship cuts across the great sea…'],['والفانوس يضيء بأسئلتك في الظلام.','Your lantern glows with your questions in the dark.']],
 gotWing:['[[أخذت|أخذتِ]] جناح الريح: [[اضغط|اضغطي]] «طِر» مطوّلًا لتصعد، [[واتركه|واتركيه]] لتنزلق.','You have the Wind Wing: hold “Fly” to rise, let go to glide.'],
 splash:['سقطة في الماء! [[عدت|عدتِ]] إلى أقرب برّ.','Splash! Back to the nearest dry land.'],
 helpFly:['[[اضغط|اضغطي]] «طِر» مطوّلًا أو مفتاح المسافة لتصعد، [[واتركه|واتركيه]] لتنزلق.','Hold “Fly” or Space to rise; let go to glide.']});
// ميناء الحكايات بعد الفصل الأول: الإبحار. The harbor after chapter 1: setting sail.
TALES.harbor2={
 obj:{sail:['[[تحدّث|تحدّثي]] إلى الريّسة غيداء عند الرصيف','Talk to Captain Ghaida on the pier'],map:['[[افتح|افتحي]] خريطة البحر 🧭 [[لتبحر|لتبحري]]','Open the sea map 🧭 to set sail']},
 back:['[[عدت|عدتِ]] إلى ميناء الحكايات.','Back at the Harbor of Tales.'],
 d:{ghaidaSail:[{if:'sailOffered',then:[['ghaida','الريح ما زالت تهبّ من جهة العمالقة. [[افتح|افتحي]] خريطة البحر حين [[تشاء|تشائين]].','The wind still blows from the giants. Open the sea map whenever you like.']],else:[
  ['ghaida','حين اشتعلت المنارة، رأيتُ ما [[رأيته|رأيتِه]]: مدنًا كاملة على ظهور عمالقة نائمين.','When the lighthouse lit, I saw what you saw: whole cities on the backs of sleeping giants.'],
  ['ghaida','أبحرت في هذا البحر ثلاثين سنة، وكنت أظنها جبالًا.','I’ve sailed this sea for thirty years. I thought they were mountains.'],
  ['ghaida','ومنذ تلك الليلة والريح تهبّ من جهتهم، كأنها تنادي أحدًا.','Since that night the wind has blown from their side, as if it’s calling someone.'],
  ['ghaida','سفينتي جاهزة. هذه بوصلة البحر، وحين [[تشاء|تشائين]] نبحر.','My ship is ready. Here is the sea compass. We sail whenever you like.',{fx:'travel'}],
  ['sys','[[اضغط|اضغطي]] 🧭 أعلى الشاشة لتفتح خريطة البحر.','Tap 🧭 at the top of the screen to open the sea map.',{fx:'f:sailOffered'}]]}]}};

// القصة الكبرى: أبطال كل العوالم يجتمعون في ميناء الحكايات. The grand story: the heroes of every world gather in the harbor.
Object.assign(TALES.people,{ruba:['رُبى صانعة الطائرات الورقية','Ruba the kite-maker'],madar:['مَدار','Madar'],rayhana:['ريحانة أمينة الأرشيف','Rayhana the archivist']});
TALES.grand={
 arrive:['الليلة يجتمع أبطال كل العوالم في ميناء الحكايات.','Tonight the heroes of every world gather in the Harbor of Tales.'],
 obj:{gather:['[[اذهب|اذهبي]] إلى الساحة، فالجميع ينتظرك هناك','Go to the square; everyone is waiting for you there']},
 d:{gather:[
  ['samar','[[وصلت|وصلتِ]]! لم يجتمع أهل كل العوالم في هذا الميناء منذ زمن بعيد.','You’re here! The people of every world haven’t gathered in this harbor for a very long time.'],
  ['tell','وفي البحر خلف المنارة، رفع سَنَد رأسه من الماء ليسمع.','And out at sea beyond the lighthouse, Sanad lifted his head from the water to listen.'],
  ['nawwar','سؤالي كان: لماذا نحب النور قبل أن يعلّمنا أحد أن نحبه؟','My question was: why do we love light before anyone teaches us to?'],
  ['ruba','وسؤال مدينتنا: من يحمل العملاق الذي يحملنا؟','And our town’s question: who carries the giant that carries us?'],
  ['madar','وسؤالي: من أعطاني القوة؟ عرفت أنني مرآة، ولم أعرف بعدُ كل شيء عن النور.','And mine: who gave me strength? I learned I’m a mirror, but I don’t yet know everything about the light.'],
  ['rayhana','وكل الرحلات في أرشيفي، ما وقع منها وما كُتب وما تُخيّل، انتهت بسؤال.','And every journey in my archive, whether it happened, was written or was imagined, ended in a question.'],
  ['samar','[[انظر|انظري]] إلى فانوسك. أسئلة كثيرة، وكلما اشتعل سؤال صار يشبه الذي قبله.','Look at your lantern. Many questions, and each one that catches looks more like the one before.'],
  ['samar','كأنها كلها سؤال واحد، يُسأل بلغات كثيرة.','As if they were all one question, asked in many languages.'],
  {choice:[{t:['[[نرفع|نرفع]] الفانوس فوق الساحة ليراه الجميع','We raise the lantern above the square for all to see'],set:{lift:1},go:'lift'},
   {t:['[[نفتح|نفتح]] الفانوس [[ونطلق|ونطلق]] الأسئلة إلى السماء','We open the lantern and let the questions go up to the sky'],set:{free:1},go:'free'}],ask:['ماذا [[نفعل|نفعل]] بالأسئلة؟','What do we do with the questions?']}],
  lift:[['tell','[[رفعت|رفعتِ]] الفانوس عاليًا، فاشتعلت الأسئلة كلها معًا، وارتفع نورها فوق الميناء.','You raise the lantern high. All the questions catch at once, and their light rises above the harbor.',{fx:'finale'}]],
  free:[['tell','[[فتحت|فتحتِ]] الفانوس، فخرجت الأسئلة واحدًا واحدًا كاليراعات، وصعدت.','You open the lantern. The questions come out one by one like fireflies, and rise.',{fx:'finale'}]]},
 cine:[['ارتفعت الأسئلة كلها، فالتقت في نقطة واحدة فوق الميناء.','All the questions rose and met at a single point above the harbor.'],['كل العوالم خرجت من نقطة واحدة… والأسئلة كلها تعود إليها.','Every world came out of a single point… and every question returns to it.']],
 end:{ayah:'﴿اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ﴾',ref:['النور 35','Qur’an 24:35'],en:['','God is the Light of the heavens and the earth. (meaning)'],note:['النور هنا رمز، لا صورة.','The light here is a symbol, not a picture.'],
  stay:['[[تابع|تابعي]] التجوال في الميناء','Keep exploring the harbor'],home:['رحلة النقطة من البداية','The Point’s journey from the start']}};
