/* 番外《七個人的七年》高中篇 第二章：拆掉，或者留下 */
const CH2=String.raw`
# e1 | 第一天：公布欄上的紅線
@ set corr day
@ who rin mio yoruko akane
@ bgm calm
: 七月十日，星期五。期末考的成績和一張新的公告，貼在同一面公布欄上。
@if study>=30
    akane surprise: 御堂，全學年第九名！一個月沒來上課的人，第九名！
    rin normal: 妳進步的分數比我多。我看了。
    akane shy: ……妳有看我的喔。
@else
    @if study>=18
        akane happy: 御堂在中間！我也在中間！……的下面一點！
        rin normal: 沒有補考就好。
    @else
        akane cry: 御堂，我們兩個都要補考……
        rin sad: 嗯。暑假的第一個禮拜，學校見。
: 旁邊的那張公告，字很小。可是大家都停在它的前面。
: 「舊校舍（舊月見坂女子感化院）改建說明。理事會提案：全棟拆除，興建新教學大樓。」
~ 校長給我們看過的那張圖，還有黑色的線。這一張，全部都是紅色的。
? 男同學: 拆掉最好啦。聽說那裡鬧鬼。
? 女同學: 那裡以前關過人耶。想到就毛毛的。
: 夜子站在人群的最外面，把那張公告從頭到尾看完了。她沒有說話。
- 「夜子。妳還好嗎？」
    yoruko smile: 很好啊。……看起來不好嗎？
    rin normal: 看不出來。所以才問。
    yoruko think: 那，等我自己看出來了，再告訴妳。
    @ ask 1
    @ +yoruko 4
- 「還沒有決定。公告上寫的是『提案』。」
    rin normal: 秋天才投票。還有時間。
    akane happy: 那我們就在秋天以前，想出一個超厲害的！
    : 夜子看著我，好像想說什麼。上課鐘響了。
    @ carry 1
- （先不說話，站到她旁邊）
    : 我走過去，和她一起看著那張紙。人群慢慢地散了。
    yoruko normal: 吶。「全棟」這兩個字，寫起來好短喔。
    @ +yoruko 5
    @ ask 1

# e1_pm | 第一天：第二次會議
@ set club eve
@ who rin tsumugi ruri reina mio akane yoruko
: 鳥籠會的準備室。電風扇轉一圈，紬的稿紙就飛起來一次。
ruri normal: 整理。理事會，九人。贊成拆除，目前五人。投票日，十月十九日。
tsumugi think: 校長說，十月十日的文化祭，我們可以辦展覽。理事們都會來看。
reina cold: 也就是說，三個月，讓五個大人改變主意。
akane think: 欸，可是……我們要他們改成什麼？
: 電風扇轉了一圈。沒有人回答。
~ 對喔。我們都知道自己反對什麼。可是我們想要什麼，還沒有人說過。
mio normal: 暑假的時候，回去看一次，好不好？
: 她說的是「回去」。
rin normal: 嗯。先看清楚。再說。

# e2 | 第二天：夏日祭典
@ dress y
@ set festival night
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm title
: 七月二十四日，星期五。暑假的第一個祭典。
akane happy: 大家都穿了！七個人都穿了！要拍照！琉璃！
ruri normal: 已拍攝。十二張。其中十一張，茜閉著眼睛。
reina shy: 這、這是向店裡租的。我自己打工的錢。……看什麼。
tsumugi smile: 很適合喔，玲奈同學。
: 玲奈把扇子打開，擋住了臉。扇子拿反了。
yoruko think: 人好多喔。……我走慢一點，妳們先去。
: 她說得很輕鬆。木屐的帶子，勒著她的左腳。
- 「我們也走慢一點。」
    rin normal: 七個人，用最慢的那一個人的速度走。
    yoruko surprise: 那會走到天亮喔。
    akane happy: 那就吃到天亮！
    @ ask 1
    @ all 1
- 「要不要換鞋子？」
    : 澪從袋子裡，拿出了一雙平底的布鞋。
    mio shy: 我想，也許會用到。……擅自帶來的，對不起。
    yoruko cry: ……妳上次來醫院的時候，偷看了我的尺寸對不對。
    mio surprise: 沒、沒有偷看……是，剛好看到。
    @ +mio 3
    @ +yoruko 4
- 「我幫妳拿東西。」
    : 我伸出手。夜子把手上的東西給我。是一隻空的紙杯。
    yoruko smirk: 好重喔，謝謝妳。
    rin normal: ……不客氣。
    @ +yoruko 2

# e2_pm | 第二天：蘋果糖的歌
@ dress y
@ set festival night
@ who rin yoruko akane mio
@if yen>=600
    - 去玩射擊攤（600 圓）
        @ yen -600
        @ shoot
        @if shoot_ok
            : 啪。最上面那一排的貓玩偶，搖了兩下，掉了下來。
            : 表情很臭。跟琉璃上次夾到的那一隻，好像是一對。
            : 我把它放到玲奈的手上。她抱得很緊，說只是暫時保管。
            @ +reina 4
            @ flag cat2
        @else
            : 三發，全部落空。老闆說，小姐，妳瞄得太認真了。
            : 琉璃接過去，沒有瞄準，啪的一聲，打中了一盒牛奶糖。七個人分，剛剛好。
            @ +ruri 3
    - 去撈金魚的攤子看看
        : 茜撈破了十一張紙網。紬蹲在旁邊，把每一條金魚的名字都取好了。
        tsumugi smile: 這一條是「逃走的逗號」。
        @ +akane 2
        @ +tsumugi 3
@else
    : 我的錢包裡只剩下零錢。茜撈金魚，撈破了十一張紙網，大家蹲在旁邊幫她加油。
    @ all 1
: 走到最後面的時候，風裡面有一股甜甜的味道。
: 蘋果糖的攤子。頭髮花白的老奶奶，攪著鍋子裡的糖漿，一邊哼著歌。
yoruko surprise: ……這首歌。
@if i_letters
    : 攤子後面，還有另一個人。白色的頭髮，淺紫色的浴衣，正在很認真地把蘋果插上竹籤。
    chizuru shy: ……看什麼。校長也有暑假。
    : 老奶奶笑了。她哼到一半，停下來，旁邊的人就接著唱下去。
    : 五十三封信送到以後，才過了兩個多月。她們說話的樣子，好像昨天才在走廊上分開。
    yoruko cry: 外公。……你看，她們兩個，都好好的。
    @ flag reunite
@else
    : 前半段，然後停住了。她歪著頭，又從頭開始哼。
    : 夜子慢慢地走過去，輕輕地，把後半段接了下去。
    : 攪著糖漿的手，停了。
    ? 老奶奶: ……妹妹，妳怎麼會這一段？
    yoruko sad: 外公教我的。他說，是從前，一個會唱歌的女孩子教他的。
    ? 老奶奶: 這樣啊。……那個人，後半段老是唱錯。後來走散了，我就只記得前面了。
    ~ 「我在那裡，弄丟過一個朋友五十年。」我想起了校長說話時，放在設計圖上的那隻手。
    - 「奶奶。有一個人，可能在找妳。」
        : 她沒有問是誰。她把手在圍裙上擦了又擦。
        ? 老奶奶: ……她，過得好嗎？
        rin normal: 她每天早上，站在校門口等學生。
        ? 老奶奶: 哎呀。那個人，還是那麼愛等人。
        @ st word 1
    - 「明天，我可以帶一個人來買蘋果糖嗎？」
        ? 老奶奶: 要看那個人，想不想來呀。
        rin normal: 我會先問她。
        : 她笑了。眼睛旁邊的皺紋，像扇子一樣打開。
        @ ask 2
    : 隔天傍晚，校長一個人走進了祭典的會場。我們躲在金魚攤的後面。
    : 她站在十步遠的地方，站了七分鐘。然後，哼起了那首歌的後半段。唱錯了兩個音。
    : 老奶奶抬起頭。
    ? 老奶奶: ……就是這裡。妳每次都在這裡唱錯。
    : 沒有人再聽得見她們說了什麼。因為七個人裡面，有四個人哭得太大聲了。
    @ flag reunite
@ set festfw night
@ who rin mio yoruko akane tsumugi reina ruri
: 煙火升上去了。咚的一聲，過了一會兒，胸口才跟著震動。
yoruko sad: 病房的窗戶，只看得見光。……原來，聲音會慢一點到。
mio smile: 因為很遠嘛。可是，會到的。

# e3 | 第三天：回去的人
@ set hall day
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm tense
: 七月三十日，星期四。舊校舍的大門，現在用一條黃色的繩子圍著。
: 校長給了我們一把鑰匙，和七頂安全帽。茜的那一頂，馬尾塞不進去。
ruri normal: 任務。拍攝現況，記錄尺寸，列出「想留下的」與「不想留下的」。
akane think: 好奇怪喔。門是開的，可是……我剛剛還是停下來，看了一下有沒有鎖。
: 沒有人笑她。因為大家都做了一樣的事。
: 七個人分頭走。約好一個小時以後，在中央大廳集合。我要先去哪裡？
- 我們的牢房
    : 七號牢房。牆上的刻痕還在。澪摸著那一道一道的線，摸到最後幾道的時候，停了下來。
    mio smile: 這裡，凜刻得比較淺。
    rin think: 那時候，手沒有力氣。
    mio normal: 不是喔。是因為，妳後來都等我睡著才刻。怕吵醒我。
    ~ ……她是醒著的啊。
    @ +mio 4
    @ flag visit_cell
- 食堂
    : 紬坐在她以前的位子上，對面是空的。她把一張紙攤在桌上，正在畫每個人坐的地方。
    tsumugi sad: 閉上眼睛的話，還聽得到湯匙的聲音。
    tsumugi think: 很可怕的地方，和很想念的地方，畫在圖上，是同一格。……要怎麼上顏色才好呢。
    @ +tsumugi 4
    @ flag visit_table
- 樓梯口
    : 茜站在中央大廳的樓梯前面。安全帽歪歪的。
    akane normal: 我以前半夜都在這裡跑。每次跑到這裡，就會停下來。
    rin normal: 我知道。我看過。
    akane sad: 御堂。我想把它拆掉。……把這個樓梯，拆得一塊都不剩。
    : 她說得很小聲。我第一次聽見茜用那種聲音說話。
    @ +akane 4
    @ flag visit_stairs
- 鐘房
    : 夜子坐在齒輪的旁邊。手上拿著一塊布，擦著一根已經很乾淨的銅管。
    yoruko normal: 這裡是外公的。樓下是我的。
    rin think: 樓下？
    yoruko sad: 廣播，規則，把番茄切小塊的廚房。那一整棟的壞事，都是我的作品喔。……沒有人會想參觀的吧。
    @ +yoruko 4
    @ flag visit_clock

# e3_pm | 第三天：兩張清單
@ set hall eve
@ who rin akane reina yoruko tsumugi ruri mio
: 一個小時以後。紬在地上鋪了一張很大的紙，中間畫了一條線。左邊「留」，右邊「拆」。
: 大家輪流寫。寫的時候，誰都沒有看別人的。
: 寫完以後，七個人蹲下來，一起看著那張紙。
tsumugi surprise: ……咦？
: 「圖書室」，左邊三個，右邊沒有。「牢房」，左邊兩個，右邊三個。「中央大廳的樓梯」，左邊兩個，右邊兩個。
: 然後，右邊的最下面，有人用很漂亮的字寫著：「全部」。
~ 我認得那個字。規則第一條到第七條，都是用那個字寫的。
rin surprise: 夜子……
yoruko smile: 啊，被認出來了。
yoruko normal: 我覺得，那個五比四的五，說得對。拆掉比較好喔。

# e4 | 第四天：三比三
@ set club day
@ who rin akane reina yoruko tsumugi ruri mio
@ bgm tense
: 九月三日，星期四。第二學期的第一次會議。窗戶全開著，還是很熱。
ruri normal: 整理。希望留下的：一之瀨、我、白瀨。希望拆掉的：早乙女、九條、月城。
ruri normal: 三比三。御堂凜，未表態。
akane sad: 我不是討厭大家喔！只是……每次想到以後的新生，會在那個樓梯上跑來跑去，我就，沒辦法呼吸。
tsumugi sad: 可是，拆掉的話，就什麼都沒有了。五十年前的人，在牆上寫的字。我們刻的線。……會變成，好像沒有發生過。
reina cold: 沒有發生過最好。妳想讓別人付門票，來看妳哭過的地方嗎？
tsumugi cry: 我不是那個意思……！
ruri normal: 記錄被刪除之後，剩下的只有傳言。我看過那是什麼樣子。十一秒的那種。
reina angry: 妳說的跟我說的是兩回事！
: 聲音撞在一起。在裡面的時候，我們也吵過。可是那時候，門是鎖著的，吵完了還是得坐在同一張桌子吃飯。
~ 現在，門就在旁邊。誰都可以走出去。
: 夜子一直沒有說話。她把椅子往後推，站了起來。
yoruko normal: 吶，紬同學。妳們留下來的是紀念。我留下來的，是犯案現場喔。
yoruko cold: 以後每一個走進去的人，都會說，「就是這裡，有一個瘋掉的女孩子，把同學關了三十天」。
: 誰都說不出話。
yoruko smile: 今天，我先走了。……放心，明天還是會來上課的。
- （追上去）
    rin normal: 我去追她。……不是要說服她。
    : 樓梯走到一半，夜子就停下來等我了。因為她走得慢，我也沒有跑。
    yoruko sad: 妳站在哪一邊？
    rin normal: 還不知道。我只是不想讓妳一個人下樓梯。
    yoruko cry: ……那種話，要早三年說啦。笨蛋。
    @ +yoruko 6
    @ flag chase
- 「大家先不要投票。」
    rin normal: 今天說的，都是真的。真的東西跟真的東西，不能用幾比幾來算。
    reina think: 那要怎麼辦？理事會可是會投票的。
    rin sad: 我不知道。可是，我想先知道，「全部」這兩個字，她寫了多久。
    @ ask 2
    @ all 1
- 「我來想辦法，把兩邊合起來。」
    : 我在白板上畫了第三張圖。留一半，拆一半。畫得很快。
    mio normal: 凜。
    mio sad: 夜子同學的椅子，還是溫的喔。
    : 筆停在白板上。我又跑到大家的前面去了。前面什麼人都沒有。
    @ carry 2
    @ +mio 2
    @ flag half_plan

# e4_pm | 第四天：便利商店的門口
@ set street eve
@ who rin reina tsumugi
@ bgm calm
: 放學以後，便利商店的門口。玲奈和紬，一人站在垃圾桶的一邊。
reina cold: ……先說好，我不會改變主意的。
tsumugi sad: 我也、我也是。
: 安靜。冷氣的風，每次門打開就吹出來一下。
reina think: 可是，我剛剛說門票，那句，說得太過分了。
tsumugi surprise: ……
reina shy: 我買了兩支冰。其中一支，現在正在融化。所以，妳最好快一點拿走。
: 紬接過了那支冰。兩個人站著，一句話都沒有說，把它吃完了。
~ 意見還是不一樣。冰也還是融化了。可是，她們站在同一塊屋簷底下。
tsumugi smile: 玲奈同學。……以前，妳要是討厭我說的話，會把我的筆記本丟掉。
reina sad: ……嗯。
tsumugi normal: 今天，妳買了冰給我。
@ +reina 3
@ +tsumugi 3

# e5 | 第五天：展覽的名字
@ set club day
@ who rin tsumugi ruri mio akane reina yoruko
: 九月二十九日，星期二。離文化祭，還有十一天。
: 準備室的桌子上，堆著照片、錄音帶，還有茜從工地撿回來的一根鐵欄杆。
akane happy: 我問過工頭了！他說可以！超重的！
reina think: 所以，結論呢？要說服他們留，還是拆？
: 三比三。過了一個月，還是三比三。
- 「展覽，不要有結論。」
    rin normal: 我們自己都還沒有想清楚。那就把還沒有想清楚的樣子，展出來。
    ruri think: 左邊，想留下的理由。右邊，想拆掉的理由。中間，什麼都不放。
    mio shy: 中間放一個箱子，好不好？讓來看的人，也可以寫。
    @ ask 2
    @ flag ex_open
- 「夜子。妳想怎麼做？」
    : 大家都看向她。夜子轉著一支筆，轉了好幾圈。
    yoruko think: ……如果要展，那我要自己寫說明。每一塊牌子。
    yoruko normal: 「這個喇叭，是月城夜子用來騙人的。」像這樣。別人寫的，我不要。
    rin normal: 好。
    yoruko surprise: ……答應得好快。
    @ ask 1
    @ +yoruko 5
    @ flag ex_yoruko
- 「我先把企劃書寫好，大家再改。」
    : 三天，十二頁。我把它放在桌上的時候，眼睛底下是黑的。
    mio normal: 凜。我有意見。
    : 澪用紅筆，在第一頁的上面寫了：「凜睡了幾個小時？」
    @if pres_two
        ruri normal: 規則第一條，違反。社長單獨作業。拉麵，七碗。
        @ yen -2000
    @else
        ruri normal: 估計。三天，合計九小時。
    @ carry 2
    @ hp -20
    @ +mio 3
@if ex_open
    yoruko think: ……那個「拆」的牌子，我來寫。別人寫的話，會太客氣。
: 最後，在門口的那一張紙上，紬用毛筆寫下了展覽的名字。寫壞了六張。
: 「三十天，和之後的每一天」。

# e5_pm | 第五天：順序
@ set club eve
@ who rin ruri tsumugi
: 展板做好了。可是搬動的時候散了一地。琉璃盯著地板，一動也不動。
ruri sad: ……順序，亂了。
rin normal: 記得的吧？
ruri normal: 記得。可是，想讓妳排。上一次是我排的。那時候，我排錯了。
@ boards
@if boards_ok
    ruri smile: 正確。一秒都沒有少。
    @ +ruri 4
@else
    : 我們三個人蹲在地上，一張一張地討論，排到天黑。
    ruri normal: 完成。……花了比較久。可是，沒有剪掉的地方。
    @ +ruri 3

# e6 | 第六天：文化祭
@ set exhibit day
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm title
: 十月十日，星期六。文化祭。
: 早上九點，沒有人來。九點半，沒有人來。走廊的另一頭，鬼屋的隊伍已經排到樓梯口了。
akane cry: 我們輸給了假的鬼……
yoruko smirk: 真的鬼在這裡喔。
: 十點，第一個客人走進來了。是五月的時候，站在我桌子前面的那個女生。她叫小林。
? 小林: 我可以看嗎？……我是聽白瀨同學說的。
: 她從左邊開始看，看得很慢。看到中間的時候，拿起了紙和筆，想了很久。
: 後來，人就慢慢多了起來。有人看了五分鐘就走了。有人看了一個小時。
? 男同學: 這個「七個人的四十分」是什麼？
akane happy: 那個喔！是我們補課的平均分數！啊，不對，那是五十八！
: 角落裡，有幾個小學生圍成一圈。夜子坐在箱子上，正在壓低聲音說話。
yoruko smile: ……然後啊，那個女鬼打開門，發現裡面的人，在幫她留晚餐。
? 小學生: 然後呢然後呢！
yoruko normal: 然後，女鬼就哭了。因為湯很燙。
: 下午兩點，走廊忽然變得很安靜。
@ who rin yoruko mio reina
: 五個穿西裝的人走了進來。理事會。走在最前面的那一位，盯著那根鐵欄杆，皺起了眉頭。
? 理事: 說實話，我不太懂。把這種不愉快的東西擺出來，是想要我們怎麼做？
: 所有人都看著我。
@if word>=20
    ~ 奇怪。我居然不害怕。這幾個月，練習了好多次，把話說完。
- 「請留下一個地方。小小的就好。」
    rin normal: 我在那裡，知道了自己做過的壞事。如果全部拆掉，我怕自己有一天，會記成比較好聽的版本。
    rin normal: 不用留給別人參觀。留著，讓做錯過事的人，有一個地方可以回去看。
    @ keep 3
    @ flag talk_keep
- 「我希望拆掉。可是，請讓我們來拆。」
    rin normal: 有人一想到那個樓梯，就沒有辦法呼吸。我不想為了記住，讓她每天都經過那裡。
    rin normal: 可是，不要用機器，一天就把它推倒。請讓我們先一塊一塊地，把它看完。
    @ keep -3
    @ flag talk_tear
- 「我們七個人，意見不一樣。」
    rin normal: 三個人想留，三個人想拆。吵了一個多月，還沒有吵完。
    rin normal: 所以我想拜託各位的，不是留，也不是拆。是請再給我們一點時間。
    @ ask 2
    @ flag talk_time
: 理事沒有馬上回答。他走到右邊的展板前面，那裡有一塊牌子，字寫得很漂亮。
: 「想拆掉的理由。因為做壞事的人是我。月城夜子。」
? 理事: ……這個人，今天在嗎？
yoruko sad: 我在。
: 夜子站了起來。她的手扶著椅背，站得很直。
? 理事: 妳希望我們，照這塊牌子上寫的去做嗎？
yoruko think: ……
yoruko sad: 早上，是的。
yoruko cry: 可是剛才，有一個小學生問我，那個女鬼後來住在哪裡。
yoruko sad: 我回答不出來。

# e6_pm | 第六天：箱子裡的紙
@ set exhibit eve
@ who rin tsumugi mio akane reina ruri yoruko
@ bgm heart
: 傍晚。椅子疊起來了，走廊上飄著營火的味道。我們七個人，把中間那個箱子倒在地板上。
ruri normal: 一百零四張。
: 紬一張一張地念。
tsumugi normal: 「拆掉。蓋一個有冷氣的。」……「留下來。鬼屋可以用真的地方。」
akane think: 認真一點啦！
tsumugi think: 「我也做過對不起別人的事。我沒有地方可以回去看。」
: 沒有人說話。
tsumugi sad: 「請拆掉那個樓梯。有人在那裡跌倒過的話，就不要留了。」
: 茜把那一張拿過去，看了很久，放進了自己的口袋。
tsumugi surprise: 這一張……字好舊。是鋼筆寫的。
tsumugi sad: 「昭和的時候，我住在二樓，靠窗的第三張床。沒有跟任何人說過。今天，是我第一次寫下來。謝謝妳們，沒有把它說成是鬼屋。」
: 沒有名字。我們跑到走廊上去看，已經沒有人了。
@if reunite
    : 只有校長站在樓梯口，手上拿著一支蘋果糖，朝著校門的方向，深深地鞠了一個躬。
yoruko cry: ……好狡猾喔。
yoruko cry: 這樣，我就不能再說，那裡全部都是我的了。
: 她拿起筆，走到那張大大的紙前面。在右邊最下面的「全部」兩個字上，畫了一條線。
: 然後，沒有寫到左邊去。她在中間，寫了一個字。「等」。
yoruko normal: 還不是「留」喔。……等一下，再說。
: 茜想了想，也走過去，把自己的名字，從右邊移到了「等」。玲奈嘖了一聲，跟在後面。
~ 三比三，變成了三比三個「等」。這樣算前進了嗎？
mio smile: 凜。妳的呢？
: 筆遞到了我的手上。
- 寫在「留」
    : 我寫得很小。旁邊加了一行：「不是全部。和大家一起選。」
    @ keep 2
    @ flag mark_keep
- 寫在「拆」
    : 我寫得很小。旁邊加了一行：「不要忘記。用別的方法。」
    @ keep -2
    @ flag mark_tear
- 寫在「等」
    : 四個「等」。紬說，這樣看起來，好像在排隊。
    @ ask 1
    @ flag mark_wait
: 十月十九日，理事會的投票延期了。延到明年的春天。
: 理由那一欄，校長只寫了一句話：「學生們還在想。」
@ chapter

# bm_focus | 上課：專心聽
@ set class day
@ who rin
: 老師在講近代史。課本上有一行很小的字：「感化院制度，於昭和年間廢止」。
~ 一行。那麼多人住過的地方，在課本上，只有一行。
@ st study 3
@ hp -8

# bm_focus2 | 上課：專心聽
@ set class day
@ who rin mio
: 我發現自己的筆記變得很擠。因為旁邊多了好多問號。
mio normal: 凜的筆記，以前沒有問號的。
rin think: 不好讀嗎？
mio smile: 不會。……好像在跟我說話。
@ st study 3
@ +mio 1
@ hp -8

# bm_help | 上課：分組討論
@ set class day
@ who rin yoruko
: 小林把椅子搬過來，跟我們同一組。
? 小林: 月城同學，妳上次說「看情況」的那題，後來老師寫在黑板上了耶。
yoruko smirk: 我的經典名言。
: 她的耳朵，有一點點紅。
@ st word 2
@ st study 1
@ +yoruko 2
@ hp -6

# bm_help2 | 上課：分組討論
@ set class day
@ who rin mio
: 分組報告，輪到澪上台。她把紙星星握在手裡，握得都皺了。
mio shy: 我、我們這一組的結論是……
: 說到第三句的時候，聲音不抖了。說完以後，她看的不是我，是全班。
@ st word 2
@ +mio 4
@ hp -6

# bm_nap | 上課：補眠
@ set class day
@ who rin yoruko
: 醒來的時候，額頭上貼著一張便條紙。
: 「御堂凜，睡眠中。請勿參觀。門票三百圓。」
rin angry: ……夜子。
yoruko smile: 今天收入九百圓喔。
@ hp 16

# bm_write | 上課：在筆記的角落寫字
@ set class day
@ who rin
: 筆記本的角落，我寫下「留」和「拆」。中間空著一塊。
~ 如果把自己的名字放進中間，下面要寫什麼呢。
@ st word 3
@ hp -4

# bm_write2 | 上課：在筆記的角落寫字
@ set class day
@ who rin
: 反省文的第十張，今天寫完了。最後一句，改了好多次。
: 「我以後會記得回頭看。」太漂亮了，劃掉。「我會忘記。所以請提醒我。」
@ st word 3
@ ask 1
@ hp -4

# bs_home | 暑假：寫作業
@ set room day
@ who rin
: 蟬叫得很大聲。數學習題，一天三頁。
~ 以前的暑假，我都在七月就寫完了。今年，剩下的那幾頁，我想留到八月，跟大家一起寫。
@ st study 3
@ hp -6

# bs_sleep | 暑假：睡到中午
@ set room day
@ who rin
: 醒來的時候，太陽已經在正上方了。
~ 十五年來，第一次睡到中午。天空沒有掉下來。
@ hp 24

# bs_run | 暑假：陪茜晨跑
@ set river day
@ who rin akane
: 早上六點的河堤。茜跑在前面，每跑一百公尺，就倒著跑回來。
akane happy: 御堂好慢！可是姿勢好漂亮！像教科書！
rin blink: 妳……一共……跑了幾倍……
akane think: 那個啊，隔壁國中的隊伍，會來跟我們一起練習。有一個二年級的，好快喔。
akane sad: 前天，我輸給她了。
: 她說完，又笑著往前跑了。這一次，沒有跑回來接我。
@ st body 3
@ hp -14
@ +akane 5
@ flag akane_lost

# bs_doc | 暑假：整理舊資料
@ set library day
@ who rin tsumugi ruri
: 校史室搬來了四箱舊資料。灰塵飛起來，陽光變成一條一條的。
tsumugi surprise: 名冊……昭和五十一年。「第三床，愛哭。給她多一條被子。」是院長寫的。
ruri normal: 夜子的外公。
: 名冊的每一頁都有這種小字。誰怕黑，誰不吃胡蘿蔔。沒有一條，是規則。
@ st word 1
@ st study 1
@ hp -8
@ +tsumugi 3
@ +ruri 3
@ flag old_book

# cm_ramen | 打工：拉麵店
@ set ramen eve
@ who rin akane
: 夏天的拉麵店，比廚房還熱的地方，只有廚房。
akane blink: 我想……變成冰塊……
rin normal: 三號桌要冰水。
akane happy: 我去！我自己先喝一口再去！
: 店長在牆上，多貼了一張紙條：「茜特製・冷麵」。是她想出來的。賣得很好。
@ yen 1300
@ hp -20
@ +akane 4
@ st body 1

# cm_ramen2 | 打工：拉麵店
@ set ramen eve
@ who rin akane reina
: 門打開了。玲奈穿著圍裙站在那裡。圍裙燙得很平。
reina cold: 從今天開始，我也在這裡工作。……不准笑。
akane happy: 前輩！請叫我前輩！
reina angry: 誰要叫啊！……這個，要怎麼端？
: 第一天，她打翻了兩碗。第三碗，她端得像在端皇冠。客人對她鞠了躬。
@ yen 1200
@ hp -18
@ +reina 5
@ +akane 2

# cm_book | 打工：舊書店
@ set books eve
@ who rin tsumugi
: 紬把一疊稿紙遞給我。最上面寫著「第二天」。
tsumugi shy: 玲奈同學那一段，我問過了。她說，可以寫。但是有一個條件。
rin think: 什麼條件？
tsumugi smile: 「把我寫得漂亮一點。」……然後她又說，算了，照實寫就好。
@ yen 900
@ hp -10
@ st word 1
@ +tsumugi 5

# cm_book2 | 打工：舊書店
@ set books eve
@ who rin tsumugi mio
: 有個客人來賣書。是一本小小的詩集，最後一頁蓋著「月見坂女子感化院　圖書室」的章。
tsumugi surprise: 這個……是從那裡出來的。
: 客人說，是過世的奶奶的。她每年都會拿出來看一次，從來不說為什麼。
mio sad: 她把它，帶出來了呢。
: 紬用自己的薪水，買下了那本書。放在展覽的正中間。
@ yen 900
@ hp -10
@ +tsumugi 4
@ +mio 2
@ flag poem

# cm_rehab | 打工：復健中心櫃台
@ set rehab eve
@ who rin yoruko
: 醫師看著片子，對夜子說了一些話。她點點頭，說「我知道了」，說得很有禮貌。
: 走出來以後，她在櫃台前面站了一會兒。
yoruko normal: 他說，大概就到這裡了。不會再好很多了。
~ 我手上折到一半的毛巾，停住了。
- 「……會痛嗎？」
    yoruko think: 會啊。以後也會。
    yoruko sad: 可是，妳會問，對吧。
    rin normal: 會。
    yoruko smile: 那就好。只有一個人知道的痛，比較重。
    @ +yoruko 6
- （把毛巾遞給她）
    : 她把臉埋進毛巾裡。過了很久，才抬起頭來。
    yoruko cold: ……折得真醜。
    rin sad: 對不起。
    yoruko smile: 不用道歉。再折一條。
    @ +yoruko 6
@ yen 1000
@ hp -10
@ flag limit

# cm_rehab2 | 打工：復健中心櫃台
@ set rehab eve
@ who rin yoruko mio
: 澪也來了。她蹲在一位老奶奶的輪椅前面，幫她把襪子拉好。
mio smile: 這樣，就不會勒到了。
: 老奶奶握著她的手，一直說謝謝。護理師對我說，那個孩子，很會看哪裡不舒服呢。
yoruko think: 她也是這樣看我的。……五十三次。
~ 澪沒有發現我們在看她。她的眉毛，是我沒有見過的形狀。很認真，很安靜，不像在看我的時候。
@ yen 1000
@ hp -10
@ +mio 5
@ +yoruko 2
@ flag mio_care

# cm_lib | 圖書室：念書
@ set library eve
@ who rin ruri
: 琉璃的城堡旁邊，多了第二座城堡。上面貼著紙條：「御堂用」。
rin surprise: ……給我的？
ruri normal: 隔音效果，提升百分之十二。
: 兩座城堡中間，留了一個小小的洞。可以傳橡皮擦。
@ st study 3
@ hp -8
@ +ruri 5

# cm_lib2 | 圖書室：念書
@ set library eve
@ who rin reina
: 玲奈一個人坐在最裡面，桌上放著一本《民法入門》。
reina cold: ……不要告訴別人。
rin normal: 為什麼看這個？
reina think: 我想知道，未成年的人，要到幾歲，才可以自己簽名。
: 她翻頁的手指，沒有發抖。書上貼滿了便利貼。
@ st study 2
@ hp -8
@ +reina 5
@ flag reina_law

# cm_dojo | 道場：揮竹刀
@ set dojo eve
@ who rin
: 師父說，妳的刀，最近會停下來了。
rin think: ……是退步了嗎？
: 「是終於看得見對手了。」
@ st body 3
@ hp -16

# cm_dojo2 | 道場：揮竹刀
@ set dojo eve
@ who rin yoruko
: 夜子坐在場邊，拿著計數器，替我數。
yoruko normal: 三百一十二、三百一十二、三百一十三。
rin blink: 剛剛……重複了……
yoruko smile: 因為剛剛那一下，不好看。
@ st body 3
@ hp -16
@ +yoruko 3

# cm_walk | 閒晃：河堤
@ set river eve
@ who rin mio
: 澪在河堤上折草。草編成的小船，一艘一艘放進水裡。
mio normal: 這一艘是「拆」，這一艘是「留」。看哪一艘先沉。
rin think: 妳想用這個決定？
mio smile: 不是。只是，想幫它們兩個送行。
: 兩艘船並排著，漂過了橋。看不見的時候，都還沒有沉。
@ hp 8
@ +mio 4

# cm_walk2 | 閒晃：商店街
@ set street eve
@ who rin akane
: 運動用品店的櫥窗前面，茜盯著一雙跑鞋。
akane think: 國中的那一雙，我丟掉了。丟掉以後，又去垃圾場找回來。
akane sad: 可是已經穿不下了。腳自己長大了，都沒有跟我說一聲。
rin normal: 那就買新的。
akane smile: 嗯。……我要用自己的錢買。再洗四十二個晚上的碗！
@ hp 4
@ +akane 5

# cm_walk3 | 閒晃：河堤
@ set river eve
@ who rin ruri yoruko
: 琉璃戴著耳機，把麥克風對著河面。夜子在旁邊比了一個「噓」。
: 十分鐘以後，琉璃拿下耳機，遞給我。
: 水聲，蟲聲，遠遠的電車。然後，有人小聲地說「御堂走過來了，要不要嚇她」。
ruri normal: 證據，已保存。
yoruko shout: 妳怎麼連那個都錄了！
@ hp 8
@ +ruri 3
@ +yoruko 2

# cm_walk4 | 閒晃：車站
@ set street eve
@ who rin tsumugi reina
: 車站的書店。紬站在新人獎的海報前面，已經站了十五分鐘。
reina think: 投啊。
tsumugi surprise: 哇！……妳、妳什麼時候在的。
reina cold: 十五分鐘前。截止日是明年三月。妳的字數，早就夠了吧。
tsumugi sad: 可是，那不是只有我的故事……
reina normal: 那就把該問的人，一個一個問完。我已經說可以了。還剩幾個？
: 紬伸出手指頭，數了一下。
@ hp 4
@ +tsumugi 3
@ +reina 3

# cm_site | 改建工地：整理東西
@ set hall eve
@ who rin akane
: 舊校舍的工作，是把裡面的東西搬出來、貼標籤。工頭說，不知道要不要留的，就貼黃色。
: 一個下午，我們貼了四十一張黃色的標籤。
akane think: 御堂。……好像全部都是黃色的耶。
@ yen 1100
@ hp -18
@ st body 1
@ +akane 3

# cm_site2 | 改建工地：整理東西
@ set hall eve
@ who rin ruri tsumugi
: 二樓宿舍的床板背面，有人用指甲刻了很小的字。
: 「今天的飯有肉。」「明天，八重要回家了。」「我也想回家。」
tsumugi cry: 八重小姐……有回到家嗎。
ruri normal: 查得到。名冊有地址。……要查嗎？
rin think: 先問問看，她想不想被找到。
: 琉璃點點頭。她把那塊床板，貼上了藍色的標籤。藍色是她自己帶來的。
@ yen 1100
@ hp -16
@ +ruri 4
@ +tsumugi 2
@ flag yae

# cm_site3 | 改建工地：整理東西
@ set hall eve
@ who rin yoruko
: 夜子抱著一個箱子走出來。裡面是廣播用的麥克風，還有七張寫壞的規則。
yoruko think: 第一版的規則第三條，是「不可以挑食」。
rin surprise: 為什麼改掉了？
yoruko shy: 因為我自己不吃青椒。
: 她在箱子上，貼了一張黃色的標籤。想了想，又在旁邊寫上自己的名字。
@ yen 1100
@ hp -16
@ +yoruko 5

# nu_chat1 | 群組：第一天
@ chat
akane: 暑假！！還有十天！！
ruri: 距離投票，一百零一天。
reina: 妳就不能讓人開心三秒嗎
tsumugi: 我查了一下，「拆除」和「解體」和「撤去」，意思都有一點不一樣
yoruko: 哪一個比較不痛？
: 打字的符號，出現了又消失。出現了，又消失。
mio: 我覺得，每一個都會痛
- 「慢慢想。還有一百零一天。」
    rin: 慢慢想。還有一百零一天。
    ruri: 剩下一百天又二十三小時。
    @ all 1
- 「夜子，今天的晚餐吃什麼？」
    rin: 夜子，今天的晚餐吃什麼？
    yoruko: 咖哩。……番茄切得很小
    @ +yoruko 4
@ hp 18

# nu_chat2 | 群組：第二天
@ chat
ruri: 祭典照片，共兩百三十七張。已上傳。
akane: 我每一張都閉著眼睛！！為什麼！！
reina: 第六十八張刪掉。立刻。
tsumugi: 我覺得第六十八張很可愛……
reina: 刪掉！！
yoruko: 左腳起了一個水泡
yoruko: 好久沒有因為玩，起水泡了
mio: 明天，我帶藥過去
- 「第六十八張，我存了。」
    rin: 第六十八張，我存了。
    reina: 御堂！！
    @ +reina 3
- 「水泡，不要自己弄破。」
    rin: 水泡，不要自己弄破。
    yoruko: 是，教官
    @ +yoruko 2
    @ +mio 1
@ hp 18

# nu_chat3 | 群組：第三天
@ chat
: 今天，誰都沒有先說話。九點四十分，手機才震了一下。
yoruko: 我把氣氛弄壞了
yoruko: 對不起，寫了「全部」
tsumugi: 不用道歉的
akane: 我也寫了樓梯！
reina: 我寫了廁所。那個廁所沒有人想留吧
ruri: 同意。零票反對。
yoruko: 噗
- 「寫出來，比沒寫好。」
    rin: 寫出來，比沒寫好。
    mio: 嗯。
    @ all 1
- 「夜子，為什麼是全部？」
    rin: 夜子，為什麼是全部？
    yoruko: ……下次見面的時候，再說
    yoruko: 妳又問了耶。嗯。謝謝妳問
    @ ask 1
    @ +yoruko 4
@ hp 18

# nu_chat4 | 群組：第四天
@ chat
akane: 今天吵架了
akane: 可是我不想退群組
ruri: 無人提議退出。
tsumugi: 我也不想……
reina: 誰說要退了。煩死了。明天要帶傘，會下雨
mio: 謝謝玲奈同學
: 「月城夜子」的旁邊，一直沒有出現「已讀」。
: 十一點五十八分。
yoruko: 傘，我只有一把
yoruko: 很大
- 「那，借我躲一半。」
    rin: 那，借我躲一半。
    yoruko: 右半邊。左半邊是我的腳要用的
    @ +yoruko 4
- 「大家的傘合起來，有七把。」
    rin: 大家的傘合起來，有七把。
    akane: 可以蓋一個屋頂！！
    @ all 1
@ hp 18

# nu_chat5 | 群組：第五天
@ chat
tsumugi: 展覽的說明文，大家的都收到了
tsumugi: 茜同學的，只有一行。「樓梯很可怕。可是我在這裡學會停下來。」
akane: 不行嗎！我想了三天！
tsumugi: 我覺得，是最好的一篇
reina: 我的是一千二百字
ruri: 其中「不是」出現十九次。
reina: 妳數那個做什麼！
- 「玲奈的，我看完了。」
    rin: 玲奈的，我看完了。看了兩次。
    reina: ……哪裡寫得不好，說啊
    rin: 沒有。
    @ +reina 5
- 「明天一起搬展板。」
    rin: 明天一起搬展板。
    mio: 我會帶手套，七雙。
    @ +mio 3
@ hp 18

# nu_chat6 | 群組：第六天
@ chat
akane: 營火好大！！我的頭髮有烤地瓜的味道！！
ruri: 訪客，三百一十二人。鬼屋，九百人。
yoruko: 明年贏過他們
tsumugi: 明年，也要辦嗎？
yoruko: ……啊
yoruko: 我說了「明年」
: 六個人同時開始打字，然後，誰都沒有把字送出來。
- 「明年，也辦。」
    rin: 明年，也辦。
    akane: 辦！！！！
    @ all 2
- 「後年也是。」
    rin: 後年也是。
    reina: 後年就三年級了喔。……要考試的
    mio: 那就，一邊考試一邊辦
    @ all 1
    @ +mio 2
@ hp 18

# pd_mio | 明信片：給澪
: 「澪。妳在台上說話的時候，沒有看我。我覺得很好。凜」
: 「很好」兩個字，我寫了又想。好像有一點點寂寞。可是，是真的很好。

# pd_akane | 明信片：給茜
: 「茜。輸了的那一天，如果不想說話，也可以來敲我的窗戶。我家在一樓。凜」

# pd_tsumugi | 明信片：給紬
: 「紬。我的那一段，全部都可以寫。包括很難看的地方。凜」
: 蓋上筆蓋以後，手心有一點汗。

# pd_reina | 明信片：給玲奈
: 「玲奈。妳端拉麵的樣子，有三個客人問我，是不是哪一國的公主。我說，是我們店裡的。凜」

# pd_ruri | 明信片：給琉璃
: 「琉璃。這張紙上，有我家院子的味道。我把它放在茉莉花旁邊一個晚上。凜」
: 她說過，味道，沒有辦法存檔。

# pd_yoruko | 明信片：給夜子
: 「夜子。女鬼找到工作了嗎？如果還沒有，我認識一個地方，正在找會說故事的人。凜」

# rf_mio | 回信：澪
: 抽屜裡，紙星星裡面的字，比上次大了一點。
mio smile: 「下次上台，也請不要幫我。但是，請坐在看得到的地方。」
@ +mio 6

# rf_akane | 回信：茜
: 晚上，窗戶真的被敲響了。茜蹲在外面，手上拿著兩支冰。
akane happy: 我沒有輸喔！我只是想敲看看！
@ +akane 6

# rf_tsumugi | 回信：紬
: 「謝謝妳。那麼，難看的地方，我會寫得很仔細。」
tsumugi smile: 後面還有一行。「因為，那裡是妳開始變好看的地方。」
@ +tsumugi 6

# rf_reina | 回信：玲奈
: 玲奈的回信，用的是拉麵店的點菜單。
reina shy: 「叉燒麵一碗。謝謝妳一句。以上。」
@ +reina 6

# rf_ruri | 回信：琉璃
: 琉璃把明信片拿起來，聞了三次。
ruri shy: ……第三次，變淡了。所以，要一直記得才行。
@ +ruri 6

# rf_yoruko | 回信：夜子
: 便條紙折成了八折。
yoruko shy: 「女鬼說，她要先去面試看看。請不要期待。……可以期待一點點。」
@ +yoruko 6

# jn1 | 幕間：琉璃
@ inter ruri 七月十日　二十三點十五分
* ruri normal: 搜尋。「月見坂女子感化院」。結果，十四筆。
* ruri think: 鬧鬼，九筆。廢墟照片，四筆。剩下一筆，是交通方式。
* ruri sad: 五十年，住過那裡的人，有四百一十七位。名字，一個都沒有。
* ruri normal: 我很擅長讓東西消失。所以我知道，消失是怎麼發生的。
* ruri sad: 不是有人按下刪除。是，沒有人按下儲存。
* ruri normal: 新增資料夾。名稱：「四百一十七」。
* ruri think: 目前，內容，零。

# jn2 | 幕間：夜子
@ inter yoruko 七月二十四日　煙火的隔天
* yoruko normal: 腳上的水泡，貼了一塊有小熊的貼布。澪貼的。
* yoruko smile: 我唱了後半段。在好多人的地方，唱出聲音來了。
* yoruko think: 外公。你一直在哼那首歌，哼了五十年，都沒有人來接。
* yoruko sad: 我小的時候問過你，為什麼每次都停在那裡。你說，因為後面不是我的。
* yoruko cry: 今天，後面的人，來了喔。
* yoruko normal: ……那棟房子，也是這樣嗎。前半段是我寫的，好難聽。
* yoruko sad: 要是有人，來接後半段的話。

# jn3 | 幕間：茜
@ inter akane 七月三十日　跑道上
* akane think: 我寫了「樓梯」。寫在右邊。
* akane sad: 紬看到的時候，臉垮了一下下。她馬上就笑了，可是我看到了。
* akane normal: 我最不會這種的。大家不一樣的時候，肚子就會怪怪的。
* akane think: 以前，我會說「都可以啦！」然後去跑一圈。跑完，就忘記了。
* akane sad: 可是，那個四十秒，我也是這樣。心裡說著「不可以」，嘴巴說「都可以啦」。
* akane normal: 所以，這次，我不擦掉。
* akane cry: 肚子好痛喔。……不擦掉，肚子會這麼痛啊。

# jn4 | 幕間：澪
@ inter mio 九月三日　書桌前面
* mio normal: 我寫的是「留」。大家都以為，是因為有凜的刻痕。
* mio shy: 有一點點，是。
* mio think: 可是，真正的理由，是二樓的保健室。那裡的櫃子，第三層，有一本舊的看護日記。
* mio normal: 「第七床，夜裡發燒，換了四次毛巾。清晨退燒。」只有這樣。每天，都只有這樣。
* mio smile: 寫的人，沒有留下名字。可是我看著那一頁，心臟，跳得好快。
* mio think: 不是因為凜，心臟跳得這麼快，是第一次。
* mio shy: ……這件事，要跟凜說嗎？
* mio normal: 先放著。這個，是我的。先讓我，一個人看一下。

# jn5 | 幕間：玲奈
@ inter reina 九月二十九日　很大的房子
* reina cold: 父親回來了。三個月來，第一次一起吃飯。
* reina normal: 他說，下學期，轉到東京的學校去。手續都辦好了。這裡的事，會幫我「整理乾淨」。
* reina think: 整理乾淨。跟拆掉，是一樣的意思吧。
* reina sad: 我投的是「拆」。因為，看到那個地方，我就會想起自己有多難看。
* reina angry: 可是！聽到別人說要幫我拆掉，我怎麼會這麼生氣啊！
* reina normal: 我放下筷子，說了一個字。「不」。
* reina cry: 聲音好小。可是，父親的筷子，停了。

# jn6 | 幕間：紬
@ inter tsumugi 十月十日　還沒有收完的教室
* tsumugi normal: 那張鋼筆寫的紙，我借回來了。大家說，由我保管。
* tsumugi think: 「沒有跟任何人說過。」
* tsumugi sad: 寫這句話的人，今天幾歲了呢。她是坐電車來的嗎。看完以後，在哪一站下車。
* tsumugi smile: 我一直以為，寫字的人是我，看的人是別人。
* tsumugi cry: 可是今天，有一個人，因為看見了我們的字，拿起了筆。
* tsumugi normal: 稿紙的第一頁，本來寫著「獻給六個人」。
* tsumugi smile: 我把它劃掉了。改成，「獻給，還沒有寫下來的人」。
`;
