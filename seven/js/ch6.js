/* 番外《七個人的七年》高中篇 第六章：借住三十天 */
const CH6=String.raw`
# i1 | 第一天：一年的期限
@ set club eve
@ who rin reina akane tsumugi mio ruri yoruko
@ bgm calm
: 十二月十日，星期五。暖爐被踢了三下，才亮起來。它好像也老了一歲。
ruri normal: 九條玲奈。條件確認。成績，全學年第七名。學費以外的支出，自己負擔。一年期限，十二月二十四日。
akane happy: 全部過關！輕鬆啦！
: 玲奈沒有笑。她從書包裡，拿出了一個白色的信封。上面印著九條家的家紋。
reina cold: 父親寄來的。人在同一間房子裡，還特地用寄的。
: 裡面是一張行程表。畢業以後，要念哪一間大學，要進哪一間公司，要在幾月，跟哪一家的人吃飯。
: 一直寫到，三十歲。
tsumugi surprise: 三十歲……？
reina think: 他不是在生氣。他真的覺得，這樣是為我好。寫得很用心喔。連過敏的食物都寫了。
~ 一張寫得滿滿的表。每一格，都是為了對方好。
~ 我也寫過這種東西。
- 「妳看了以後，在想什麼？」
    reina sad: 在想，三十歲的我，住在哪裡。
    reina sad: 表上沒有寫。因為，他覺得那不用問。
    @ ask 1
    @ +reina 6
- 「我可以看看，三十一歲那一格嗎？」
    reina surprise: 沒有三十一歲啊。只寫到三十。
    rin normal: 那，三十一歲就是妳的。
    reina angry: ……也太晚了吧！我現在就要！
    : 她喊完以後，自己愣住了。
    @ st word 2
    @ +reina 6
- （把那張值日表的故事，再講一次）
    : 我說起了第三天，我寫的那張值日表。讓夜子擦走廊的那一張。
    yoruko think: 字很漂亮喔，那張。我還留著。
    rin surprise: 妳還留著！？
    reina think: ……寫的人，不知道對吧。被寫的那個人，腳會痛。
    @ +reina 5
    @ +yoruko 2

# i1_pm | 第一天：三萬八千圓的窗戶
@ set street eve
@ who rin reina
: 房屋仲介的玻璃窗前面。那張紙，還貼在那裡。三萬八千圓。邊邊有點捲起來了。
reina cold: 未成年，要有保證人。要押金。要家具。要……好多東西。
rin think: 差多少？
reina think: 十一萬四千圓。端麵，一百二十七碗。……不吃不喝的話。
: 她把額頭，靠在冰冰的玻璃上。
reina sad: 我不是討厭他。只是，在那間房子裡，我會變回，國中的那個我。
reina sad: 走進大門，背就會自己挺起來，嘴巴就會自己說出那種話。
~ 回到原來的地方，就會變回原來的自己。我懂。汐見的樓梯，我也繞了三年。

# i2 | 第二天：大門的外面
@ set street night
@ who rin mio akane tsumugi ruri yoruko
@ bgm sad
: 十二月二十四日，星期五。晚上九點。跟去年一樣的圍牆，一樣的雪。
: 今年，我們沒有擠成一團。我們站成一排，看著那扇門。
: 門打開了。玲奈走了出來。手上提著一個行李箱。只有一個。
@ who rin reina mio akane tsumugi ruri yoruko
reina normal: 談完了。
reina cold: 我說，謝謝您替我寫了那張表。可是，我想自己寫。
reina sad: 他說，那麼，就出去寫吧。
: 二樓的窗簾後面，有一個人影。站在那裡，沒有動。
akane cry: 玲奈……
reina angry: 不准露出那種表情！我是自己走出來的！不是被趕出來的！
: 她說完，往前走了三步。行李箱的輪子，卡在雪裡面，發出難聽的聲音。
reina cry: ……可是，我不知道，今天晚上要睡哪裡。
- 「來我家。」
    : 我說完，發現有五個人，同時說了一樣的話。
    ruri normal: 六票。……需要抽籤。
    @ all 1
    @ +reina 4
- 「一人五天。輪流。」
    ruri normal: 六個人，五天。合計，三十天。
    : 琉璃說完，大家都安靜了一下。然後，夜子先笑了出來。
    yoruko smile: 三十天啊。……很熟的數字呢。
    @ all 2
    @ flag plan30
- 「妳想先去誰家？」
    : 玲奈看著我們六個人，看了一圈。最後，停在紬的臉上。停了一下，就移開了。
    reina cold: ……隨便。
    rin normal: 不隨便也可以喔。
    reina sad: ……還不行。那個，要放在最後。
    @ ask 2
    @ +reina 5
    @ flag tsumugi_last
: 雪越下越大。我們推著那個行李箱，走在一整排腳印的中間。
: 我回過頭。二樓的燈，還亮著。

# i2_pm | 第二天：第一個五天
@ set room night
@ who rin reina
@ bgm calm
: 抽籤的結果，第一個是我家。
: 玲奈站在我的房間裡，抱著枕頭，左看右看。
reina think: ……這就是，全部？
rin normal: 全部。
reina surprise: 衣櫃呢？第二個房間呢？
rin normal: 沒有。
: 地板上鋪了棉被。關燈以後，她在黑暗裡面，翻了十七次身。
reina normal: 吶。御堂。
rin blink: 嗯？
reina shy: ……這裡，聽得到妳媽媽洗碗的聲音。
reina sad: 我家，聽不到。從我的房間，什麼都聽不到。
: 又過了一會兒。
reina cry: 聖誕快樂。
rin normal: 聖誕快樂。
: 第十八次翻身，沒有來。

# i3 | 第三天：馬克杯
@ set room day
@ who rin reina mio
@ bgm calm
: 一月十四日，星期五。玲奈已經住過四個人的家了。今天，是搬到澪家的日子，我去幫忙提行李。
: 她的行李，還是只有一個箱子。可是箱子的外面，多掛了一個袋子。
@ who rin reina mio
mio smile: 茜同學家的杯子，琉璃同學家的延長線，夜子同學家的湯匙。
reina cold: 那些人，硬塞給我的。
~ 她把每一個東西，都用報紙包得好好的。
: 可是，她的眼睛底下，黑黑的。手指上，貼了三個 OK 繃。
reina think: 在茜家，她弟弟半夜會唱歌。在琉璃家，三天沒有看見任何人。在夜子家，每一餐都有番茄。
reina sad: 大家都對我很好。……好到，我連馬桶都不敢沖得太大聲。
- 「在我家的時候，也是嗎？」
    reina sad: ……嗯。
    reina normal: 妳半夜起來三次，幫我蓋被子。我都醒著。
    rin surprise: 我以為妳睡著了！
    reina shy: 所以說！不要對我那麼好！我會不知道，要怎麼還！
    @ +reina 6
- 「被人幫忙，很累吧。」
    reina surprise: ……
    reina cry: 很累。超級累。……我以前，都不知道，被人幫忙的人，會這麼累。
    ~ 我想起了夜子。想起她收下毛巾的時候，總是要先罵一句。
    @ ask 1
    @ +reina 7
- 「那妳幫我洗碗。」
    reina think: 啥？
    rin normal: 我今天忘記洗早上的碗。八個人份。
    : 玲奈捲起了袖子。洗完以後，她的臉色，比剛才好了很多。
    @ +reina 5
    @ hp 5

# i3_pm | 第三天：一起過日子
@ set club eve
@ who rin akane reina ruri yoruko tsumugi mio
@ bgm calm
yoruko think: 在那裡的三十天，大家也是一起住的。那時候，沒有這麼累呢。
ruri normal: 分析。在監獄裡，每個人都沒有家。條件，相等。
ruri sad: 現在，六個人有家，一個人沒有。
: 沒有人說話。
akane think: 啊。……我每天都說「把這裡當自己家」。可是，會這樣說，就是因為，那裡不是她的家嘛。
: 玲奈坐在椅子上，把手放在膝蓋中間。
reina normal: 妳們不用想辦法。
reina sad: 只是，我想要一個，可以大聲沖馬桶的地方。

# i4 | 第四天：紬的家
@ set room day
@ who rin reina tsumugi
@ bgm tense
: 一月二十八日，星期五。最後的五天。紬的家。
: 玲奈站在玄關前面，站了十五分鐘。我陪她站著。她說，妳可以走了。我說，嗯。沒有走。
: 門打開了。紬的媽媽站在那裡。她看著玲奈，嘴巴動了一下，沒有發出聲音。
: 那個人，曾經在會議室裡，一直哭，一直哭。
reina sad: ……九條玲奈。
reina sad: 國中的時候，欺負紬同學的人，是我。撕掉筆記本的人，也是我。
: 她深深地低下頭。行李箱倒在地上，她沒有去扶。
reina cry: 我沒有資格，走進這個家。可是，如果沒有好好地說過這句話，我連站在門口，都……
? 紬的媽媽: ……那孩子，國中的時候，每天早上，都會說肚子痛。
: 她的聲音在發抖。
? 紬的媽媽: 我以為她是不想上學。我還罵了她。……我到現在，每天早上做便當的時候，都會想起來。
? 紬的媽媽: 我沒有辦法原諒妳。
reina cry: ……是。
: 雪從屋簷上掉下來，發出很輕的聲音。
@ who rin reina tsumugi
tsumugi normal: 媽媽。
: 紬站在走廊上。手上，拿著一雙拖鞋。淺紫色的，新的。
tsumugi sad: 不用原諒，也沒關係。我也還在想。
tsumugi normal: 可是，她每天早上都來說早安。從那個時候，到現在。四百八十七次。
tsumugi cry: 今天，外面很冷。……我想讓她進來。
: 紬的媽媽，看了自己的女兒很久。好像，第一次看見她一樣。
? 紬的媽媽: ……晚餐，是馬鈴薯燉肉。
? 紬的媽媽: 不可以挑食。
- （把倒掉的行李箱扶起來，交給紬）
    : 紬握住了行李箱的把手。我鬆開手。
    ~ 接下來的門，我不用進去。
    @ +tsumugi 6
    @ +reina 3
- 「玲奈。妳的手帕，掉了。」
    : 她低頭看。那條手帕，是一年級的五月，紬推給她的那一條。洗得很薄了，邊邊縫過兩次。
    : 紬的媽媽，也看見了。那是她買的手帕。
    @ +reina 5
    @ +tsumugi 4
- 「阿姨，打擾了。我先走了。」
    ? 紬的媽媽: 妳也留下來吃吧。……燉肉，煮太多了。
    : 我們四個人，坐在小小的餐桌旁邊。沒有人說話。馬鈴薯，煮得很鬆軟。
    @ hp 10
    @ +tsumugi 4
    @ +reina 3

# i4_pm | 第四天：半夜的便當
@ set corr day
@ who rin tsumugi
@ bgm calm
: 隔天。紬在走廊上，把一個便當盒舉到我的面前。眼睛亮亮的。
tsumugi happy: 御堂同學，妳看！
: 蛋捲，焦了一半。飯糰，形狀像石頭。海苔剪成了一隻……大概是貓。
tsumugi shy: 早上四點，廚房有聲音。我起來看，玲奈同學，跟媽媽，兩個人，站在一起捲蛋捲。
tsumugi sad: 媽媽說，「不對，火太大了」。玲奈同學說，「我知道」。媽媽說，「妳不知道」。
tsumugi cry: 然後，她們兩個，就不說話了，一直捲。捲了十二個。
: 她打開便當，咬了一口那個焦掉的蛋捲。咔嚓。蛋殼的聲音。
tsumugi smile: ……好吃。

# i5 | 第五天：保證人
@ set office day
@ who rin reina chizuru
@ bgm calm
: 二月十一日，星期五。三十天，早就過了。玲奈又輪了一輪。
: 校長室。桌上攤著的，是一間小公寓的合約。一房，三萬八千圓。
chizuru normal: 保證人的欄位，是空的呢。
reina cold: 問過了三個地方。都說，沒有大人簽名，就不能租。
: 校長把老花眼鏡戴上，把合約從第一行，讀到最後一行。讀了很久。
chizuru think: 五十年前，我從那個地方出來的時候，也沒有地方可以去。
chizuru sad: 有一個人，替我簽了名。月城老師。……他說，妳不用謝我。以後，換妳替別人簽。
: 她拿起鋼筆。可是，筆尖停在紙的上方，沒有落下去。
chizuru normal: 在那之前，九條同學。我想先問一件事。
chizuru normal: 妳的父親，知道妳要住在這裡嗎？
reina cold: ……沒有必要讓他知道。
- 「玲奈，要告訴他嗎？」
    reina sad: 告訴他，他會來把合約撕掉。
    rin think: 也許會。也許不會。
    reina think: ……撕掉的話，我就再簽一次。
    : 她拿出一張拉麵店的點菜單，在背面，寫了住址。字寫得很大。
    @ ask 1
    @ +reina 5
    @ flag tell_father
- 「不說的話，妳下次就要用跑的經過那扇門了。」
    reina surprise: ……
    reina cry: 妳這個人，說話真的，很不好聽耶。
    ~ 繞遠路繞了三年的人，說的話，大概不會太好聽。
    @ st word 2
    @ +reina 5
    @ flag tell_father
- （讓她自己決定）
    : 我沒有說話。校長也沒有說話。時鐘走了一圈，又走了一圈。
    reina normal: ……寄明信片。讓他沒辦法馬上回嘴。
    @ +reina 6
    @ flag tell_father
chizuru smile: 那麼，我就可以簽了。
: 藍黑色的墨水，在紙上慢慢地變乾。校長的字，跟五十三封信上的那個字，是一樣的。

# i5_pm | 第五天：沒有家具的房間
@ set flat eve
@ who rin reina akane tsumugi mio ruri yoruko
@ bgm title
: 四個半榻榻米。一個小廚房。窗戶外面，是電車的鐵軌。
akane happy: 哇——！什麼都沒有！
reina cold: 馬上就會有了啦！……大概，三年以後。
: 電車開過去。整個房間，喀噠喀噠地搖。
: 大家一個一個地，把手上的東西放下來。茜家的杯子。琉璃家的延長線。夜子家的湯匙。澪奶奶的棉被。我媽媽的鍋子。
: 最後，是紬。她把一盞小小的檯燈，放在窗戶旁邊。
tsumugi shy: 寫字的時候，用的。……我以前那一盞。
: 玲奈蹲下來，把插頭插進了延長線裡。
: 啪。燈亮了。
reina cry: ……好小的房間。
yoruko smile: 比七號牢房，大一點點。
: 忽然，玲奈站起來，走進廁所，關上了門。
: 嘩啦——！
: 好大的，沖水的聲音。
reina happy: 啊——！舒服多了——！
: 我們笑到樓下的人，用掃把敲了天花板。

# i6 | 第六天：寄來的箱子
@ set flat day
@ who rin reina yoruko
@ bgm heart
: 三月十七日，星期五。結業式的前一天。玲奈的房間裡，有了一張桌子，和三個顏色不一樣的坐墊。
: 門口，放著一個很大的紙箱。寄件人的地方，寫著「九條」。
reina cold: ……早上送來的。我還沒有打開。
yoruko think: 會不會是炸彈？
reina angry: 不是！……大概不是！
: 她用拉麵店的美工刀，割開了膠帶。
: 裡面，是冬天的被子。很厚，很貴的那一種。被子的中間，包著一個東西。
: 一個盤子。白色的。小孩子用的，邊緣畫著小兔子。
reina surprise: ……這個。我五歲的時候，用的。
: 盤子的下面，壓著一張紙。不是行程表。只有一行字，寫得很整齊。
: 「妳小時候，只要用這個盤子，就什麼都肯吃。注意不要感冒。」
: 電車開過去了。喀噠，喀噠。喀噠。
reina cry: 什麼嘛……。
reina cry: 他記得這種事……。那，早一點說啊。
- 「要用這個盤子，吃晚餐嗎？」
    reina cry: ……要。
    : 那天晚上，我們吃了烤焦的蛋捲。玲奈用那個小小的盤子，裝了三次。
    @ +reina 6
- 「回信，要寫什麼？」
    reina think: 「收到了」。……不對。「很暖」。……不對。
    : 她撕掉了五張點菜單。第六張，只寫了三個字。
    : 「吃飽了」。
    @ +reina 6
    @ st word 1
- （把窗戶打開一點，讓她一個人待著）
    : 我和夜子，走到了外面的樓梯上。坐在那裡，看著電車。
    yoruko normal: 吶。壞人的爸爸，好像也不是，全部都是壞的呢。
    yoruko sad: ……真麻煩。只要是人，就會這樣。
    @ +reina 4
    @ +yoruko 4

# i6_pm | 第六天：掉出來的簡介
@ set flat eve
@ who rin reina
@ bgm calm
: 夜子先回去了。我拿起書包的時候，有一樣東西，從側邊的口袋滑了出來。
: 薄薄的一本。封面，是雪地裡的校舍。
: 玲奈比我先撿了起來。
reina think: ……北方大學。教育學部。
rin surprise: 那個，是，車站免費拿的。
reina cold: 邊邊都翻爛了喔。
: 她沒有打開。她把簡介拍了拍，放回了我的手上。
reina normal: 其他人知道嗎？
rin sad: ……不知道。
reina normal: 澪呢？
: 電車開過去了。我沒有回答。
reina think: 妳去年，問過我「自己想怎麼做」。在蛋糕的前面，在所有人的面前。
reina cold: 我那時候，超級丟臉的。
reina normal: 所以，換妳了，御堂。
- 「我還沒有決定。」
    reina normal: 我也沒有叫妳現在決定。
    reina shy: ……只是，妳要是一個人決定了，我會生氣。到時候，用這個鍋子敲妳。
    @ +reina 5
- 「我怕說出來，就會變成真的。」
    : 說完以後，我才發現，這就是答案。
    reina sad: ……嗯。會變成真的喔。
    reina normal: 我說了「不」以後，花了一年半，才走到這個房間。很累。可是，廁所可以沖得很大聲。
    @ st word 2
    @ +reina 6
- 「拜託，先不要告訴澪。」
    : 玲奈看了我很久。
    reina sad: ……可以。可是，那是妳欠她的喔。不是我欠的。
    @ carry 2
    @ +reina 3
    @ flag hide_north
: 回家的路上，風有一點暖了。再過三個星期，我們就是三年級了。
@ chapter

# go_focus | 上課：專心聽
@ set class day
@ who rin
: 老師說，從今天開始，每個星期都有小考。全班發出了一樣的聲音。
@ st study 4
@ hp -8

# go_focus2 | 上課：專心聽
@ set class day
@ who rin ruri
ruri normal: 御堂凜。妳最近，國文和歷史的分數，上升了。數學，沒有變。
rin think: ……是嗎？
ruri think: 北方大學的考科，是國文，歷史，英文。……只是，剛好，查到的。
~ 我什麼都沒有說。她也什麼都沒有再說。
@ st study 4
@ +ruri 2
@ hp -8

# go_help | 上課：分組討論
@ set class day
@ who rin akane
: 分組作業是「介紹一種工作」。茜選了「運動防護員」。
akane happy: 就是在旁邊，第一個跑過去的人！幫受傷的人，貼貼布！
akane think: ……欸。這個，好像不錯耶。
@ st word 2
@ +akane 4
@ hp -6

# go_nap | 上課：補眠
@ set class day
@ who rin
: 夢見玲奈在分配馬桶的使用時間。醒來的時候，我在課本上寫了「請大聲」。
@ hp 18

# go_write | 上課：在筆記的角落寫字
@ set class day
@ who rin
: 我寫下六個名字，想著，要先告訴誰。
: 寫到「澪」的時候，筆芯斷了。
@ st word 3
@ hp -4

# hm_ramen | 打工：拉麵店
@ set ramen eve
@ who rin reina
: 玲奈的圍裙口袋裡，有一本小小的帳本。每一碗麵，都寫下來。
reina normal: 今天，三十一碗。電費，付掉了。
rin think: 還差什麼？
reina think: 衛生紙。……妳知道嗎，衛生紙，要錢耶。
@ yen 1400
@ hp -20
@ +reina 5

# hm_ramen2 | 打工：拉麵店
@ set ramen eve
@ who rin akane reina
: 茜的護具拿掉了。她在店裡，小小地跳了一下。只有一下。
: 店裡所有的客人，都鼓掌了。
akane cry: 謝謝大家！今天加蛋免費！
: 店長從廚房裡說，不免費。
@ yen 1200
@ hp -16
@ +akane 5

# hm_book | 打工：舊書店
@ set books eve
@ who rin tsumugi
tsumugi normal: 媽媽問我，那本書裡，有沒有寫到她。
tsumugi sad: 我說，有一行。「媽媽每天做便當」。
tsumugi smile: 她說，那一行，要寫成「做得很好吃」。
@ yen 900
@ hp -10
@ +tsumugi 6

# hm_book2 | 打工：舊書店
@ set books eve
@ who rin tsumugi yoruko
: 夜子坐在兒童書的角落，對著三個小學生唸故事。唸到恐怖的地方，三個人都躲到了她的背後。
tsumugi think: 書裡面，沒有那一段呢。她自己編的。
: 老闆說，下個星期六，也請她來唸。這次，算錢。
@ yen 900
@ hp -10
@ +yoruko 5
@ +tsumugi 2
@ flag story_job

# hm_rehab | 打工：復健中心櫃台
@ set rehab eve
@ who rin akane yoruko
: 茜今天，是最後一次來復健。她在排行榜的紙上，用紅筆，把自己的名字劃掉了。
: 然後，她在最下面，寫了新的一行。「見習加油員　早乙女茜　每週三」。
yoruko surprise: ……妳還要來喔？
akane happy: 當然！我說過會回頭的嘛！
: 夜子把臉轉過去，看著窗外。看了好久。
@ yen 1000
@ hp -10
@ +akane 5
@ +yoruko 5

# hm_lib | 圖書室：念書
@ set library eve
@ who rin mio
: 澪的筆記本，標題寫著「入學考試」。她看見我，用手蓋住了學校的名字。
: 我也把自己的筆記本，往裡面推了一點。
: 兩個人都看見了對方的動作。兩個人，都沒有說。
@ st study 5
@ hp -8
@ +mio 2

# hm_lib2 | 圖書室：念書
@ set library eve
@ who rin ruri akane
: 琉璃製作了「早乙女茜專用歷史年表」。每一個事件，都配了一種食物。
akane happy: 明治維新是牛肉鍋！記住了！
ruri normal: 記憶率，由百分之十一，提升到六十。
@ st study 5
@ hp -8
@ +ruri 3
@ +akane 3

# hm_dojo | 道場：揮竹刀
@ set dojo eve
@ who rin
: 水野今天，終於可以揮了。她揮了一下，回頭看了一下。揮了一下，回頭看了一下。
: 師父說，沒看過這麼忙的劍道。
@ st body 3
@ hp -14

# hm_walk | 閒晃：河堤
@ set river eve
@ who rin yoruko
yoruko think: 吶。我們兩個的番茄，去年是我輸了。青椒，我吃了。
yoruko cold: 很難吃。
yoruko normal: 今年，再比一次。……明年的份，也先約好？
: 我張開嘴巴，想說「好」。明年的夏天，我會在哪裡呢。
rin think: ……好。
: 說出來的時候，慢了一秒。夜子聽見了那一秒。她沒有說什麼。
@ hp 8
@ +yoruko 5

# hm_walk2 | 閒晃：商店街
@ set street eve
@ who rin mio reina
: 陪玲奈買家具。舊貨店裡，澪坐在每一張椅子上試了一次。
mio normal: 這一張，坐久了腰會痛。這一張，太低了，站起來膝蓋會不舒服。……這一張。
reina think: 妳是椅子的醫生嗎。
: 三百圓的椅子。玲奈後來說，那是房間裡，最貴的東西。
@ hp 4
@ +mio 4
@ +reina 3

# hm_walk3 | 閒晃：車站
@ set street eve
@ who rin
: 車站的月台。我查了一下。到北方大學，要先坐三個小時的車，換飛機，再坐一個半小時的車。
~ 如果有人發燒了，我趕不回來。
~ 如果我發燒了，也沒有人會來按門鈴。
: 電車來了，又走了。我在長椅上，坐到第四班車。
@ hp 2

# hm_let | 寫信：四百一十七個人
@ set club eve
@ who rin ruri tsumugi yoruko
: 冬子女士寄來了一箱魚乾。八重女士寄來了一箱橘子。兩個箱子裡，都放了一樣的字條。
: 「還記得這個人嗎？」下面，是另外三個名字。
ruri surprise: ……連鎖反應。
: 名冊上，又多了三個人的地址。
@ st word 2
@ hp -8
@ +ruri 4
@ +tsumugi 2

# hm_let2 | 寫信：四百一十七個人
@ set club eve
@ who rin mio
: 有一封信，是在醫院的孫子代筆的。「奶奶說，那裡的保健室，有一個很溫柔的人。」
mio cry: ……是她。寫日記的人。
: 澪把那封信，看了好多次。信的最後，有一個名字。護士的名字。
mio smile: 終於，知道妳叫什麼了。
@ st word 1
@ hp -8
@ +mio 6
@ flag nurse_name

# oy_chat1 | 群組：第一天
@ chat
reina: 行程表，拍給妳們看
: 照片。密密麻麻的，一直到三十歲。
akane: 二十七歲那邊寫了「學騎馬」耶！好好喔！
reina: 妳去學啊！！
ruri: 該表格，錯字，零。用心程度，高。
yoruko: 所以才麻煩呢
- 「二十四日，我們會在門口。」
    rin: 二十四日，我們會在門口。
    reina: ……不要感冒就好
    @ +reina 3
- 「三十一歲的那一格，要寫什麼？」
    rin: 三十一歲的那一格，要寫什麼？
    reina: 「睡到中午」
    @ all 1
@ hp 18

# oy_chat2 | 群組：第二天
@ chat
mio: 玲奈同學，睡得著嗎？
: 「九條玲奈」沒有回。
rin: 睡著了。
akane: 太好了
tsumugi: 太好了
ruri: 太好了
yoruko: 她有沒有說夢話？
- 「有。」
    rin: 有。她說「歡迎光臨」。
    : 六個「笑」的貼圖。
    @ all 1
- 「沒有。」
    rin: 沒有。睡得很熟。
    mio: 嗯。……晚安
    @ +reina 3
@ hp 18

# oy_chat3 | 群組：第三天
@ chat
akane: 玲奈！我弟弟說，要把唱歌的時間，改到晚上八點以前！
yoruko: 我家，明天沒有番茄。……大概
reina: 不用這樣啦！！
reina: 妳們越這樣，我越
: 訊息斷在那裡。
ruri: 越？
reina: ……越不想搬走，可是又一定要搬走
- 「那就搬去，我們可以去玩的地方。」
    rin: 那就搬去，我們可以去玩的地方。
    reina: 會收門票喔
    @ +reina 4
- 「先去問問看保證人的事吧。」
    rin: 先去問問看保證人的事吧。
    reina: 嗯。……下個星期，問
    @ ask 1
@ hp 18

# oy_chat4 | 群組：第四天
@ chat
tsumugi: 現在，隔壁房間，有玲奈同學的呼吸聲
tsumugi: 國中的時候，光是聽到她的腳步聲，我就會想吐
tsumugi: 現在，我在想，她的棉被夠不夠厚
: 有一會兒，沒有人回。
yoruko: 紬，很厲害
yoruko: 我也想變成那樣。慢慢地
- 「晚安，紬。」
    rin: 晚安，紬。
    tsumugi: 晚安。……今天的日記，寫了九頁
    @ +tsumugi 4
- 「她的棉被，夠厚嗎？」
    rin: 她的棉被，夠厚嗎？
    tsumugi: 媽媽剛剛，拿了一件毛毯進去
    @ +tsumugi 4
@ hp 18

# oy_chat5 | 群組：第五天
@ chat
reina: 第一天，一個人
reina: 電車最後一班，零點十二分
reina: 好吵
reina: 好安靜
akane: 到底是哪一個！
reina: 兩個都是
- 「要打電話嗎？」
    rin: 要打電話嗎？
    reina: ……不用。但是，群組不要關
    ruri: 二十四小時，開放中。
    @ +reina 5
- 「開燈睡吧。紬的檯燈。」
    rin: 開燈睡吧。紬的檯燈。
    reina: 開著啊。早就開著了
    tsumugi: ……嗯
    @ +reina 3
    @ +tsumugi 3
@ hp 18

# oy_chat6 | 群組：第六天
@ chat
reina: 棉被，好重。太高級了
akane: 給我蓋！！
yoruko: 明天結業式。二年級，結束了呢
ruri: 剩餘，三百六十五日。
: 茜正要送出的貼圖，好像停住了。
tsumugi: 琉璃同學，那個數字……
ruri: 抱歉。習慣。
- 「三百六十五天，很長喔。」
    rin: 三百六十五天，很長喔。
    mio: 嗯。很長
    ~ 她隔了十一秒，才回。我也是，想了十一秒才送出去的。
    @ all 1
- 「晚安。」
    rin: 晚安。
    mio: 晚安，凜
    @ +mio 2
@ hp 18

# pj_mio | 賀年卡：給澪
: 「澪。新年快樂。今年，我有一件事想跟妳說。……還沒有寫好。凜」
: 我看著這張卡片，看了一個晚上。最後，換了一張。
: 「澪。新年快樂。今年也請多多指教。凜」

# pj_akane | 賀年卡：給茜
: 「茜。新年快樂。妳跳了一下。我也想拍手，所以寫在這裡。啪啪啪。凜」

# pj_tsumugi | 賀年卡：給紬
: 「紬。新年快樂。拖鞋是淺紫色的，選得真好。凜」

# pj_reina | 賀年卡：給玲奈
: 「玲奈。新年快樂。這張寄到新的地址。希望，是第一封。凜」

# pj_ruri | 賀年卡：給琉璃
: 「琉璃。新年快樂。妳查到的事，謝謝妳沒有說。凜」

# pj_yoruko | 賀年卡：給夜子
: 「夜子。新年快樂。明年的番茄，我想好好回答。再等我一下。凜」

# rj_mio | 回信：澪
: 紙星星，這次有兩顆。一顆裡面寫著：「今年也請多多指教。」
mio think: 另一顆，是空白的。……不小心，放錯了。
: 她的手，沒有捏袖子。可是，她把空白的那一顆，拿了回去。
@ +mio 4

# rj_akane | 回信：茜
akane happy: 啪啪啪，收到了！我也還妳！啪啪啪啪！
@ +akane 6

# rj_tsumugi | 回信：紬
tsumugi shy: 「我在店裡，站了一個小時才選好的。……被看見了，好高興。」
@ +tsumugi 6

# rj_reina | 回信：玲奈
reina cold: 電費的帳單，比妳早到一天。
reina shy: ……可是，不是帳單的，妳是第一封。貼在冰箱上了。
@ +reina 6

# rj_ruri | 回信：琉璃
ruri normal: 「沉默，不是沒有資料。是，等待輸入。」
@ +ruri 6

# rj_yoruko | 回信：夜子
yoruko think: 「好。我很會等的。妳也知道。」
@ +yoruko 6

# nn1 | 幕間：夜子
@ inter yoruko 十二月十日　舊的值日表
* yoruko normal: 那張值日表，我夾在外公的日記裡。摺了四折。
* yoruko think: 「夜子，擦走廊。」旁邊，畫了一個很小很小的笑臉。
* yoruko smile: 那時候，我只看見了「擦走廊」。過了一年，才看見那個笑臉。
* yoruko sad: 為妳好的人，跟害妳痛的人，常常是同一個人。
* yoruko normal: 玲奈的爸爸，在三十歲的旁邊，不知道有沒有畫笑臉。
* yoruko think: ……下次，叫她找找看吧。

# nn2 | 幕間：玲奈
@ inter reina 十二月二十四日　第十八次翻身以前
* reina think: 地板好硬。棉被有太陽的味道。
* reina sad: 走出那扇門的時候，我沒有回頭。我想，回頭就輸了。
* reina normal: 可是，走在前面的那個人，回頭了。
* reina normal: 我問她，在看什麼。她說，「燈還亮著」。
* reina cry: ……我知道啊。我背後的雪地，是亮的。
* reina sad: 他一直站在那裡吧。直到看不見我為止。
* reina cry: 笨蛋。會感冒的啦。……兩個都是。

# nn3 | 幕間：茜
@ inter akane 一月十四日　八點以前的歌
* akane think: 我以為，我很會照顧人。
* akane sad: 玲奈在我家的時候，我每天都說「不要客氣」。說了五天，大概說了五十次。
* akane think: 我膝蓋痛的時候，大家每天都說「加油」。我在心裡，罵了好多次。
* akane surprise: ……啊。是一樣的耶。
* akane normal: 對的話，說太多次，會變成石頭。
* akane smile: 下次，我就說一次。然後，去坐在旁邊。

# nn4 | 幕間：紬
@ inter tsumugi 一月二十八日　隔壁的呼吸
* tsumugi normal: 牆壁的另一邊，有人在翻身。輕輕的，怕吵到我們。
* tsumugi sad: 國中的時候，我在這個房間裡，寫過一封信。沒有給任何人看過。
* tsumugi sad: 「如果明天，她不見了就好了。」
* tsumugi cry: 今天，她在隔壁，說夢話。說「早安」。晚上十一點。
* tsumugi think: 我把那封信找出來，看了一次。寫的人，好可憐。好想抱抱她。
* tsumugi normal: 我沒有把信撕掉。我在背面，寫了今天的日期。
* tsumugi smile: 「她來了。媽媽煮了馬鈴薯燉肉。妳，辛苦了。」

# nn5 | 幕間：琉璃
@ inter ruri 二月十一日　空房間的錄音
* ruri normal: 錄音。地點，九條玲奈的新房間。家具，零。回音，零點八秒。
* ruri think: 放了杯子以後，零點七秒。放了棉被以後，零點四秒。七個人坐下來以後，零點一秒。
* ruri normal: 結論。一個地方變成家，需要的東西，可以測量。
* ruri sad: ……御堂凜的房間，今天，我經過的時候，聽了一下。
* ruri sad: 書架，有一格是空的。她開始整理東西了。
* ruri think: 那個房間的回音，變長了。零點零三秒。

# nn6 | 幕間：澪
@ inter mio 三月十七日　兩顆星星
* mio normal: 空白的那一顆，不是放錯的。
* mio sad: 我想寫，「凜，妳是不是有話要說」。想寫，「我也有」。
* mio sad: 然後，就變成空白的了。
* mio think: 凜的筆記本，最近，都會往裡面推。國文，歷史，英文。
* mio cry: 凜看著車站海報的時候，會把手插進口袋。她緊張的時候，都會這樣。
* mio normal: 我都知道喔。因為，我看了她十二年。
* mio think: 她想去的地方，在北邊。我想去的地方，在南邊。
* mio cry: ……只要有一個人，放棄就好了。
* mio smile: 我很會的。我最會，這個了。
`;
