// Milo, bạn thân: sôi nổi, viết tắt, hay gõ chữ hoa, tin rất ngắn.
import { parse } from './parse.js';
export default parse(`
# pets pet 1
> YO | ÊÊ / do u have pets?? | bạn có nuôi thú cưng không??
- yesss, a cat. she runs the house | cóóó, một bé mèo. nó làm chủ nhà #yes
- I do. I've got a dog. | Có. Mình nuôi một chú chó. #yes
- Not at the moment, but I'd love to have one. | Hiện thì chưa, nhưng mình rất muốn. #no
@ yes: STOP | TRỜI ƠI / I need to know everything | mình cần biết hết
@ no: aw one day!! | aw rồi sẽ có!! / u can borrow my cat | cho mượn mèo của mình nè
@ any: so cute omg | cưng quá trời
< I have a cat. biscuit. he hates mondays too | mình có con mèo. tên biscuit. nó cũng ghét thứ Hai
> whats the weirdest thing a pet has done around u | chuyện lạ nhất thú cưng từng làm trước mặt bạn là gì
- stole my food and looked proud | trộm đồ ăn của mình mà còn tự hào
- My cat sleeps on my laptop when I work. | Mèo nhà mình ngủ trên laptop lúc mình làm việc.
- A dog once followed me all the way home. | Có lần một chú chó theo mình về tận nhà.
@ any: HAHAHA | HAHAHA / no shame at all | không biết xấu hổ gì luôn
> ok roleplay | ok đóng vai nha / ur going away and im pet sitting | bạn đi xa còn mình trông bé / what do I need to know | mình cần biết gì
- feed them twice, don't trust the cute face | cho ăn 2 bữa, đừng tin cái mặt dễ thương
- Food twice a day, and fresh water every morning. | Ngày cho ăn hai lần, sáng nào cũng thay nước.
- Thank you so much. I'll leave the food and the vet's number on the table. | Cảm ơn bạn nhiều. Mình để đồ ăn và số bác sĩ thú y trên bàn. #thanks
@ thanks: ofc!! | có gì đâu!! / im sending pics every hour | mình gửi ảnh mỗi tiếng luôn
@ any: got it got it | hiểu hiểu / we're gonna be besties | tụi mình sẽ thành bạn thân

# zoomies pet 1
> its 3am and biscuit is RUNNING | 3 giờ sáng mà biscuit đang CHẠY / from what?? nobody knows | chạy trốn cái gì?? không ai biết
- the 3am zoomies lol | cơn tăng động 3 giờ sáng haha #laugh
- Maybe he has too much energy. Do you play with him? | Chắc nó dư năng lượng. Bạn có chơi với nó không? #ask
- Poor you. Did you get any sleep? | Tội bạn ghê. Có ngủ được chút nào không? #sleep
@ laugh: every. single. night | đêm. nào. cũng. vậy
@ ask: yes!! for like 2 hrs | có!! cỡ 2 tiếng / he wants more | nó còn muốn nữa
@ sleep: 4 hrs. he got 14 | 4 tiếng. nó thì 14
@ any: he ran over my face btw | nó còn chạy qua mặt mình nữa
> whats the worst thing that ever woke u up | cái gì đánh thức bạn mà tệ nhất
- my own alarm on a sunday | báo thức của chính mình vào Chủ nhật
- Construction next door at 6 a.m. | Công trình bên cạnh lúc 6 giờ sáng.
- A phone call from work at midnight. | Cuộc gọi từ chỗ làm lúc nửa đêm.
@ any: NOOO | KHÔNGGG / id cry fr | mình khóc thật đó
> ok say goodnight to me and biscuit | ok chúc mình với biscuit ngủ ngon đi
- night u two, behave | ngủ ngon hai đứa, ngoan nha
- Good night! I hope he lets you sleep. | Ngủ ngon! Mong là nó cho bạn ngủ.
- Sleep well, and please give Biscuit a hug from me. | Ngủ ngon, ôm Biscuit giùm mình nha.
@ any: he heard u | nó nghe rồi đó / he does not care lol | mà nó kệ haha

# vet-day pet 2
> biscuit has a vet appointment | biscuit có hẹn bác sĩ thú y / he knows | nó biết / hes under the couch | nó chui gầm sofa rồi
- they ALWAYS know | tụi nó LUÔN biết #laugh
- Try putting a treat inside the carrier. | Thử để đồ ăn vặt trong lồng xem. #tip
- Is he okay, or is it just a checkup? | Nó có sao không, hay chỉ khám định kỳ? #ask
@ laugh: who told him?? | ai nói cho nó biết?? / was it u | có phải bạn không
@ tip: ooh smart | ồ khôn / one sec | chờ chút
@ ask: just a checkup, hes fine | khám định kỳ thôi, nó ổn / physically | về thể chất
@ any: pray for me | cầu cho mình đi
> ok ur the owner now | ok giờ bạn là chủ nha / vet asks "whats going on with him today?" | bác sĩ hỏi "hôm nay bé bị sao?"
- he's not eating much | nó ăn ít lắm
- He's been sleeping more than usual. | Dạo này bé ngủ nhiều hơn bình thường.
- He hasn't been eating well for two days, and he seems a bit weak. | Bé ăn kém hai ngày nay, và có vẻ hơi yếu.
@ any: "ok, any vomiting?" | "ok, bé có ói không?" / wow that sounded so real | wow nghe thật ghê
> now ask the vet one question | giờ hỏi bác sĩ một câu đi
- is he gonna be ok? | bé sẽ ổn chứ?
- How often should I give him this medicine? | Thuốc này bao lâu cho uống một lần ạ?
- Is there anything I should watch out for at home? | Ở nhà mình cần để ý điều gì không ạ?
@ any: good pet parent!! | chủ có tâm!! / biscuit is fine btw, just mad at me | biscuit ổn nha, chỉ giận mình thôi

# cat-or-dog pet 1
> cat person or dog person | phe mèo hay phe chó / choose wisely | chọn cẩn thận nha
- cats, they don't need me and I respect that | mèo, tụi nó không cần mình và mình nể điều đó #cat
- Dogs. They're always happy to see you. | Chó. Lúc nào cũng vui khi thấy mình. #dog
- I honestly love both. | Thật lòng mình thích cả hai. #both
@ cat: CORRECT | CHÍNH XÁC / biscuit approves | biscuit duyệt
@ dog: ok ok valid | ok ok hợp lý / dont tell biscuit | đừng nói biscuit nha
@ both: ur too nice lol | bạn hiền quá haha
@ any: hmmm ok | hừmmm ok
> if ur pet could text u what would it say | nếu thú cưng nhắn tin được thì nó nhắn gì
- "food. now." | "đồ ăn. ngay."
- "When are you coming home?" | "Khi nào về nhà?"
- "I knocked something over. Please don't be angry." | "Con làm đổ đồ rồi. Đừng giận nha."
@ any: HAHA | HAHA / biscuit would just send "k" | biscuit chắc chỉ gửi "k"
> ok real q | ok hỏi thật / could u live with someone who hates animals | bạn sống chung được với người ghét động vật không
- absolutely not | không đời nào #no
- It would be hard for me. | Chắc khó với mình. #no
- Maybe as a friend, but not as a partner. | Làm bạn thì được, người yêu thì không. #maybe
@ no: same. bye forever | y chang. tạm biệt mãi mãi
@ maybe: ooh fair rule | ồ luật hay
@ any: good to know lol | biết vậy đã haha

# pet-name pet 1
> my friend got a puppy!! | bạn mình mới có cún con!! / he needs a name rn | nó cần tên ngay / hes tiny and brown | bé xíu, màu nâu
- coffee bean!! | hạt cà phê!!
- How about Peanut? | Tên Đậu Phộng thì sao?
- You could name him after his favorite food. | Có thể đặt theo món nó thích.
@ any: OMG that fits | TRỜI hợp ghê / im telling her | mình nói với cổ liền
> food names or human names for pets? | thú cưng đặt tên đồ ăn hay tên người?
- human names. imagine a cat called kevin | tên người. tưởng tượng con mèo tên kevin #human
- Food names are always cute. | Tên đồ ăn lúc nào cũng cưng. #food
- Something short that's easy to call out loud. | Cái gì ngắn, gọi to dễ. #short
@ human: LOL my friend has a plant called kevin | HAHA bạn mình có cái cây tên kevin
@ food: biscuit says thank u | biscuit cảm ơn nha
@ short: smart, bc ull be yelling it | khôn, vì sẽ phải hét hoài
@ any: haha love it | haha thích ghê
> the pup ate her shoe already | cún con ăn luôn giày của cổ rồi / day 1 | ngày đầu tiên / what do I tell her | mình nói gì với cổ đây
- welcome to parenthood lol | chào mừng đến với đời làm cha mẹ haha #laugh
- Tell her to buy him some chew toys. | Bảo cô ấy mua đồ chơi gặm cho nó.
- Puppies need time. It will get better. | Cún con cần thời gian. Rồi sẽ ổn.
@ laugh: im sending exactly that | mình gửi y nguyên câu đó
@ any: ur so wise | bạn thông thái ghê / RIP the shoe | vĩnh biệt chiếc giày

# chonky pet 2
> the vet said biscuit is "a little big" | bác sĩ nói biscuit "hơi to" / hes not big hes FLUFFY | nó không to nó BÔNG XÙ
- sir that's a loaf | thưa ngài đó là ổ bánh mì #laugh
- How many times a day does he eat? | Ngày nó ăn mấy bữa? #ask
- Maybe cut down on the snacks a little. | Chắc bớt đồ ăn vặt lại chút. #tip
@ laugh: LEAVE HIM ALONE | ĐỂ NÓ YÊN / hes sensitive | nó nhạy cảm lắm
@ ask: 2 with me | 2 bữa với mình / and 1 with the neighbor apparently | với 1 bữa bên hàng xóm hoá ra là vậy
@ tip: hes staring at me rn | nó đang nhìn mình chằm chằm nè / he knows what u said | nó biết bạn nói gì đó
@ any: we're both offended | cả hai tụi mình đều tự ái
> ok help me tell the neighbor to stop feeding him | ok giúp mình bảo hàng xóm đừng cho nó ăn nữa / nicely!! shes sweet | nhẹ nhàng nha!! cô ấy dễ thương lắm
- he's on a diet, don't trust his face haha | nó đang ăn kiêng, đừng tin cái mặt nó haha
- Biscuit is on a diet. Could you please not give him snacks? | Biscuit đang ăn kiêng. Cô đừng cho nó ăn vặt giúp con nha?
- Thank you for being so kind to him. The vet says he needs to lose some weight, though. | Cảm ơn cô thương nó. Mà bác sĩ nói nó cần giảm cân ạ.
@ any: perf | chuẩn / she said "but hes always hungry" | cổ nói "mà nó lúc nào cũng đói" / hes an ACTOR | nó DIỄN đó
> what food could u never give up on a diet | ăn kiêng mà món gì bạn không bỏ được
- milk tea. don't even try | trà sữa. khỏi bàn
- Bread. Any kind of bread. | Bánh mì. Loại nào cũng vậy.
- I could cut down on sugar, but not on rice. | Mình bớt đường được, chứ không bớt cơm.
@ any: SAME | Y CHANG / diets are fake anyway lol | ăn kiêng toàn xạo thôi haha

# lost-cat pet 3
> ok so yesterday was SCARY | ok hôm qua SỢ LẮM / the door was open and biscuit was gone | cửa mở và biscuit biến mất
- NO. did u find him | KHÔNG. tìm được chưa #ask
- Oh no! Where did you look first? | Trời! Bạn tìm ở đâu trước? #ask
- That must have been terrifying. Is he back now? | Chắc hoảng lắm. Giờ nó về chưa? #ask
@ ask: YES hes home | RỒI nó về rồi / breathe, it ends well | thở đi, kết có hậu
@ any: hes home now dont worry | nó về rồi đừng lo
> I had to ask strangers | mình phải đi hỏi người lạ / like what do u even say | kiểu nói gì bây giờ / help me for next time | chỉ mình để lần sau
- have u seen an orange cat? | bạn có thấy con mèo cam nào không?
- Excuse me, I'm looking for my cat. He's orange and very friendly. | Xin lỗi, mình đang tìm mèo. Nó màu cam, rất thân thiện.
- Sorry to bother you. If you see an orange cat, could you call this number? | Xin lỗi làm phiền. Nếu thấy mèo cam, bạn gọi số này giúp mình được không?
@ any: ok saving that | ok lưu lại / I just yelled BISCUIT and ppl offered me cookies | mình cứ hét BISCUIT rồi người ta mời mình bánh quy
> guess where he was | đoán xem nó ở đâu / GUESS | ĐOÁN ĐI
- your bed the whole time | trên giường bạn suốt
- At the neighbor's house, eating? | Ở nhà hàng xóm, đang ăn?
- Was he hiding somewhere inside the house? | Có phải nó trốn đâu đó trong nhà không?
@ any: IN THE LAUNDRY BASKET | TRONG GIỎ ĐỒ GIẶT / asleep | đang ngủ / while I was crying outside | trong lúc mình khóc ngoài đường

# bath-time pet 1
> I gave biscuit a bath | mình tắm cho biscuit / I have regrets | mình hối hận / so does he | nó cũng vậy
- show me the scratches lol | cho xem vết cào đi haha #laugh
- Do cats really need baths? | Mèo có thật sự cần tắm không? #ask
- Are you all right? Did he scratch you? | Bạn ổn không? Nó có cào bạn không? #kind
@ laugh: my arm looks like a map | tay mình như cái bản đồ
@ ask: not usually | thường thì không / but he sat in soy sauce | nhưng nó ngồi vô nước tương
@ kind: only my feelings | chỉ xước tâm hồn thôi
@ any: he looked so small when wet | ướt nhìn nó bé xíu à
> whats a chore u hate the most | việc nhà nào bạn ghét nhất
- dishes, forever | rửa chén, mãi mãi
- Folding clothes. It never ends. | Gấp đồ. Không bao giờ hết.
- Cleaning the bathroom, without a doubt. | Dọn nhà tắm, khỏi nghi ngờ.
@ any: ugh YES | haizz ĐÚNG / can we trade | đổi việc không / I dont mind that one | việc đó mình chịu được
> convince me to clean my room | thuyết phục mình dọn phòng đi / its bad | tệ lắm rồi
- 10 min, one song, go | 10 phút, vài bài hát, đi
- Just start with the bed. You'll feel better. | Bắt đầu từ cái giường thôi. Sẽ thấy khá hơn.
- If you do it now, you can relax all weekend. | Dọn bây giờ thì cả cuối tuần được nghỉ.
@ any: OK OK im up | OK OK mình dậy rồi / found a sandwich | tìm thấy ổ bánh mì / dont ask how old | đừng hỏi bao nhiêu ngày

# cat-coworker pet 1
> biscuit joined my video call today | hôm nay biscuit vô cuộc gọi video của mình / butt first | mông vô trước
- HAHA employee of the month | HAHA nhân viên của tháng #laugh
- What did the others say? | Mọi người nói gì? #ask
- At least it made the meeting more fun. | Ít ra cuộc họp vui hơn. #good
@ laugh: hes asking for a raise | nó đòi tăng lương rồi
@ ask: "whos that?? put him back on" | "ai đó?? cho nó lên lại đi"
@ good: best part of the call tbh | đoạn hay nhất cuộc gọi luôn
@ any: hes famous now | giờ nó nổi tiếng rồi
> do u like working from home? | bạn có thích làm ở nhà không?
- pajamas all day, yes | đồ ngủ cả ngày, thích #yes
- Yes, but I get distracted easily. | Có, nhưng mình dễ mất tập trung. #but
- I prefer the office. It's easier to talk to my team. | Mình thích văn phòng hơn. Dễ nói chuyện với nhóm hơn. #office
@ yes: top half professional | nửa trên chuyên nghiệp / bottom half sleepy | nửa dưới buồn ngủ
@ but: the fridge keeps calling | cái tủ lạnh cứ gọi hoài
@ office: ok responsible adult | ok người lớn có trách nhiệm
@ any: fair fair | hợp lý hợp lý
> quick, something embarrassing happens on a call | lẹ, có chuyện ngại xảy ra giữa cuộc gọi / what do u say | bạn nói gì
- haha ignore that pls | haha bỏ qua giùm nha
- Sorry about that! Where were we? | Xin lỗi nha! Mình đang tới đâu rồi?
- I apologize for the interruption. Please go on. | Xin lỗi vì bị gián đoạn. Mời bạn nói tiếp.
@ any: smoooth | mượttt / id just turn off the camera and move away | mình chắc tắt camera rồi dọn nhà đi

# adopt pet 2
> theres a shelter near me and I went IN | gần nhà mình có trại cứu hộ và mình đã VÀO / big mistake | sai lầm lớn / theres an old cat nobody wants | có một bé mèo già không ai nhận
- ok go get him | ok rước ẻm về đi #go
- Aw. Do you have space for another cat? | Aw. Nhà bạn có chỗ cho một bé nữa không? #ask
- Older cats are often very calm and sweet. | Mèo lớn tuổi thường hiền và ngoan lắm. #sweet
@ go: dont tempt me | đừng dụ mình
@ ask: space yes | chỗ thì có / biscuits permission? no | biscuit cho phép không? không
@ sweet: she put her paw on my hand | bé đặt chân lên tay mình / im done for | mình tiêu rồi
@ any: I think about her every day now | giờ ngày nào mình cũng nghĩ tới bé
> what would u ask the shelter before u adopt | trước khi nhận nuôi bạn sẽ hỏi trại điều gì
- does she like other cats? | bé có thích mèo khác không?
- Does she have any health problems? | Bé có vấn đề sức khoẻ gì không?
- Could you tell me about her background and her daily routine? | Bạn cho mình biết hoàn cảnh và nếp sinh hoạt của bé được không?
@ any: good q!! | câu hay!! / writing it down | mình ghi lại
> my roommate says no more cats | bạn cùng nhà nói không thêm mèo nữa / help me convince them | giúp mình thuyết phục đi
- just look at her face pls | nhìn mặt bé đi mà
- I'll take care of everything. You won't have to do a thing. | Mình lo hết. Bạn không phải làm gì cả.
- Could we try it for two weeks and then decide together? | Mình thử hai tuần rồi cùng quyết được không?
@ any: OK that might work | OK chắc được á / they said "two weeks" | họ nói "hai tuần" / thats a yes right?? | vậy là đồng ý đúng không??

# ranked game 1
> are u playing anything these days | dạo này bạn có chơi game gì không
- yeah I'm hooked on one rn | có, đang mê một game #yes
- Not much lately, no time. | Dạo này ít, không có thời gian. #no
- I play a little on weekends to relax. | Cuối tuần mình chơi chút cho thư giãn. #yes
@ yes: OOH | Ồ / ok respect | ok nể
@ no: adult life is rude | đời người lớn phũ thật
@ any: nice nice | hay hay
< I bought 3 games and played zero | mình mua 3 game và chưa chơi cái nào
> with friends or solo? | với bạn bè hay một mình?
- solo, people stress me out | một mình, chơi với người khác căng lắm #solo
- With friends, it's more fun. | Với bạn bè, vui hơn. #friends
- It depends. I prefer friends for team games. | Tuỳ. Game đồng đội thì mình thích chơi với bạn. #friends
@ solo: valid | hợp lý / random teammates are scary | đồng đội ngẫu nhiên đáng sợ thật
@ friends: ok ur on my team now | ok bạn vô đội mình luôn
@ any: gotcha | hiểu rồi
> picture this | tưởng tượng nha / we just lost 5 in a row | tụi mình vừa thua 5 trận liền / im typing "one more" | mình đang gõ "thêm trận nữa" / stop me or join me? | cản mình hay chơi tiếp?
- one more, we got this | thêm trận, mình làm được #yes
- Let's take a break first. | Nghỉ chút đã. #stop
- I should call it a day. Let's play again tomorrow. | Mình nên nghỉ thôi. Mai chơi tiếp nhé. #stop
@ yes: LETS GOOO | CHIẾN THÔI / this is a mistake | sai lầm nha
@ stop: ugh ur right | haizz bạn đúng / ok sleep | ok đi ngủ
@ any: haha ok | haha ok

# boss-fight game 2
> stuck on a boss for 3 days | kẹt con trùm 3 ngày rồi / hes got 1% hp left EVERY time | lần nào cũng còn 1% máu
- NOOO 1% is evil | KHÔNGGG 1% ác quá #bad
- Have you tried a different weapon? | Bạn thử vũ khí khác chưa? #tip
- Maybe you should take a break and come back later. | Chắc bạn nên nghỉ rồi quay lại sau. #rest
@ bad: I screamed | mình hét luôn / biscuit left the room | biscuit bỏ đi
@ tip: tried 4 | thử 4 cái rồi / one was a frying pan | có một cái là cái chảo
@ rest: thats what quitters say | người bỏ cuộc mới nói vậy / ok yes | mà ok đúng
@ any: im losing it fr | mình phát điên thật rồi
> what do u do when ur stuck in a game | kẹt game thì bạn làm gì
- watch a guide, no shame | xem hướng dẫn, không ngại #guide
- I keep trying until I get it. | Mình thử tới khi được. #try
- I put it down for a day. It usually helps. | Mình bỏ đó một ngày. Thường là có ích. #rest
@ guide: SAME life is short | Y CHANG đời ngắn lắm
@ try: ok main character | ok nhân vật chính
@ rest: healthy. weird. | lành mạnh. lạ ghê.
@ any: hmm ok | hừm ok
> give me a pep talk | động viên mình đi / going in again | mình vô lại đây
- you got this, go go go | bạn làm được, đi đi đi
- Stay calm and watch his moves. | Bình tĩnh và để ý chiêu của nó.
- You've learned a lot in three days. This time you'll do it. | Ba ngày qua bạn học được nhiều rồi. Lần này sẽ được.
@ any: I DID IT | MÌNH LÀM ĐƯỢC RỒI / IM SHAKING | RUN QUÁ / ur my lucky charm | bạn là bùa may của mình

# game-sale game 1
> theres a sale | đang giảm giá / 80% off | giảm 80% / someone take my card away | ai lấy thẻ mình đi giùm
- too late, I bought 3 | trễ rồi, mình mua 3 cái #yes
- Do you really have time to play them? | Bạn có thật sự có giờ chơi không? #ask
- Make a list and choose just one. | Lập danh sách rồi chọn một thôi. #one
@ yes: WE ARE THE PROBLEM | TỤI MÌNH LÀ VẤN ĐỀ
@ ask: thats not the point!! | đó không phải trọng tâm!!
@ one: ONE?? | MỘT?? / ok fine | thôi được
@ any: its basically free | coi như miễn phí rồi còn gì
> what was the last thing u bought just bc it was on sale | lần gần nhất bạn mua gì chỉ vì giảm giá
- a giant water bottle | cái bình nước khổng lồ
- A pair of shoes I've worn once. | Một đôi giày mình mang đúng một lần.
- An online course. I still haven't opened it. | Một khoá học online. Mình vẫn chưa mở.
@ any: HAHA relatable | HAHA giống mình / but u SAVED money | nhưng bạn TIẾT KIỆM được mà
> ok u work at the store | ok bạn làm ở cửa hàng nha / sell me this game in one line | bán mình game này trong một câu
- it has a fishing mode. say less | có chế độ câu cá. khỏi nói nhiều
- It's cute, relaxing, and only takes ten hours. | Dễ thương, thư giãn, và chỉ mất mười tiếng.
- If you like good stories, you'll love this one. | Nếu bạn thích cốt truyện hay, bạn sẽ mê game này.
@ any: TAKE MY MONEY | LẤY TIỀN MÌNH ĐI / see this is why im broke | đó thấy chưa, vậy nên mình nghèo

# cozy-game game 1
> I spent 4 hrs decorating a fake house | mình trang trí nhà ảo 4 tiếng / my real room is a mess | phòng thật thì bừa bộn
- fake house matters more | nhà ảo quan trọng hơn #laugh
- That sounds relaxing, though. | Mà nghe thư giãn đó. #relax
- What did you add to the house? | Bạn thêm gì vô nhà? #ask
@ laugh: THANK U | CẢM ƠN
@ relax: it is!! nobody emails me there | đúng!! ở đó không ai gửi email cho mình
@ ask: 14 chairs | 14 cái ghế / I live alone in it | mình ở có một mình
@ any: its really cute ok | nhà cưng lắm nha
> cozy games or stressful games? | game chill hay game căng?
- cozy, my job is stressful enough | chill, công việc đủ căng rồi #cozy
- Stressful ones. I like a challenge. | Game căng. Mình thích thử thách. #hard
- Cozy on weekdays, harder ones on weekends. | Ngày thường chơi chill, cuối tuần chơi khó. #mix
@ cozy: same!! let me plant carrots in peace | y chang!! để mình trồng cà rốt yên bình
@ hard: ur scary | bạn đáng sợ ghê / I like it | mình thích
@ mix: a balanced diet | chế độ ăn cân bằng
@ any: oooh ok | ồồ ok
> design ur dream house | thiết kế nhà mơ ước đi / game or real, one line | trong game hay ngoài đời, một câu
- small, by the sea, 3 cats | nhỏ, gần biển, 3 con mèo
- A quiet place with big windows and lots of books. | Một chỗ yên tĩnh, cửa sổ lớn và nhiều sách.
- A house with a garden, a warm kitchen, and good light. | Một căn nhà có vườn, bếp ấm cúng và nhiều ánh sáng.
@ any: im moving in | mình dọn vô ở nha / biscuit too | biscuit nữa

# toxic-team game 2
> a random guy called me "useless" in game | có người lạ gọi mình là "vô dụng" trong game / I had 12 kills | mình có 12 mạng á
- lol what was HIS score | haha điểm của NÓ nhiêu #ask
- Just mute him. It's not worth it. | Tắt tiếng họ đi. Không đáng. #mute
- Some people forget there's a real person on the other side. | Có người quên bên kia là người thật. #deep
@ ask: 2 | 2 / TWO | HAI
@ mute: did it. best button ever | tắt rồi. nút tuyệt nhất
@ deep: fr tho | thật đó
@ any: im not even mad | mình không giận luôn á / ok a little | ok hơi hơi
> whats a good comeback | đáp lại sao cho hay / funny not mean | vui thôi chứ đừng ác
- ok grandma | dạ bà
- Thanks for the feedback! | Cảm ơn góp ý nha!
- Let's focus on the game. We can still win this. | Tập trung vô game đi. Mình vẫn thắng được mà.
@ any: HAHA | HAHA / hed have no answer to that | nó hết đường trả lời
> we won btw | mà tụi mình thắng đó / he said "gg sorry" after | xong nó nói "gg xin lỗi" / forgive or no? | tha hay không?
- fine. ONE chance | thôi được. MỘT cơ hội #yes
- Sure. At least he apologized. | Ừ. Ít ra anh ta xin lỗi. #yes
- I'd accept it, but I wouldn't play with him again. | Mình chấp nhận, nhưng không chơi chung nữa. #no
@ yes: ur soft. I like it | bạn mềm lòng ghê. mình thích
@ no: ok boundaries | ok có giới hạn
@ any: yeah thats fair | ừ hợp lý

# gacha game 2
> I saved for 2 months for one character | mình để dành 2 tháng cho một nhân vật / pulled today | hôm nay quay / got a SPOON | trúng cái MUỖNG
- A SPOON I'm crying | CÁI MUỖNG cười chết #laugh
- Oh no. How many tries do you have left? | Trời. Bạn còn mấy lượt? #ask
- I'm sorry. At least it's not real money, right? | Thương ghê. Ít ra không phải tiền thật, đúng không? #money
@ laugh: a RARE spoon | cái muỗng HIẾM
@ ask: zero | không / I have a spoon and zero | mình có cái muỗng và số không
@ money: ... | ... / right | đúng vậy
@ any: im fine | mình ổn / (not fine) | (không ổn)
> are u a lucky person in general | bình thường bạn có hên không
- nope, I lose coin flips to myself | không, tung đồng xu với mình còn thua #no
- Not in games, but yes in real life. | Trong game thì không, ngoài đời thì có. #life
- I think luck comes when you're prepared. | Mình nghĩ may mắn tới khi mình chuẩn bị sẵn. #deep
@ no: spoon club | hội cái muỗng / welcome | chào mừng
@ life: thats the better one tbh | cái đó hơn mà
@ deep: ok who hurt u lol | ok ai làm gì bạn haha / jk thats wise | giỡn, câu đó hay
@ any: hmm ok | hừm ok
> tell me to stop spending | bảo mình đừng xài tiền nữa đi / be strict | nghiêm vô
- put. the phone. down | bỏ. điện thoại. xuống
- Set a limit for this month and stick to it. | Đặt giới hạn cho tháng này và giữ đúng.
- Think about how many dumplings that money could buy. | Nghĩ xem tiền đó mua được bao nhiêu há cảo. #food
@ food: NOT THE DUMPLINGS | ĐỪNG LÔI HÁ CẢO VÔ / ok ok I'll stop | ok ok mình thôi
@ any: yes boss | dạ sếp / uninstalling. maybe. tmr | gỡ app đây. chắc vậy. mai nha

# coop game 1
> lets play a co-op game this weekend | cuối tuần chơi game co-op đi / u and me | bạn với mình
- say less, what time? | khỏi nói, mấy giờ? #yes
- Sure! Is Saturday night okay? | Được! Tối thứ Bảy nha? #yes
- I'd love to, but I might be a bit slow. | Mình thích lắm, nhưng chắc mình chơi hơi chậm. #slow
@ yes: SATURDAY 8PM | THỨ BẢY 8 GIỜ TỐI / its happening | chốt kèo
@ slow: lol I fall off everything | haha mình té suốt / we're perfect | hợp cạ luôn
@ no: aww next time then | aww vậy lần sau nha
@ any: ok ill bring snacks | ok mình mang đồ ăn vặt / online snacks | đồ ăn vặt online
> ok its saturday | ok thứ Bảy rồi nha / im lost and theres a monster | mình lạc rồi, có quái nữa / what do I do | làm gì giờ
- RUN | CHẠY
- Go left! I'm behind the big tree. | Qua trái! Mình ở sau cái cây to.
- Don't move. I'm coming to help you. | Đứng yên. Mình tới cứu đây.
@ any: I WENT RIGHT | MÌNH QUA PHẢI RỒI / im dead lol | mình ngỏm rồi haha
> ok what do u say to ur teammate after they mess up | ok đồng đội làm hỏng thì bạn nói gì / (me) | (là mình)
- lol all good, again? | haha không sao, lại nha?
- No worries, that part is hard. | Không sao, đoạn đó khó mà.
- Don't worry about it. Let's try a different plan. | Đừng lo. Mình thử cách khác nha.
@ any: ur the best teammate | bạn là đồng đội tuyệt nhất / round 2 lets go | ván 2 tới luôn

# old-games game 1
> found my old console today | hôm nay tìm thấy máy chơi game cũ / it still WORKS | nó vẫn CHẠY
- omg childhood | trời tuổi thơ #good
- What was your favorite game back then? | Hồi đó bạn thích game nào nhất? #ask
- They really don't make them like that anymore. | Giờ không ai làm máy bền vậy nữa. #good
@ good: I almost cried | mình suýt khóc
@ ask: a racing one | một game đua xe / I was never good at it | mình chưa bao giờ giỏi
@ any: its so dusty lol | bụi quá trời haha
> what did u do after school as a kid | hồi nhỏ tan học bạn làm gì
- cartoons and snacks | hoạt hình với đồ ăn vặt
- I used to ride my bike with the neighbors' kids. | Mình hay đạp xe với đám trẻ hàng xóm.
- I read comics under the blanket. | Mình đọc truyện tranh trong chăn.
@ any: aww tiny u | aww bạn hồi bé xíu / I wanna go back for one day | muốn quay lại một ngày ghê
> if u could tell ur 10 yr old self one thing | nếu nói được một điều với bản thân lúc 10 tuổi / what is it | thì nói gì
- naps are a gift, take them | ngủ trưa là món quà, ngủ đi
- You'll make good friends. Don't worry so much. | Rồi em sẽ có bạn tốt. Đừng lo nhiều quá.
- It's okay to be different. | Khác mọi người cũng không sao.
@ any: ok im soft now | ok mình mềm lòng rồi / wasnt ready for that | chưa chuẩn bị tinh thần luôn

# character-create game 2
> I spent 2 hrs making my character | mình tạo nhân vật mất 2 tiếng / then she put on a helmet | xong nàng đội mũ sắt vô / FOREVER | LUÔN
- HAHA every time | HAHA lần nào cũng vậy #laugh
- Can't you hide the helmet in the settings? | Không ẩn mũ trong cài đặt được hả? #tip
- What does she look like? | Nhân vật trông thế nào? #ask
@ laugh: her eyebrows were PERFECT | lông mày nàng HOÀN HẢO mà
@ tip: wait | khoan / WAIT | KHOAN ĐÃ / u just saved my life | bạn vừa cứu đời mình
@ ask: short hair, one scar, big coat | tóc ngắn, một vết sẹo, áo khoác to / so cool | ngầu lắm
@ any: a tragedy fr | bi kịch thật
> if u were a game character what class would u be | nếu là nhân vật game bạn thuộc lớp nào
- healer, always tired | hồi máu, lúc nào cũng mệt #heal
- A mage. I like to stand in the back. | Pháp sư. Mình thích đứng phía sau. #mage
- A leader who plans everything before the fight. | Chỉ huy, tính hết mọi thứ trước trận. #lead
@ heal: ok we need u | ok tụi mình cần bạn / nobody thanks the healer | không ai cảm ơn healer hết
@ mage: smart AND safe | khôn MÀ an toàn
@ lead: yes captain | dạ đội trưởng
@ any: ooh I see it | ồ thấy hợp
< tank. bc I walk into things | tank. vì mình toàn đâm đầu vô đồ vật
> give urself a cool title | đặt cho mình một danh hiệu ngầu đi / like "queen of naps" | kiểu "nữ hoàng ngủ trưa"
- destroyer of deadlines | kẻ huỷ diệt deadline
- The Calm One Who Needs Coffee. | Người Điềm Tĩnh Cần Cà Phê.
- Protector of the Team, Keeper of Snacks. | Người Bảo Vệ Cả Nhóm, Giữ Kho Đồ Ăn Vặt.
@ any: ICONIC | ĐỈNH / putting that in ur contact name | mình lưu tên bạn vậy luôn

# game-story game 3
> finished a game last night and just sat there | tối qua phá đảo xong mình ngồi im luôn / the credits rolled | chữ chạy cuối game / I felt EMPTY | thấy TRỐNG RỖNG
- post game sadness is real | hết game buồn là có thật #same
- That good? What was it about? | Hay vậy hả? Nó về gì? #ask
- I know that feeling. It's like finishing a great book. | Mình biết cảm giác đó. Như đọc xong một quyển sách hay. #same
@ same: nobody warned me | chẳng ai báo trước
@ ask: a mom and a robot | một người mẹ và một con robot / dont make me explain ill cry | đừng bắt mình kể mình khóc đó
@ any: im still thinking about it | giờ vẫn còn nghĩ
> whats a story that stayed with u | câu chuyện nào cứ ở mãi trong đầu bạn / game book movie anything | game sách phim gì cũng được
- one where the villain was right | truyện mà phản diện lại đúng
- A love story between two women who kept missing each other. | Chuyện tình của hai cô gái cứ lỡ nhau hoài.
- A film about a family that finally learns how to talk. | Một bộ phim về gia đình cuối cùng cũng biết nói chuyện với nhau.
@ any: STOPPP | THÔIII / adding it to my list | thêm vô danh sách liền
> do u think games can be art | bạn nghĩ game có phải nghệ thuật không
- 100%, fight me | 100%, cãi thử xem #yes
- Yes. Some of them move people more than films do. | Có. Có game làm người ta xúc động hơn cả phim. #yes
- Some of them, yes. Others are simply fun, and that's okay. | Vài game thì có. Số khác chỉ vui thôi, và vậy cũng ổn. #some
@ yes: THANK U | CẢM ƠN / telling my mom | để mình nói với mẹ
@ some: ok thats fair | ok hợp lý / the spoon game is not art | game cái muỗng thì không phải
@ any: interesting take | góc nhìn hay

# hotel travel 2
> beach or mountains | biển hay núi
- beach, no question | biển, khỏi hỏi #beach
- Mountains. It's cooler and quieter. | Núi. Mát và yên tĩnh hơn. #mount
- It depends on the season, but I'd say the beach. | Tuỳ mùa, nhưng chắc là biển. #beach
@ beach: YESSS my people | YEAHH đồng bọn
@ mount: ok ok fresh air | ok ok không khí trong lành / I respect it | mình nể
@ any: nice nice | hay hay
< beach but in the shade lol | biển, mà ngồi trong bóng râm haha
> ok imagine | ok tưởng tượng nha / u get to the hotel | bạn tới khách sạn / and they cant find ur booking 😬 | và họ không tìm thấy đặt phòng / what do u say | bạn nói gì
- wait what, I booked last week | ủa gì kỳ, mình đặt tuần trước mà #bad
- I have a confirmation email. Can you check again? | Mình có email xác nhận. Bạn kiểm tra lại được không? #calm
- Could you please check under my last name? Here is my confirmation number. | Bạn vui lòng tìm theo họ của mình được không? Đây là mã đặt phòng. #calm
@ bad: fair reaction tbh | phản ứng hợp lý mà
@ calm: how are u so calm | sao bạn bình tĩnh ghê / teach me | dạy mình với
@ any: haha ok | haha ok / id just stand there | mình chắc đứng hình luôn
> they give u a free upgrade to say sorry | họ nâng hạng phòng miễn phí để xin lỗi / worth it? | đáng không?
- ok all is forgiven lol | ok tha thứ hết haha #yes
- Definitely worth it. | Rất đáng. #yes
- That's very kind. Thank you for sorting it out. | Bạn tử tế quá. Cảm ơn đã xử lý giúp. #thanks
@ yes: easy to please I love it | dễ chiều ghê thích quá
@ no: tough customer 😅 | khách khó tính ghê
@ thanks: SO polite | LỊCH SỰ dữ / theyre giving u breakfast too | họ tặng thêm bữa sáng luôn
@ any: haha same | haha mình cũng vậy

# food travel 1
> what food could u eat EVERY day | món nào NGÀY NÀO bạn cũng ăn được
- pho, easy | phở, dễ ợt
- Probably rice with grilled pork. | Chắc là cơm sườn nướng.
- That's a hard one, but I'd choose seafood. | Câu này khó, nhưng mình chọn hải sản.
@ any: OMG yes | TRỜI đúng / now I want that | giờ mình cũng thèm
< dumplings. no contest | há cảo. khỏi bàn
> how would u describe it to someone who never tried it | bạn tả sao cho người chưa ăn bao giờ
- it's like a hug in a bowl lol | như một cái ôm trong tô vậy haha
- It's savory and a little sweet, with lots of herbs. | Vị mặn mà, hơi ngọt, nhiều rau thơm.
- It has a rich flavor, and it's best served hot. | Vị đậm đà, ngon nhất khi ăn nóng.
@ any: STOPPP | THÔI ĐIII / my stomach is making noises | bụng mình kêu rồi nè
> ok a friend takes u to their fav place | ok bạn dẫn bạn tới quán ruột của họ / and its just... bad | mà nó... dở / do u say it | bạn có nói không
- nah I'd lie haha | không, mình nói dối haha #lie
- I'd say it's not really my thing. | Mình sẽ nói là không hợp gu mình lắm. #honest
- I'd thank them and suggest somewhere else next time. | Mình cảm ơn rồi lần sau gợi ý chỗ khác. #kind
@ lie: LOL same | HAHA mình cũng vậy / "mmm so good" | "ừm ngon quá"
@ honest: brave | can đảm
@ kind: ooh classy | ồ lịch thiệp
@ any: haha good answer | haha trả lời hay

# airport travel 1
> ok ur at the airport | ok bạn đang ở sân bay / how early do u get there | bạn tới sớm cỡ nào
- 3 hours, I have anxiety | 3 tiếng, mình hay lo #early
- About two hours before. | Khoảng hai tiếng trước. #ok
- Just in time. I don't like waiting. | Vừa kịp giờ. Mình không thích chờ. #late
@ early: SAME | Y CHANG / I live there basically | mình coi như ở luôn đó
@ ok: a normal person wow | người bình thường kìa
@ late: UR INSANE | BẠN ĐIÊN RỒI / I could never | mình chịu
@ any: ok ok | ok ok
> check in time | tới giờ làm thủ tục / "any bags to check?" | "có hành lý ký gửi không ạ?"
- just this one | mỗi cái này thôi
- Yes, one suitcase. Can I have a window seat? | Có, một vali. Cho mình ghế cửa sổ được không?
- No, only a carry-on. Could I get an aisle seat, please? | Không, chỉ xách tay thôi. Cho mình ghế lối đi được không ạ?
@ any: "sure, gate 12, have a nice flight" | "dạ được, cổng 12, chúc bay vui vẻ" / look at u go | ngon lành luôn
> ur bag is too heavy | hành lý bạn quá ký / by ONE kilo | dư MỘT ký / what now | giờ sao
- wear 3 jackets lol | mặc 3 cái áo khoác haha #laugh
- Can I take something out? | Mình lấy bớt đồ ra được không?
- How much is the extra charge? | Phí thêm là bao nhiêu ạ?
@ laugh: ive done that | mình làm vậy rồi / sweating like crazy | mồ hôi như tắm
@ any: ok solved | ok xong / next: airport noodles for the price of a car | tiếp theo: tô mì sân bay giá bằng chiếc xe

# street-food travel 1
> best street food in ur opinion | món đường phố ngon nhất theo bạn / GO | NÓI ĐI
- banh mi, always | bánh mì, luôn luôn
- Grilled rice paper. It's crispy and cheap. | Bánh tráng nướng. Giòn mà rẻ.
- I'd say broken rice, although it's more of a meal. | Mình nói cơm tấm, dù nó giống một bữa ăn hơn.
@ any: ok now im hungry | ok giờ mình đói / thanks a lot | cảm ơn nhiều ghê
> my friend from abroad is visiting | bạn mình ở nước ngoài qua chơi / where do I take them first | dẫn đi đâu trước
- night market, no question | chợ đêm, khỏi hỏi
- Start with coffee, then a walking food tour. | Bắt đầu với cà phê, rồi đi bộ ăn vòng vòng.
- Somewhere local, but not too crowded for the first day. | Chỗ nào địa phương, mà ngày đầu đừng đông quá.
@ any: perfect plan | kế hoạch hoàn hảo / ur the tour guide now | bạn làm hướng dẫn viên luôn
> they ask "is it spicy?" | họ hỏi "cái này có cay không?" / its VERY spicy | nó RẤT cay / what do u say | bạn nói gì
- a little ;) | chút chút ;) #laugh
- Yes, it's quite spicy. Try a little bit first. | Có, khá cay đó. Thử một chút trước nha.
- It is, but we can ask them to make it mild. | Có, nhưng mình có thể nhờ họ làm ít cay.
@ laugh: UR EVIL | ÁC QUÁ / I love it | thích ghê
@ any: ur so kind | bạn tử tế ghê / I just gave them milk after | mình thì đưa sữa cho họ sau đó

# order-food travel 1
> ok restaurant practice | ok tập gọi món nha / im the waiter | mình là phục vụ / "hi! ready to order?" | "chào bạn! gọi món chưa ạ?"
- one sec pls! | chờ mình chút nha! #wait
- Yes, can I have the noodle soup, please? | Rồi, cho mình món mì nước nha. #order
- Not quite. What would you recommend? | Chưa hẳn. Bạn gợi ý món nào? #ask
@ wait: "no rush!" | "bạn cứ từ từ!"
@ order: "great choice" | "chọn hay lắm ạ"
@ ask: "the grilled fish is really good today" | "hôm nay cá nướng ngon lắm"
@ any: "got it!" | "dạ rồi!"
> "anything to drink?" | "uống gì không ạ?"
- just water, thanks | nước lọc thôi, cảm ơn
- An iced tea with no sugar, please. | Cho mình trà đá không đường.
- Could I have a lemonade with less ice? | Cho mình nước chanh ít đá được không?
@ any: "coming right up" | "có ngay ạ"
> now tell the waiter about an allergy | giờ báo phục vụ bạn bị dị ứng / this ones important | cái này quan trọng nha
- no peanuts pls, I'm allergic | không đậu phộng nha, mình dị ứng
- I'm allergic to peanuts. Does this have any? | Mình dị ứng đậu phộng. Món này có không?
- I have a food allergy. Could you check with the kitchen, please? | Mình bị dị ứng thực phẩm. Bạn hỏi bếp giúp mình được không?
@ any: "of course, let me check" | "dạ, để mình hỏi" / nice, that one can save ur life fr | hay, câu đó cứu mạng thật đó

# wrong-order travel 2
~ order-food: ok same restaurant | ok vẫn quán đó
> u ordered chicken | bạn gọi món gà / they brought u fish | họ mang ra cá / it looks sad | nhìn nó buồn nữa / do u say something | bạn có nói không
- nah I'd just eat the fish | không, ăn cá luôn #no
- Yes, but politely. | Có, nhưng lịch sự. #yes
- I'd tell them right away, before I start eating. | Mình báo ngay trước khi ăn. #yes
@ no: LOL its ur fish now | HAHA giờ nó là cá của bạn
@ yes: ok brave | ok can đảm / show me | làm thử coi
@ any: ok ok | ok ok
> say it to the waiter | nói với phục vụ đi
- hey, I think I got the wrong dish | bạn ơi, hình như nhầm món rồi
- Excuse me, I ordered the chicken, not the fish. | Bạn ơi, mình gọi gà chứ không phải cá.
- I'm sorry, but I think there's been a mistake with my order. | Xin lỗi, hình như món của mình bị nhầm.
@ any: "oh no im so sorry!" | "ôi mình xin lỗi ạ!" / "ill fix it right now" | "mình đổi ngay" / see easy | thấy chưa dễ mà
> they bring the chicken + free dessert | họ mang gà ra + món tráng miệng miễn phí
- ok I forgive u all | ok tha hết #laugh
- Oh, thank you! You didn't have to. | Ồ, cảm ơn nha! Không cần vậy đâu. #thanks
- That's very kind of you. I really appreciate it. | Bạn tử tế quá. Mình rất cảm kích. #thanks
@ laugh: dessert fixes everything | tráng miệng giải quyết mọi thứ
@ thanks: UR SO POLITE | BẠN LỊCH SỰ GHÊ / leave some for me | chừa mình với
@ any: best mistake ever | nhầm lẫn tuyệt nhất

# split-bill travel 2
> 6 of us went to dinner | 6 đứa đi ăn tối / someone had 1 salad | một người ăn 1 đĩa salad / someone had 3 steaks (me) | một người ăn 3 phần steak (là mình) / split evenly?? | chia đều??
- LOL no, pay for ur cows | HAHA không, trả tiền bò của bạn đi #no
- Everyone should pay for what they ordered. | Ai gọi gì trả nấy. #fair
- Even is easier, but the salad person should pay less. | Chia đều cho lẹ, nhưng người ăn salad nên trả ít hơn. #fair
@ no: OK OK | OK OK / I deserved that | đáng đời mình
@ fair: ur right | bạn đúng / I'm the villain | mình là phản diện
@ any: im paying im paying | mình trả mình trả
> how do u ask to split the bill in english | xin chia hoá đơn bằng tiếng Anh nói sao
- can we split it? | chia ra được không?
- Could we pay separately, please? | Tụi mình trả riêng được không ạ?
- Would it be possible to have separate checks? | Cho tụi mình hoá đơn riêng được không ạ?
@ any: clean | gọn / that works in most places | đi đâu cũng xài được
> friend says "ill pay u back tmr" | bạn nói "mai trả nha" / its been 3 weeks | 3 tuần rồi / ur move | tới bạn
- hey dinner money, remember? :) | ê tiền ăn tối, nhớ không? :)
- Hey, don't forget about dinner last month! | Này, đừng quên bữa tối tháng trước nha!
- Just a small reminder about dinner. You can send it whenever it's convenient. | Nhắc nhẹ vụ bữa tối nha. Khi nào tiện thì bạn chuyển.
@ any: LOL perfect | HAHA hoàn hảo / they paid AND sent a sticker | trả rồi CÒN gửi sticker nữa

# packing travel 1
> im packing for a 3 day trip | mình đang soạn đồ đi 3 ngày / I have 9 tshirts | có 9 cái áo thun / is that a lot | vậy nhiều không
- u never know lol | biết đâu được haha #laugh
- Three is enough. Maybe four. | Ba cái là đủ. Chắc bốn. #less
- I usually plan one outfit per day, plus one extra. | Mình thường tính mỗi ngày một bộ, thêm một bộ dự phòng. #less
@ laugh: EXACTLY what if I spill 6 times | ĐÚNG lỡ đổ đồ 6 lần thì sao
@ less: ok ok | ok ok / *removes one* | *bỏ ra một cái*
@ any: the bag wont close | vali không đóng được
> whats the one thing u always forget | món gì bạn luôn quên
- charger. every trip | sạc. chuyến nào cũng vậy
- My toothbrush. I buy a new one every time. | Bàn chải. Lần nào cũng mua cái mới.
- Medicine, until I actually need it. | Thuốc, tới khi cần thì mới nhớ.
@ any: LOL ok adding it to my list | HAHA ok ghi vô danh sách
> text me smth nice before I leave | nhắn gì dễ thương trước khi mình đi nha
- have fun, bring me food | đi vui nha, mang đồ ăn về
- Have a great trip! Send me photos. | Đi vui nha! Gửi ảnh cho mình.
- Safe travels! Let me know when you land. | Đi an toàn nha! Tới nơi báo mình.
@ any: AWW | AWW / ill bring u a magnet | mình mang về cho cục nam châm / and food | với đồ ăn

# flight-delay travel 2
> flight delayed | chuyến bay bị trễ / 4 HOURS | 4 TIẾNG / im living at gate 22 now | giờ mình sống ở cổng 22
- pick a good chair, it's home now | chọn ghế êm đi, nhà mới đó #laugh
- Oh no. Did they say why? | Trời. Họ có nói lý do không? #ask
- You might be able to get a meal voucher. Ask them. | Có thể xin được phiếu ăn đó. Hỏi thử đi. #tip
@ laugh: I named my chair | mình đặt tên cho cái ghế rồi / steve | steve
@ ask: "technical reasons" | "lý do kỹ thuật" / thats airport for "idk" | tiếng sân bay của "không biết"
@ tip: WAIT really | KHOAN thật hả
@ any: so bored rn | chán quá trời
> ok u ask the airline for me | ok bạn hỏi hãng bay giùm mình / im shy | mình ngại
- hi, any news on the flight? | chào bạn, chuyến bay có tin gì chưa?
- Excuse me, when is the new departure time? | Bạn ơi, giờ bay mới là mấy giờ?
- Could you tell me whether we're entitled to a meal, please? | Cho mình hỏi tụi mình có được suất ăn không ạ?
@ any: THEY GAVE ME A SANDWICH | HỌ CHO MÌNH Ổ BÁNH MÌ / ur my hero | bạn là anh hùng của mình
> entertain me for the last hour | giải trí cho mình giờ cuối đi / tell me smth random about u | kể gì đó ngẫu nhiên về bạn
- I talk to my plants | mình nói chuyện với cây
- I once got on the wrong bus and stayed on it. | Có lần mình lên nhầm xe buýt rồi ngồi luôn.
- I can't sleep unless my feet are out of the blanket. | Mình không ngủ được nếu chân không thò khỏi chăn.
@ any: WHAT | GÌ CƠ / I have so many questions | mình có quá nhiều câu hỏi / oh wait boarding!! bye steve | ủa lên máy bay rồi!! tạm biệt steve

# directions travel 2
> I got lost in a tiny town once | có lần mình lạc trong một thị trấn bé xíu / one street | một con đường / ONE | MỘT
- how is that possible lol | sao mà lạc được haha #laugh
- Did you ask someone for help? | Bạn có hỏi ai không? #ask
- I'm the same. I can't read maps at all. | Mình cũng vậy. Mình không biết đọc bản đồ. #same
@ laugh: its a talent | tài năng đó
@ ask: yes, a grandma walked me back | có, một bà cụ dắt mình về / holding my hand | nắm tay luôn
@ same: ok we cant travel together | ok tụi mình đừng đi chung / or we MUST | hoặc PHẢI đi chung
@ any: true story | chuyện thật đó
> stop a stranger and ask for the train station | hỏi đường người lạ tới ga tàu đi
- hey, which way to the station? | chào, đường nào ra ga vậy?
- Excuse me, how do I get to the train station? | Xin lỗi, đi ra ga tàu thế nào ạ?
- Sorry to bother you. Could you tell me the way to the train station? | Xin lỗi làm phiền. Bạn chỉ giúp mình đường ra ga được không?
@ any: "go straight, then second left" | "đi thẳng, rồi rẽ trái ở ngã thứ hai"
> now a tourist asks U | giờ khách du lịch hỏi BẠN / "is it far to walk?" | "đi bộ có xa không?"
- nah, like 5 min | không, cỡ 5 phút #near
- About ten minutes. It's easy to find. | Khoảng mười phút. Dễ tìm lắm. #near
- It's a bit far on foot. I'd take a taxi. | Đi bộ hơi xa. Mình thì đi taxi. #far
@ near: "thank u so much!" | "cảm ơn nhiều nha!" / u made someones day | bạn làm ai đó vui cả ngày
@ far: "ah ok, thanks for telling me!" | "à ok, cảm ơn đã cho mình biết!"
@ any: they smiled at u | họ cười với bạn kìa

# travel-buddy travel 2
> perfect travel buddy | bạn đồng hành hoàn hảo / planner or "lets see what happens"? | người lên kế hoạch hay "tới đâu hay tới đó"?
- planner, with spreadsheets | người lên kế hoạch, có bảng tính #plan
- Someone relaxed. Plans always change anyway. | Người thoải mái. Kế hoạch kiểu gì cũng đổi. #free
- A bit of both. Plan the mornings, keep the evenings free. | Mỗi thứ một ít. Sáng có kế hoạch, tối để trống. #mix
@ plan: marry me (as friends) | cưới mình đi (kiểu bạn bè) / I cant plan lunch | mình còn không tính nổi bữa trưa
@ free: YESSS vibes only | YEAHH cứ chill thôi
@ mix: ok genius | ok thiên tài
@ any: good to know | biết vậy đã
> ur friend wants to wake up at 5 for sunrise | bạn bạn muốn dậy 5 giờ ngắm bình minh / on HOLIDAY | đang ĐI CHƠI mà
- take pics for me, I'm sleeping | chụp giùm nha, mình ngủ #no
- Okay, but only once. | Ok, nhưng một lần thôi. #once
- I'll go if you promise me a big breakfast. | Mình đi nếu bạn hứa có bữa sáng to. #once
@ no: correct | chuẩn / the sun will be there later | lát mặt trời vẫn ở đó
@ once: aw ur a good friend | aw bạn tốt ghê / the breakfast better be HUGE | bữa sáng phải TO nha
@ any: haha fair | haha hợp lý
> ok where should we go next | ok mình đi đâu tiếp / sell it to me | thuyết phục mình đi
- da lat, cold air and hot soy milk | đà lạt, trời lạnh và sữa đậu nành nóng
- Hoi An. We can walk and eat all day. | Hội An. Mình đi bộ với ăn cả ngày.
- Somewhere quiet by the sea, with no meetings. | Chỗ nào yên tĩnh gần biển, không có họp hành.
@ any: BOOKED | ĐẶT LUÔN / (in my head) | (trong đầu)

# spicy travel 1
> how spicy can u go | bạn ăn cay tới mức nào / 1 to 10 | thang 1 tới 10
- 10, I feel nothing | 10, không cảm thấy gì #high
- Maybe a six. I sweat a lot. | Chắc sáu. Mình đổ mồ hôi nhiều. #mid
- Two, honestly. Black pepper is enough for me. | Thật ra là hai. Tiêu đen là đủ với mình. #low
@ high: ur not human | bạn không phải người
@ mid: sweating is part of the flavor | mồ hôi là một phần hương vị
@ low: PEPPER?? | TIÊU Á?? / ok ill protect u | ok mình bảo vệ bạn
@ any: noted lol | ghi nhận haha
< a 4 pretending to be an 8 | mức 4 mà giả vờ là 8
> I ate a chili on a dare | mình ăn trái ớt vì bị thách / my ears are ringing | tai mình ù rồi / HELP | CỨU
- MILK. now | SỮA. ngay
- Drink some milk. Water makes it worse. | Uống sữa đi. Uống nước còn tệ hơn.
- Try some rice or yogurt, and breathe slowly. | Thử ăn cơm hoặc sữa chua, và thở chậm thôi.
@ any: ok ok | ok ok / im alive | mình còn sống / biscuit watched the whole thing | biscuit ngồi xem hết
> whats the craziest dare u ever did | lời thách điên nhất bạn từng làm là gì
- sang in public. badly | hát giữa chỗ đông người. dở lắm
- I ate a whole lemon without making a face. | Mình ăn nguyên trái chanh mà mặt không nhăn.
- I spoke English to a stranger for five minutes. | Mình nói tiếng Anh với người lạ năm phút.
@ any: LEGEND | HUYỀN THOẠI / id pay to see that | mình trả tiền để xem

# hotel-noise travel 3
~ hotel: ok hotel part 2 | ok chuyện khách sạn phần 2
> its midnight in the hotel | nửa đêm ở khách sạn / the room next door is having a PARTY | phòng bên cạnh đang MỞ TIỆC / what do u do | bạn làm gì
- join them lol | qua chơi chung haha #laugh
- I'd call the front desk. | Mình sẽ gọi lễ tân. #call
- I'd wait a little, and then ask them politely. | Mình đợi một chút, rồi nhắc họ lịch sự. #wait
@ laugh: UR FUN | BẠN VUI GHÊ / do they have snacks | họ có đồ ăn không
@ call: smart, zero drama | khôn, không ồn ào
@ wait: so patient | kiên nhẫn ghê
@ any: ok ok | ok ok
> ok call reception | ok gọi lễ tân đi / "front desk, how can I help?" | "lễ tân xin nghe, mình giúp gì được ạ?"
- hi, it's super loud next door | chào bạn, phòng bên ồn quá
- Hi, the room next to mine is very noisy. Could you ask them to stop? | Chào bạn, phòng bên cạnh ồn quá. Bạn nhắc họ giúp mình được không?
- Good evening. I'm sorry to call so late, but I can't sleep because of the noise next door. | Chào bạn. Xin lỗi gọi trễ, nhưng phòng bên ồn quá mình không ngủ được.
@ any: "im so sorry, well take care of it" | "mình xin lỗi, bên mình xử lý ngay ạ"
> its still loud 30 min later | 30 phút sau vẫn ồn / ask for another room | xin đổi phòng đi
- can I just switch rooms? | mình đổi phòng được không?
- It's still loud. Is there another room I could move to? | Vẫn ồn lắm. Có phòng khác cho mình chuyển không?
- I understand you've tried, but I'd like to change rooms, please. | Mình hiểu bạn đã cố, nhưng mình muốn đổi phòng ạ.
@ any: "of course, a quiet one on the top floor" | "dạ có, một phòng yên tĩnh tầng trên cùng" / upgraded AGAIN | lại được nâng hạng NỮA / teach me ur ways | dạy mình với

# food-photo travel 1
> do u take pics of ur food before eating | bạn có chụp đồ ăn trước khi ăn không
- camera eats first | máy ảnh ăn trước #yes
- Only if it looks really good. | Chỉ khi nhìn thật ngon. #some
- Not really. I'm too hungry to wait. | Không hẳn. Mình đói quá không chờ nổi. #no
@ yes: thats the law | luật là vậy
@ some: reasonable | hợp lý
@ no: LOL the food is safe from u | HAHA đồ ăn không kịp lên hình / not safe at all actually | mà thật ra không an toàn chút nào
@ any: haha ok | haha ok
> I dropped my phone in the soup | mình làm rớt điện thoại vô tô súp / for a PICTURE | vì một TẤM HÌNH
- was the soup ok | súp có sao không #laugh
- Oh no! Does it still work? | Trời! Nó còn chạy không? #ask
- Turn it off quickly and let it dry. | Tắt máy nhanh rồi để khô. #tip
@ laugh: THE SOUP WAS FINE | SÚP KHÔNG SAO / thanks for asking | cảm ơn đã hỏi
@ ask: yes but it smells like garlic | còn mà có mùi tỏi / forever | mãi mãi
@ tip: ok ok doing it | ok ok làm liền
@ any: not my best day | không phải ngày đẹp nhất
> write me a caption for the pic | viết caption cho tấm hình đi / soup + phone | súp + điện thoại
- hot new phone | điện thoại nóng hổi vừa ra lò
- My phone was hungry too. | Điện thoại mình cũng đói.
- Some meals are worth the risk. | Có những bữa ăn đáng để mạo hiểm.
@ any: POSTED | ĐĂNG RỒI / 47 likes already | 47 lượt thích rồi / I owe u a soup | nợ bạn tô súp
`);
