// Aqua, gia sư: ấm áp, hỏi han, câu rõ, ít viết tắt.
import { parse } from './parse.js';
export default parse(`
# day-check daily 1
> hey you | chào bạn / how's your day going? | hôm nay của bạn sao rồi?
- pretty good! kinda busy tho | khá ổn! mà hơi bận #good
- Not bad, just a bit tired. | Cũng ổn, chỉ hơi mệt. #tired
- It's going well, thank you for asking. | Mọi việc tốt, cảm ơn bạn đã hỏi. #good
@ good: oh, I'm happy to hear that | ồ, nghe vậy mình vui
@ tired: aw, long day? | aw, ngày dài hả? / same here, a little | mình cũng hơi vậy
@ bad: oh no | ôi không / I'm sorry it's been like that | thương ghê, sao lại vậy
@ any: ah, okay | à, ok
< mine was okay, mostly coffee | mình cũng ổn, chủ yếu là cà phê
> did you eat yet? | bạn ăn gì chưa?
- not yet, starving rn | chưa, đang đói muốn xỉu #no
- Yeah, I just had lunch. | Rồi, mình vừa ăn trưa. #yes
- Not yet, but I'm about to. | Chưa, nhưng mình sắp ăn. #no
@ yes: good, I'm proud of you | tốt, tự hào về bạn
@ no: please go eat something | đi ăn gì đi nha / I'll wait | mình đợi
@ any: haha, okay | haha, ok
< I had noodles again | mình lại ăn mì
> what's the plan for tonight? | tối nay bạn tính làm gì? / please say resting | nói là nghỉ ngơi đi nha
- nothing much, prob just chilling | không có gì, chắc nằm chill thôi #rest
- I'm gonna watch something and sleep early. | Mình tính xem gì đó rồi ngủ sớm. #rest
- I still have some work to finish, actually. | Thật ra mình còn chút việc phải xong. #busy
@ rest: that sounds perfect | nghe lý tưởng luôn
@ busy: oh no | ôi không / don't stay up too late, okay? | đừng thức khuya quá nha?
@ any: okay, sounds like a plan | ok, vậy cũng được
< me? a blanket and a book | mình hả? một cái chăn và một quyển sách

# coffee daily 1
> are you a coffee person or a tea person? | bạn thuộc phe cà phê hay phe trà?
- coffee or I can't function | cà phê, không có là đơ #coffee
- Tea, mostly. Coffee keeps me awake. | Chủ yếu là trà. Cà phê làm mình mất ngủ. #tea
- I like both, but I'd go for coffee in the morning. | Mình thích cả hai, nhưng buổi sáng thì chọn cà phê. #both
@ coffee: okay, we can be friends | ok, tụi mình làm bạn được
@ tea: so calm of you | điềm đạm ghê
@ both: the best of both worlds | được cả đôi đường
@ any: I'll remember that | mình sẽ nhớ
< coffee. a little too much of it | cà phê. hơi nhiều quá
> there's a new place near me | gần chỗ mình có quán mới / do you want to try it sometime? | bữa nào đi thử không?
- I'm down! when? | đi chứ! khi nào? #yes
- Sure, how about Saturday? | Được, thứ Bảy nhé? #yes
- I'd love to, but this week is a bit full. | Mình thích lắm, nhưng tuần này hơi kín. #no
@ yes: yay | yeah / let's say Saturday morning | chốt sáng thứ Bảy nha
@ no: no pressure at all | không sao đâu / next time, then | vậy lần sau nha
@ any: okay, just let me know | ok, có gì báo mình
> now let's pretend it's that day | giờ giả vờ tới hôm đó nha / I'm here and you're 15 minutes late | mình tới rồi, bạn trễ 15 phút / where are you? | bạn đang ở đâu?
- omw!! so sorry | đang tới!! xin lỗi nha #sorry
- Sorry, I'm stuck in traffic. Be there in 10. | Xin lỗi, mình kẹt xe. 10 phút nữa tới. #sorry
- I'm so sorry to keep you waiting. I'll be there shortly. | Xin lỗi vì để bạn chờ. Mình tới ngay. #sorry
@ sorry: haha, it's okay | haha, không sao / I already ordered cake | mình gọi bánh trước rồi
@ any: haha, okay | haha, ok / then I'm eating your cake | vậy mình ăn phần bánh của bạn

# weekend daily 1
> what does a perfect weekend look like for you? | cuối tuần lý tưởng của bạn trông thế nào?
- bed. all day. no shame | giường. cả ngày. không ngại #rest
- Sleeping in, then a slow breakfast. | Ngủ nướng, rồi ăn sáng thong thả. #rest
- I like to get out of the city if I can. | Nếu được thì mình thích ra khỏi thành phố. #out
@ rest: that's not lazy, that's healing | đó không phải lười, đó là hồi phục
@ out: oh, fresh air | ồ, không khí trong lành / I need that too | mình cũng cần
@ any: that sounds so nice | nghe thích ghê
< mine has a novel and zero alarms | của mình là một quyển truyện và không báo thức
> and what does it actually look like? | còn thực tế thì sao?
- laundry and more laundry lol | giặt đồ rồi lại giặt đồ haha #laugh
- I end up cleaning and running errands. | Rốt cuộc mình dọn nhà và chạy việc vặt.
- To be honest, I often catch up on work. | Thật ra mình hay làm bù việc. #work
@ laugh: haha, the laundry never ends | haha, giặt hoài không hết
@ work: oh, that's not a weekend | ôi, vậy đâu phải cuối tuần
@ any: that's real life, I guess | đời thật là vậy ha
> pick one small thing for this weekend | chọn một điều nhỏ cho cuối tuần này nha / just for you | chỉ cho bạn thôi
- a nap with no guilt | ngủ trưa không áy náy
- I'll go for a walk and leave my phone at home. | Mình sẽ đi dạo và để điện thoại ở nhà.
- I'd like to have a proper meal with my family. | Mình muốn ăn một bữa tử tế với gia đình.
@ any: I love that | thích quá / tell me how it goes | rồi kể mình nghe nha

# rain daily 1
> it's pouring here | chỗ mình đang mưa xối xả / do you like rain? | bạn có thích mưa không?
- love it, if I'm in bed | thích, nếu đang nằm trên giường #yes
- Only when I don't have to go out. | Chỉ khi mình không phải ra ngoài. #some
- Not really. The traffic gets terrible. | Không hẳn. Kẹt xe kinh khủng. #no
@ yes: rain plus a blanket | mưa cộng cái chăn / nothing better | không gì bằng
@ some: that's the only correct rule | luật đó là chuẩn nhất
@ no: oh, the traffic, yes | ồ, kẹt xe, đúng rồi
@ any: mm, I get it | ừm, mình hiểu
< I love the sound, not the wet shoes | mình thích tiếng mưa, không thích giày ướt
> did you ever get completely soaked? | bạn có lần nào ướt như chuột lột chưa?
- yep, on a day I wore white | rồi, đúng hôm mặc đồ trắng #laugh
- Yes, right before a meeting. | Rồi, ngay trước một cuộc họp. #bad
- Many times. Now I always keep a raincoat with me. | Nhiều lần rồi. Giờ mình luôn mang áo mưa. #smart
@ laugh: oh no, of course it was white | trời, tất nhiên phải là đồ trắng
@ bad: oh no, not before a meeting | trời, đừng ngay trước buổi họp chứ
@ smart: lesson learned | rút kinh nghiệm rồi ha
@ any: oh wow, okay | ồ, ok
> your friend is stuck in the rain with no umbrella | bạn của bạn kẹt mưa mà không có ô / what do you text them? | bạn nhắn gì cho họ?
- stay there, I'm coming to get you | đứng đó đi, mình tới đón
- Do you want me to pick you up? | Bạn có muốn mình qua đón không?
- Is there somewhere dry you can wait? I'll bring an umbrella. | Có chỗ nào khô để bạn chờ không? Mình mang ô tới.
@ any: you're such a good friend | bạn tốt bụng ghê / I'd remember that forever | gặp mình thì nhớ cả đời

# noisy-neighbor daily 2
> my neighbor is singing again | hàng xóm mình lại hát / it's 11 pm | 11 giờ đêm rồi / the same song, too | mà vẫn bài đó
- noooo, headphones time | khônggg, tới giờ đeo tai nghe #laugh
- Oh no. Is it at least a good song? | Ôi. Ít ra bài đó có hay không? #ask
- That must be hard. Have you talked to them? | Chắc mệt lắm. Bạn nói chuyện với họ chưa? #talk
@ laugh: they're on already | mình đeo rồi đó
@ ask: it was, the first ten times | mười lần đầu thì hay
@ talk: not yet, I'm too shy | chưa, mình ngại quá
@ any: I'm trying to be patient | mình đang cố kiên nhẫn
> can you help me write a nice message? | bạn giúp mình viết tin nhắn nhẹ nhàng được không? / I don't want to sound angry | mình không muốn nghe như đang giận
- hey, love the voice, but it's 11 pm lol | chào, giọng hay đó, mà 11 giờ rồi haha
- Hi! Could you turn it down a little? I have work tomorrow. | Chào bạn! Bạn vặn nhỏ chút được không? Mai mình đi làm.
- Sorry to bother you. Would you mind keeping it down after ten? | Xin lỗi đã làm phiền. Sau 10 giờ bạn giữ yên lặng giúp mình được không?
@ any: oh, that's good | ồ, hay đó / friendly but clear | thân thiện mà rõ ràng
> they said sorry and gave me fruit | họ xin lỗi và cho mình trái cây / now I feel bad | giờ mình thấy áy náy
- free fruit, you won | có trái cây miễn phí, bạn thắng rồi #laugh
- Don't feel bad. You asked nicely. | Đừng áy náy. Bạn nói rất lịch sự mà.
- That's how good neighbors are made. | Hàng xóm tốt là từ đó mà ra.
@ laugh: haha, I did win | haha, đúng là mình thắng
@ any: you're right | bạn nói đúng / I'll bring them something back | mình sẽ đem gì đó qua lại

# elevator daily 2
> I met someone from my building in the elevator | mình gặp một người cùng toà nhà trong thang máy / we both stared at the numbers | cả hai cùng nhìn chằm chằm vào số tầng / do you do small talk? | bạn có hay nói chuyện xã giao không?
- nope, I check my phone | không, mình xem điện thoại #no
- A little. Mostly about the weather. | Một chút. Chủ yếu nói về thời tiết. #yes
- I try to. A simple hello is enough. | Mình cố. Chào một câu là đủ. #yes
@ no: haha, the fake phone check | haha, giả vờ xem điện thoại
@ yes: that's brave before coffee | chưa uống cà phê mà vậy là can đảm
@ any: mm, I understand | ừm, mình hiểu
> let's practice | mình tập thử nha / you're in the elevator and I walk in | bạn đang trong thang máy, mình bước vào / "hi, which floor?" | "chào, bạn lên tầng mấy?"
- five, thanks! | tầng năm, cảm ơn!
- Hi! Fifth floor, please. | Chào bạn! Tầng năm nhé.
- Good morning. Could you press five for me, please? | Chào buổi sáng. Bạn bấm tầng năm giúp mình nhé?
@ any: sure | được chứ / "busy day today?" | "hôm nay bận không?"
> now keep it going, just one more line | giờ nói tiếp, chỉ một câu nữa thôi
- same as always, you? | như mọi khi, còn bạn? #back
- Yeah, but it's almost the weekend. | Ừ, nhưng sắp cuối tuần rồi. #nice
- A little. I hope yours goes smoothly. | Một chút. Chúc bạn một ngày suôn sẻ. #nice
@ back: "can't complain!" | "không có gì để than!" / see, that was easy | đó, dễ mà
@ nice: see? | thấy chưa? / two lines and it's not awkward anymore | hai câu là hết ngượng
@ any: perfect | tuyệt / short is totally fine | ngắn cũng được mà

# cancel-plan daily 2
> I have dinner plans tonight | tối nay mình có hẹn ăn tối / and I really don't want to go | mà mình thật sự không muốn đi / does that happen to you? | bạn có bị vậy không?
- every. single. time. | lần. nào. cũng. vậy. #yes
- Yes, especially after a long day. | Có, nhất là sau một ngày dài. #yes
- Sometimes, but I'm usually glad once I get there. | Đôi khi, nhưng tới nơi rồi thường lại vui. #go
@ yes: okay, so it's not just me | ok, vậy không phải mỗi mình
@ go: ugh, that's true | haizz, đúng thật / I hate that it's true | ghét là nó đúng
@ any: mm, okay | ừm, ok
> if you had to cancel, what would you say? | nếu phải huỷ hẹn, bạn sẽ nói gì? / no fake sickness | không giả bệnh nha
- I'm wiped out, can we do next week? | mình đuối quá, tuần sau được không?
- I'm really tired today. Can we move it to Friday? | Hôm nay mình mệt quá. Dời sang thứ Sáu được không?
- I'm so sorry for the late notice. Could we reschedule? | Xin lỗi vì báo gấp. Mình hẹn lại được không?
@ any: that's honest and kind | thật lòng mà tử tế / and you offered another time | lại còn đề nghị lúc khác
> do you get upset when people cancel on you? | người ta huỷ hẹn với bạn thì bạn có buồn không?
- nah, secretly happy lol | không, mừng thầm haha #laugh
- Not if they tell me early. | Không, nếu họ báo sớm. #early
- A little, if it happens too often. | Hơi buồn, nếu xảy ra nhiều quá. #often
@ laugh: haha, the joy of staying home | haha, niềm vui được ở nhà
@ early: yes, early is everything | đúng, báo sớm là quan trọng nhất
@ often: that's fair | vậy cũng đúng / once is life, five times is a message | một lần là chuyện thường, năm lần là có ý rồi
@ any: that makes sense | hợp lý

# gift daily 2
> I need gift ideas | mình cần ý tưởng quà / my friend turns 30 next week | tuần sau bạn mình tròn 30 / they say "I don't need anything" | người ta nói "không cần gì đâu"
- that's a trap | đó là cái bẫy #laugh
- What do they like to do on weekends? | Cuối tuần họ thích làm gì? #ask
- In that case, an experience might be better than a thing. | Vậy thì một trải nghiệm có khi hay hơn món đồ. #good
@ laugh: I knew it | mình biết mà
@ ask: cook, and complain about the dishes | nấu ăn, rồi than chuyện rửa chén
@ good: oh, like a class or a dinner | ồ, như một lớp học hay bữa tối
@ any: hmm, okay | hừm, ok
> what's the best gift you ever got? | món quà tuyệt nhất bạn từng nhận là gì?
- food. always food | đồ ăn. luôn là đồ ăn #food
- A handwritten letter from a friend. | Một lá thư tay của bạn mình. #heart
- Someone remembered a small thing I said months ago. | Có người nhớ một điều nhỏ mình nói mấy tháng trước. #heart
@ food: you can't go wrong with food | đồ ăn thì không sai được
@ heart: oh, that would make me cry | ôi, gặp mình chắc khóc
@ any: aw, that's lovely | aw, dễ thương ghê
< a plant. I'm sorry to say it's gone now | một cái cây. tiếc là giờ nó đi rồi
> help me write the card | giúp mình viết thiệp nha / warm, but not too serious | ấm áp mà đừng nghiêm túc quá
- happy 30th! still younger than you feel | chúc mừng tuổi 30! vẫn trẻ hơn cảm giác của cậu
- Happy birthday! I'm so lucky to have you as a friend. | Chúc mừng sinh nhật! Mình may mắn khi có cậu là bạn.
- Wishing you a year full of good people and good food. | Chúc cậu một năm đầy người tốt và món ngon.
@ any: perfect, I'm writing that down | tuyệt, mình chép lại liền / you have a gift for this | bạn có khiếu đó

# declutter daily 2
> I'm cleaning my closet | mình đang dọn tủ đồ / there's a shirt from 2015 | có cái áo từ năm 2015 / keep it or let it go? | giữ hay bỏ?
- let it gooo | bỏ điii #go
- If you haven't worn it in a year, let it go. | Cả năm chưa mặc thì bỏ đi. #go
- Keep it if it means something to you. | Giữ lại nếu nó có ý nghĩa với bạn. #keep
@ go: okay, goodbye shirt | ok, tạm biệt áo
@ keep: it does, a little | có, một chút / okay, it stays | ok, giữ lại
@ any: hmm, that helps | hừm, vậy cũng đỡ
> are you a keeper or a thrower? | bạn thuộc phe giữ hay phe bỏ?
- I keep everything, it's bad | mình giữ hết, tệ lắm #keep
- I throw things away and then regret it. | Mình bỏ đi rồi lại tiếc. #laugh
- I try to clear things out twice a year. | Mình cố dọn mỗi năm hai lần. #neat
@ keep: every box has a story, right? | hộp nào cũng có chuyện riêng, đúng không?
@ laugh: haha, the next day you need it | haha, hôm sau lại cần tới
@ neat: twice a year is impressive | mỗi năm hai lần là giỏi đó
@ any: I'm somewhere in the middle | mình ở khoảng giữa
> what's one old thing you'll never throw away? | món đồ cũ nào bạn sẽ không bao giờ bỏ?
- my ugly but comfy hoodie | cái hoodie xấu mà thoải mái
- A box of letters from school. | Một hộp thư hồi đi học.
- Something my grandmother gave me. | Một món bà mình tặng.
@ any: oh, that one stays forever | ồ, món đó thì giữ mãi / I love that you kept it | mình thích việc bạn còn giữ nó

# lend-money daily 3
> can I ask for your advice? | mình xin ý kiến bạn nha? / a friend borrowed money two months ago | một người bạn mượn tiền hai tháng trước / they haven't said anything since | từ đó tới giờ không nói gì
- oof, awkward | ôi, khó xử #bad
- Did you agree on a date to pay it back? | Hai bên có hẹn ngày trả không? #ask
- It's possible they simply forgot. | Có thể họ chỉ quên thôi. #kind
@ bad: so awkward | khó xử lắm
@ ask: no, that was my mistake | không, đó là lỗi của mình
@ kind: I hope so | mình cũng mong vậy
@ any: I keep thinking about it | mình cứ nghĩ hoài
> how would you bring it up? | bạn sẽ mở lời thế nào?
- hey, about that money... | ê, về khoản tiền đó...
- Hey, do you think you could pay me back this month? | Này, tháng này bạn trả lại mình được không?
- I hope this isn't awkward, but could we talk about the money I lent you? | Mong là không ngại, nhưng mình nói về khoản mình cho mượn được không?
@ any: clear, but not cold | rõ mà không lạnh lùng / I think I can send that | mình nghĩ mình gửi được
> they said "oh no, I totally forgot, sending it now" | họ nói "trời, quên mất tiêu, chuyển liền đây" / I worried for two months for nothing | mình lo hai tháng trời không vì gì cả
- classic overthinking lol | nghĩ nhiều kinh điển haha #laugh
- See? One message was enough. | Thấy chưa? Một tin nhắn là đủ.
- I'm glad it worked out, and that you spoke up. | Mừng là ổn, và mừng là bạn đã lên tiếng.
@ laugh: it's my best sport | môn mình giỏi nhất đó
@ any: next time I'll just ask | lần sau mình hỏi luôn / thank you for helping me | cảm ơn bạn đã giúp

# compliment daily 2
> someone said I have a calm voice today | hôm nay có người nói giọng mình nghe bình yên / I said "no I don't" | mình đáp "đâu có" / why do we do that? | sao mình cứ vậy nhỉ?
- because accepting it feels weird | vì nhận lời khen thấy kỳ kỳ #same
- I do the same thing. It's a habit. | Mình cũng vậy. Thói quen rồi. #same
- Maybe we're taught to be modest. | Có lẽ mình được dạy phải khiêm tốn. #deep
@ same: we need to practice | tụi mình phải tập thôi
@ deep: mm, I think that's it | ừm, chắc đúng vậy
@ any: yes, something like that | ừ, kiểu vậy
> okay, practice time | ok, tập nha / you explain things really clearly | bạn giải thích mọi thứ rất rõ / now, no denying it | giờ không được chối
- aww thanks, I try | aww cảm ơn, mình có cố #thanks
- Thank you! That made my day. | Cảm ơn bạn! Nghe vui cả ngày. #thanks
- Thank you, that means a lot to me. | Cảm ơn bạn, điều đó rất có ý nghĩa với mình. #thanks
@ thanks: see how easy that was? | thấy dễ chưa?
@ no: no no | không không / just say "thank you" | chỉ cần nói "cảm ơn" thôi
@ any: I meant it, by the way | mình nói thật đó nha
> now your turn | giờ tới bạn / compliment someone you work with | khen một người bạn làm cùng đi
- you're a lifesaver, seriously | bạn cứu nguy thật luôn đó
- You handled that call really well. | Bạn xử lý cuộc gọi đó rất tốt.
- I really appreciate how careful you are with details. | Mình rất quý sự cẩn thận của bạn với từng chi tiết.
@ any: they would smile all day | người đó chắc cười cả ngày / send it for real, maybe? | hay là gửi thật đi?

# late-reply daily 1
> I just found a message from last week | mình vừa thấy một tin nhắn từ tuần trước / I read it and forgot to answer | mình đọc rồi quên trả lời / do you do that too? | bạn có vậy không?
- all the time, I reply in my head | hoài, mình trả lời trong đầu #laugh
- Yes, and then I feel guilty. | Có, rồi thấy có lỗi. #yes
- I try to reply the same day. | Mình cố trả lời trong ngày. #neat
@ laugh: yes, in my head it was a great reply | đúng, trong đầu mình câu trả lời hay lắm
@ yes: the guilt makes it even slower | càng thấy có lỗi càng trả lời chậm
@ neat: teach me | dạy mình với
@ any: okay, that makes me feel better | ok, nghe vậy đỡ hơn
> what would you write after a week? | sau một tuần thì bạn sẽ viết gì?
- omg just saw this, sorry!! | trời giờ mới thấy, xin lỗi nha!! #sorry
- Sorry for the late reply! It's been a crazy week. | Xin lỗi trả lời trễ! Tuần này điên quá. #sorry
- I apologize for the delay. Thank you for your patience. | Xin lỗi vì chậm trễ. Cảm ơn bạn đã kiên nhẫn. #sorry
@ sorry: short and honest, good | ngắn mà thật, tốt
@ any: that works | vậy được đó
> do you like calls or messages more? | bạn thích gọi điện hay nhắn tin hơn?
- messages. calls scare me | nhắn tin. gọi điện sợ lắm #text
- Messages, unless it's urgent. | Nhắn tin, trừ khi gấp. #text
- For important things, I prefer to call. | Chuyện quan trọng thì mình thích gọi. #call
@ text: you're in the right place, then | vậy bạn tới đúng chỗ rồi
@ call: that's very mature | vậy là chững chạc lắm
@ any: mm, both have their moments | ừm, mỗi cái có lúc riêng

# cook-fail daily 2
> I tried to cook tonight | tối nay mình thử nấu ăn / the smoke alarm joined me | chuông báo khói tham gia luôn
- LOL are you ok | HAHA có sao không #laugh
- Oh no! What were you making? | Trời! Bạn nấu gì vậy? #ask
- I hope nobody got hurt. Is the kitchen all right? | Mong là không ai bị gì. Bếp ổn chứ? #kind
@ laugh: I'm fine, my pride is not | mình ổn, lòng tự trọng thì không
@ ask: just eggs | trứng thôi / I don't want to talk about it | mình không muốn nhắc nữa
@ kind: everyone's fine, just a sad pan | ai cũng ổn, chỉ có cái chảo buồn
@ any: so I'm having noodles again | nên mình lại ăn mì
> can you cook? | bạn nấu ăn được không?
- I can boil water, does that count | mình biết đun nước, có tính không #no
- A few simple dishes, nothing fancy. | Vài món đơn giản, không cầu kỳ. #yes
- Yes, cooking helps me relax. | Có, nấu ăn giúp mình thư giãn. #yes
@ no: it counts today | hôm nay thì tính
@ yes: I'm coming over for dinner | mình qua ăn tối nha
@ any: that's better than me | vậy hơn mình rồi
> teach me one easy dish | dạy mình một món dễ đi / explain it in one or two lines | giải thích trong một hai câu thôi
- eggs, rice, soy sauce. done | trứng, cơm, nước tương. xong
- Fry some garlic, add the rice, then add an egg. | Phi tỏi, cho cơm vào, rồi thêm trứng.
- First, boil the noodles. Then add vegetables and a little sesame oil. | Đầu tiên luộc mì. Rồi thêm rau và chút dầu mè.
@ any: even I can do that | cái này thì mình cũng làm được / I hope | hy vọng vậy

# novel love 2
> I stayed up till 2 reading a novel | mình thức tới 2 giờ đọc truyện / two women, enemies to lovers | hai cô gái, từ ghét thành yêu / no regrets | không hối hận
- omg title?? now | trời tên truyện?? nói mau #ask
- I love that kind of story. Is it a slow burn? | Mình mê kiểu đó. Tình cảm có phát triển chậm không? #slow
- That sounds lovely. I'm looking for something new to read. | Nghe hay quá. Mình đang tìm truyện mới để đọc. #good
@ ask: I'll tell you when I finish it | đọc xong mình nói / I don't recommend stories I haven't finished | truyện chưa đọc xong mình không giới thiệu đâu
@ slow: such a slow burn | chậm ơi là chậm / they hold hands in chapter 40 | chương 40 mới nắm tay
@ good: oh, a fellow reader | ồ, dân đọc truyện đây rồi
@ any: I know, I know, I should sleep | biết rồi, biết rồi, mình nên ngủ
> do you prefer slow burn or love at first sight? | bạn thích yêu chậm hay yêu từ cái nhìn đầu tiên?
- slow burn, make me suffer | yêu chậm, hành mình đi #slow
- Slow burn. The tension is the best part. | Yêu chậm. Đoạn căng thẳng là hay nhất. #slow
- I enjoy both, as long as the characters feel real. | Cả hai, miễn là nhân vật chân thật. #maybe
@ slow: yes, the tension | đúng, cái sự căng thẳng đó / we would share books | tụi mình đổi sách cho nhau được đó
@ maybe: that's a good point | nói đúng thật
@ any: mm, interesting | ừm, thú vị
< slow burn, always | yêu chậm, luôn luôn
> tell me about a character you love | kể mình nghe một nhân vật bạn mê đi / one line is enough | một câu là đủ
- cold outside, total softie inside | ngoài lạnh, trong mềm xèo
- She's quiet, but she always protects her friends. | Cô ấy ít nói nhưng luôn bảo vệ bạn bè.
- She's an ambitious woman who slowly learns to trust people. | Cô ấy nhiều tham vọng và dần học cách tin người khác.
@ any: okay, I love her already | ok, mình mê cô ấy rồi / you describe people so well | bạn tả người hay ghê

# makeup love 2
> my friend and her girlfriend had a small fight | bạn mình với bạn gái cãi nhau nhẹ / over dishes | vì chuyện rửa chén / who should text first? | ai nên nhắn trước?
- whoever left the dishes lol | ai bỏ chén đó thì nhắn haha #laugh
- The person who feels calmer. | Người nào bình tĩnh hơn. #wise
- It doesn't matter who's first, as long as they talk. | Ai trước cũng được, miễn là nói chuyện với nhau. #wise
@ laugh: haha, that's justice | haha, vậy mới công bằng
@ wise: that's wise | chí lý / I'm telling her that | mình sẽ nói với cô ấy vậy
@ any: mm, I'll pass that on | ừm, để mình nhắn lại
> help me write the text for her | giúp mình soạn tin cho cô ấy nha / sweet, but not too much | ngọt ngào mà đừng sến quá
- hey, my bad about earlier. miss you | ê, lỗi mình lúc nãy. nhớ cậu
- I'm sorry about earlier. Can we talk tonight? | Xin lỗi chuyện lúc nãy. Tối nay mình nói chuyện nhé?
- I'm sorry for how I spoke to you. You matter to me more than being right. | Xin lỗi vì cách mình nói. Em quan trọng hơn chuyện ai đúng.
@ any: aw | aw / okay, she's sending it | ok, cô ấy gửi đây / you're good at this | bạn giỏi vụ này ghê
> there's an update | có tin mới nè / she got "come home, I washed the dishes" | cô ấy nhận được "về nhà đi, em rửa chén rồi"
- nooo that's so cute | trời ơi cưng quá
- That's really sweet. I'm happy for them. | Dễ thương thật. Mừng cho hai người.
- I'm so glad they worked it out. | Mừng là họ đã làm lành.
@ any: me too | mình cũng vậy / we did a good thing today | hôm nay tụi mình làm được việc tốt

# crush-text love 1
> my cousin likes someone from her book club | em họ mình thích một người trong nhóm đọc sách / she has written "hi" and deleted it five times | nó viết "hi" rồi xoá năm lần rồi
- omg just send it | trời gửi đại đi #go
- Poor thing. What is she afraid of? | Tội ghê. Cô ấy sợ gì vậy? #ask
- She could start with a question about the book. | Cô ấy có thể mở đầu bằng câu hỏi về quyển sách. #smart
@ go: that's what I said | mình cũng nói vậy đó
@ ask: a reply with only one word | sợ nhận lại đúng một chữ
@ smart: oh, that's natural | ồ, vậy tự nhiên ghê
@ any: I'm more nervous than she is | mình còn hồi hộp hơn nó
> what should the first message be? | tin đầu tiên nên là gì?
- so who's your fav character? | vậy bạn thích nhân vật nào nhất?
- Hey! Did you finish the book? I need to talk about that ending. | Chào! Bạn đọc xong chưa? Mình cần nói về cái kết.
- Hi, I enjoyed what you said about the book. Would you like to get coffee? | Chào, mình thích điều bạn nói về quyển sách. Bạn muốn đi cà phê không?
@ any: she sent it | nó gửi rồi / we are both holding our breath | cả hai đang nín thở
> they replied in one minute | người ta trả lời sau một phút / "I was hoping you'd text" | "mình cứ mong bạn nhắn"
- AAAAA | AAAAA
- That's so sweet! Tell her to say yes to coffee. | Ngọt quá! Bảo cô ấy nhận lời đi cà phê đi.
- What a lovely reply. I hope it goes well for her. | Câu trả lời dễ thương ghê. Chúc cô ấy suôn sẻ.
@ any: I'm smiling at my phone | mình đang cười với cái điện thoại / I'll tell her you said that | mình sẽ kể nó nghe lời bạn

# tropes love 2
> okay, a serious question about stories | ok, câu hỏi nghiêm túc về truyện / only one bed, or fake dating? | chỉ có một giường, hay giả vờ hẹn hò?
- fake dating, always | giả vờ hẹn hò, luôn luôn #fake
- Only one bed. It's funny every time. | Chỉ có một giường. Lần nào cũng buồn cười. #bed
- I'd say fake dating, because the feelings sneak up on them. | Mình chọn giả vờ hẹn hò, vì tình cảm đến lúc nào không hay. #fake
@ fake: and everyone knows except the two of them | và ai cũng biết trừ hai người đó
@ bed: "I'll sleep on the floor" | "để mình ngủ dưới sàn" / nobody ever sleeps on the floor | chẳng ai ngủ dưới sàn cả
@ any: haha, a good choice | haha, chọn hay đó
> which one are you tired of? | còn kiểu nào bạn ngán rồi?
- cold CEO, please stop | tổng tài lạnh lùng, làm ơn thôi đi
- When everything is just a misunderstanding. | Khi mọi chuyện chỉ là hiểu lầm.
- I'm not a fan of love triangles that go on forever. | Mình không thích tình tay ba kéo dài mãi.
@ any: yes, thank you | đúng, cảm ơn bạn / one honest talk and the book is over | nói thật một lần là hết truyện
> pitch me a story in one line | kể mình một ý tưởng truyện trong một câu đi / two women, any setting | hai cô gái, bối cảnh nào cũng được
- a baker and the food critic who hated her cake | cô thợ bánh và nhà phê bình chê bánh của cô
- Two rival lawyers have to share one office. | Hai luật sư đối thủ phải dùng chung một văn phòng.
- A gem expert falls for the woman who brings her a fake ring. | Một chuyên gia đá quý phải lòng cô gái mang đến chiếc nhẫn giả.
@ any: I would read that tonight | tối nay mình đọc liền / please write it | bạn viết đi

# confess love 3
> do you think people should confess their feelings? | bạn nghĩ người ta có nên tỏ tình không? / or wait and see? | hay là chờ xem sao?
- just say it, life's short | nói đại đi, đời ngắn lắm #say
- I'd wait for a few signs first. | Mình sẽ chờ vài dấu hiệu trước. #wait
- It depends on whether you're ready for either answer. | Tuỳ bạn có sẵn sàng cho cả hai câu trả lời không. #deep
@ say: brave heart | gan dạ ghê
@ wait: signs like "did you get home safe?" | dấu hiệu kiểu "về nhà an toàn chưa?"
@ deep: oh, that's a good way to put it | ồ, nói vậy hay đó
@ any: mm, I go back and forth | ừm, mình cũng lưỡng lự
> how would you turn someone down kindly? | bạn sẽ từ chối ai đó tử tế thế nào?
- you're great, but I see you as a friend | bạn tuyệt lắm, nhưng mình xem bạn là bạn thôi
- I'm really flattered, but I don't feel the same way. | Mình rất trân trọng, nhưng mình không có cảm giác đó.
- Thank you for telling me. I value our friendship, and I want to be honest with you. | Cảm ơn bạn đã nói ra. Mình quý tình bạn này và muốn thật lòng với bạn.
@ any: honest and gentle | thật lòng mà nhẹ nhàng / no false hope | không gieo hy vọng
> and if you're the one who gets a "no"? | còn nếu bạn là người bị từ chối? / what do you say back? | bạn đáp lại gì?
- it's ok, I had to try haha | không sao, mình phải thử chứ haha
- I understand. Thanks for being honest. | Mình hiểu. Cảm ơn bạn đã nói thật.
- Thank you for telling me. I might need a little space, but we're okay. | Cảm ơn bạn đã nói. Có thể mình cần chút thời gian, nhưng mình vẫn ổn nhé.
@ any: that takes strength | vậy là mạnh mẽ lắm / and then ice cream | rồi sau đó là kem

# long-distance love 2
> a friend of mine is in a long-distance relationship | bạn mình đang yêu xa / six hours apart | lệch nhau sáu tiếng / could you do it? | bạn làm được không?
- nah, I need hugs | không, mình cần được ôm #no
- Maybe, if we had a plan to live in the same city. | Có lẽ, nếu có kế hoạch về cùng thành phố. #plan
- I think so, but it takes a lot of trust. | Chắc được, nhưng cần nhiều tin tưởng. #trust
@ no: hugs are important | ôm là quan trọng
@ plan: yes, an end date helps | đúng, có ngày kết thúc thì đỡ
@ trust: trust and good wifi | tin tưởng và wifi mạnh
@ any: it isn't easy, that's for sure | chắc chắn là không dễ
> they watch a movie together every Sunday | Chủ nhật nào họ cũng xem phim cùng nhau / "3, 2, 1, play" | "3, 2, 1, bấm" / isn't that sweet? | dễ thương không?
- ok I'm melting | ok mình tan chảy
- That's adorable. Small habits like that matter. | Cưng quá. Những thói quen nhỏ vậy rất đáng.
- It really is. It's a nice way to feel close. | Thật vậy. Một cách hay để thấy gần nhau.
@ any: someone always presses play too early | lúc nào cũng có người bấm sớm / then they argue about it | rồi họ cãi nhau vụ đó
> what would you text someone you miss? | bạn sẽ nhắn gì cho người bạn nhớ?
- wish you were here rn | ước gì cậu ở đây lúc này
- I saw something today that made me think of you. | Hôm nay mình thấy một thứ làm mình nhớ tới cậu.
- I miss you. I'm counting the days until I see you. | Mình nhớ cậu. Mình đang đếm từng ngày tới lúc gặp.
@ any: simple and warm | đơn giản mà ấm áp / that's the kind you save and read again | kiểu tin người ta lưu lại đọc hoài

# love-language love 2
> how do people know you care about them? | làm sao người khác biết bạn quan tâm họ?
- I send memes. that's love | mình gửi ảnh vui. đó là yêu thương #meme
- I usually bring them food. | Mình thường mang đồ ăn cho họ. #food
- I remember the little things they tell me. | Mình nhớ những điều nhỏ họ kể. #detail
@ meme: "this is so you" | "cái này y chang cậu" / yes, that's love | đúng, đó là yêu thương
@ food: the highest form of love | dạng yêu thương cao nhất
@ detail: people notice that, you know | người ta để ý đó, bạn biết không
@ any: that's a lovely way to care | quan tâm kiểu đó dễ thương ghê
< I ask "did you eat?" a lot | mình hay hỏi "ăn chưa?"
> and what makes you feel cared for? | còn điều gì làm bạn thấy được quan tâm?
- when they remember my order | khi họ nhớ món mình hay gọi
- When someone really listens to me. | Khi có người thật sự lắng nghe mình.
- When people check in on me, even with a short message. | Khi có người hỏi thăm, dù chỉ một tin ngắn.
@ any: that's a small thing, but it's everything | chuyện nhỏ mà là tất cả
> now say something kind to a tired friend | giờ nói gì đó tử tế với một người bạn đang mệt đi
- go lie down, I'll handle dinner | đi nằm đi, bữa tối để mình lo
- You've done enough today. Get some rest. | Hôm nay bạn làm đủ rồi. Nghỉ đi.
- You don't have to be strong all the time. I'm here if you need me. | Bạn không cần lúc nào cũng mạnh mẽ. Mình ở đây nếu bạn cần.
@ any: I hope someone says that to you too | mong là cũng có người nói vậy với bạn / so I'm saying it now | nên mình nói luôn bây giờ

# sad-ending love 2
> I finished the book | mình đọc xong quyển đó rồi / the ending broke me | cái kết làm mình tan nát / happy endings only from now on | từ giờ chỉ đọc kết có hậu thôi
- noo what happened | khônggg chuyện gì vậy #ask
- I'm sorry. Do you need a comfort story now? | Thương ghê. Giờ bạn cần một truyện chữa lành không? #kind
- Sad endings can be beautiful, though. | Nhưng kết buồn cũng có thể đẹp mà. #deep
@ ask: they were both right, and it still didn't work | cả hai đều đúng, mà vẫn không thành
@ kind: yes please, something with cats and bread | có, cái gì có mèo và bánh mì
@ deep: I know, that's what hurts | mình biết, vậy mới đau
@ any: I need a minute | cho mình một phút
> do you read the last page first? | bạn có đọc trang cuối trước không?
- yes, don't judge me | có, đừng phán xét mình #yes
- Never! That ruins everything. | Không bao giờ! Hỏng hết. #no
- Only if I'm worried about a character. | Chỉ khi mình lo cho nhân vật. #some
@ yes: no judgment, it's self-defense | không phán xét, đó là tự vệ
@ no: so strong | bản lĩnh ghê
@ some: that's love | vậy là thương đó
@ any: haha, everyone has a method | haha, ai cũng có cách riêng
> if you could rewrite one ending, what would you change? | nếu viết lại được một cái kết, bạn sẽ đổi gì?
- nobody dies. the end | không ai chết. hết truyện
- I'd let them meet again years later. | Mình sẽ cho họ gặp lại sau nhiều năm.
- I would give them one more honest conversation. | Mình sẽ cho họ thêm một lần nói chuyện thật lòng.
@ any: yes, that's all I wanted | đúng, mình chỉ cần vậy thôi / you should write fan fiction | bạn nên viết truyện fan đi

# side-couple love 1
> do you ever like the side couple more than the main one? | có khi nào bạn thích cặp phụ hơn cặp chính không?
- ALWAYS | LUÔN LUÔN #yes
- Yes, they usually have less drama. | Có, họ thường ít drama hơn. #yes
- Sometimes. They often feel more real. | Đôi khi. Họ thường thật hơn. #real
@ yes: they get ten pages and steal the book | có mười trang mà chiếm hết quyển sách
@ real: yes, they just talk like normal people | đúng, họ nói chuyện như người bình thường
@ any: I always want more chapters for them | mình luôn muốn thêm chương cho họ
> which type is your favorite? | bạn thích kiểu cặp nào nhất? / I like the grumpy one and the sunny one | mình thích một người cáu kỉnh, một người như nắng
- same!! grumpy x sunshine | y chang!! cáu kỉnh và mặt trời #same
- Best friends who are the last to know. | Bạn thân mà nhận ra sau cùng. #friends
- I like two smart women who challenge each other. | Mình thích hai cô gái thông minh thách thức nhau. #smart
@ same: "I don't like people" | "tôi không thích con người" / "but you like me" | "nhưng chị thích em"
@ friends: "we're just friends" | "tụi mình chỉ là bạn" / sure you are | ừ, chắc vậy
@ smart: and neither wants to lose | và chẳng ai chịu thua
@ any: ooh, good taste | ồ, có gu
> are you more the grumpy one or the sunny one? | bạn giống người cáu kỉnh hay người như nắng hơn?
- grumpy till coffee | cáu kỉnh tới khi có cà phê #grumpy
- Sunny, but quiet. | Như nắng, nhưng ít nói. #sunny
- I'm calm at work and silly with my friends. | Đi làm thì điềm tĩnh, với bạn bè thì nhí nhố. #both
@ grumpy: haha, I understand completely | haha, mình hiểu hoàn toàn
@ sunny: quiet sunshine, that's cute | nắng dịu, dễ thương
@ both: the best kind of person | kiểu người tuyệt nhất
@ any: that sounds like a main character | nghe như nhân vật chính

# heartbreak love 3
> a friend called me crying last night | tối qua một người bạn gọi mình mà khóc / they broke up after four years | chia tay sau bốn năm / I didn't know what to say | mình không biết nói gì
- just being there helps tbh | có mặt thôi là giúp rồi, thật đó #kind
- That's so hard. How is she doing now? | Khó khăn quá. Giờ bạn ấy sao rồi? #ask
- I'm sorry to hear that. Sometimes listening is enough. | Nghe buồn quá. Đôi khi lắng nghe là đủ. #kind
@ kind: that's what I did | mình cũng làm vậy / we just sat on the phone | tụi mình chỉ im lặng trên điện thoại
@ ask: sleeping, finally | ngủ rồi, cuối cùng cũng ngủ
@ any: it was a long night | một đêm dài
> what should you never say to someone like that? | với người như vậy thì không nên nói câu gì? 
- "told you so" | "đã bảo mà"
- "You'll find someone better." It's too soon. | "Rồi sẽ có người tốt hơn." Còn sớm quá.
- I'd avoid asking for all the details. | Mình sẽ tránh hỏi chi tiết mọi chuyện.
@ any: yes, I've heard that one | đúng, mình từng nghe câu đó / it never helps | chẳng giúp được gì
> help me text her this morning | giúp mình nhắn bạn ấy sáng nay nha / she's probably awake now | chắc giờ dậy rồi
- morning. I'm bringing breakfast | chào buổi sáng. mình mang đồ ăn sáng qua
- Good morning. No need to reply, just thinking of you. | Chào buổi sáng. Không cần trả lời đâu, mình chỉ nghĩ tới cậu.
- I'm here whenever you feel like talking, or not talking. | Mình ở đây khi cậu muốn nói chuyện, hoặc không muốn nói gì.
@ any: that's exactly right | đúng là vậy / thank you, I'm sending it | cảm ơn, mình gửi đây

# anniversary love 2
> my aunt and uncle have been married 30 years today | hôm nay dì dượng mình cưới nhau 30 năm / he still makes her tea every morning | sáng nào dượng cũng pha trà cho dì
- goals | mơ ước luôn #good
- That's beautiful. What's their secret? | Đẹp quá. Bí quyết của họ là gì? #ask
- It's the small things that last. | Những điều nhỏ mới bền. #deep
@ good: right? just tea, every day | đúng không? chỉ trà thôi, mỗi ngày
@ ask: she says "separate blankets" | dì nói "chăn riêng"
@ deep: I think so too | mình cũng nghĩ vậy
@ any: I got a little emotional | mình hơi xúc động
> what do you think matters most in a long relationship? | theo bạn điều gì quan trọng nhất khi ở bên nhau lâu dài?
- laughing at the same dumb stuff | cười vì cùng mấy chuyện ngốc nghếch
- Being able to say sorry. | Biết nói lời xin lỗi.
- Respect, even when you disagree. | Tôn trọng nhau, kể cả khi bất đồng.
@ any: I'm writing that down | mình ghi lại câu này / you'd give a good wedding speech | bạn mà phát biểu đám cưới thì hay lắm
> speaking of speeches | nhắc tới phát biểu / I have to say something at dinner | tối nay mình phải nói vài lời / one line, please | cho mình một câu đi
- 30 years and still cute, cheers! | 30 năm mà vẫn dễ thương, cạn ly!
- Here's to 30 years of love, laughter, and good tea. | Chúc mừng 30 năm yêu thương, tiếng cười và trà ngon.
- Thank you for showing us what patience and love look like. | Cảm ơn dì dượng đã cho tụi con thấy kiên nhẫn và yêu thương là thế nào.
@ any: they're going to cry | dì dượng khóc mất / okay, I might cry too | ok, chắc mình cũng khóc

# read-english love 1
> have you ever tried reading a novel in English? | bạn đã thử đọc truyện bằng tiếng Anh chưa?
- tried. quit on page 3 | thử rồi. bỏ ở trang 3 #hard
- Yes, but only short ones. | Rồi, nhưng chỉ truyện ngắn. #yes
- Not yet, but I'd like to start. | Chưa, nhưng mình muốn bắt đầu. #start
@ hard: page 3 is further than you think | tới trang 3 là xa hơn bạn nghĩ rồi
@ yes: short ones count | truyện ngắn cũng tính
@ start: oh, let's find you an easy one | ồ, mình tìm cho bạn một quyển dễ nha
@ any: it gets easier, I promise | sẽ dễ dần, mình hứa
> here's my trick | mẹo của mình nè / read something you already know in Vietnamese | đọc cái bạn đã biết bằng tiếng Việt / then you're never lost | vậy là không bị lạc
- ooh that's smart | ồ thông minh đó
- I never thought of that. I'll try it. | Mình chưa nghĩ tới. Để mình thử.
- That makes sense. Should I look up every new word? | Hợp lý đó. Mình có nên tra hết từ mới không? #ask
@ ask: no, please don't | không, đừng nha / only the ones you see three times | chỉ từ nào gặp ba lần thôi
@ any: tell me which one you pick | chọn quyển nào nhớ kể mình nha
> how do you say "I can't stop reading" in a fun way? | nói "không ngừng đọc được" sao cho vui?
- I'm hooked | mình mê rồi #hooked
- I couldn't put it down. | Mình không đặt sách xuống được. #down
- It kept me up all night. | Nó làm mình thức cả đêm. #night
@ hooked: yes, short and natural | đúng, ngắn mà tự nhiên
@ down: a classic, and very natural | câu quen thuộc, rất tự nhiên
@ night: haha, that's my life | haha, đời mình đó
@ any: nice, I'd also say "I'm hooked" | hay đó, mình cũng hay nói "I'm hooked"

# ring gem 2
> I walked past a jewelry store today | hôm nay mình đi ngang tiệm trang sức / big mistake | sai lầm lớn / are you into gems? | bạn có thích đá quý không?
- obsessed. sapphires especially | mê mệt. nhất là sapphire #yes
- Yes, I love anything that sparkles. | Có, cái gì lấp lánh mình cũng thích. #yes
- I am. I've been learning about diamonds recently. | Có. Gần đây mình đang tìm hiểu kim cương. #yes
@ yes: oh good, finally | hay quá, cuối cùng / someone who understands me | có người hiểu mình
@ no: that's okay, I'll be excited for both of us | không sao, mình háo hức giùm cả hai
@ any: haha, okay | haha, ok
< emeralds. I can't afford emeralds | ngọc lục bảo. mà mình không đủ tiền
> there was this ring | có chiếc nhẫn kia / one carat, so clear | một carat, trong veo / what would you ask the seller first? | bạn sẽ hỏi người bán gì đầu tiên?
- how much lol | nhiêu tiền haha #laugh
- Does it come with a certificate? | Nó có kèm giấy kiểm định không? #smart
- Could you tell me about the cut and clarity, please? | Bạn cho mình biết về giác cắt và độ tinh khiết được không? #smart
@ laugh: haha, straight to the pain | haha, vào thẳng chỗ đau
@ smart: oh, you know what you're doing | ồ, bạn rành ghê / I only asked to try it on | mình chỉ xin đeo thử thôi
@ any: good question | câu hỏi hay
> I went back, and the price is way too high | mình quay lại, mà giá cao quá / how do I ask for a discount politely? | xin giảm giá sao cho lịch sự?
- what's your best price? | giá tốt nhất là bao nhiêu?
- It's a little over my budget. Is there any room on the price? | Hơi quá ngân sách của mình. Giá có bớt được không?
- I'm very interested. Would you consider a small discount? | Mình rất quan tâm. Bên bạn có thể giảm chút không?
@ any: I'm borrowing that line | mình mượn câu đó nha / if it works, lunch is on me | được thì mình mời bữa trưa

# gem-color gem 1
> if you could wear only one color of gem forever | nếu cả đời chỉ đeo một màu đá / which one? | bạn chọn màu nào?
- green. final answer | xanh lá. chốt #green
- Blue. It goes with everything. | Xanh dương. Hợp với mọi thứ. #blue
- I'd choose red. It feels warm and strong. | Mình chọn đỏ. Thấy ấm và mạnh mẽ. #red
@ green: emerald, my weakness | ngọc lục bảo, điểm yếu của mình
@ blue: sapphire, very elegant | sapphire, rất thanh lịch
@ red: ruby energy, I like it | năng lượng ruby, thích đó
@ any: oh, that would look good on you | ồ, chắc hợp với bạn lắm
< green, even if it's just glass | xanh lá, dù chỉ là thuỷ tinh
> do you know sapphires aren't always blue? | bạn biết sapphire không phải lúc nào cũng xanh không? / they can be pink, yellow, even green | có cả hồng, vàng, thậm chí xanh lá
- wait WHAT | khoan GÌ CƠ #wow
- Really? I had no idea. | Thật hả? Mình không biết luôn. #wow
- Yes, I've seen a pink one. It was gorgeous. | Có, mình từng thấy viên màu hồng. Đẹp lắm. #know
@ wow: I know, I felt lied to | đúng không, mình thấy như bị lừa
@ know: oh, I'm jealous | ồ, ghen tị ghê
@ any: gems are full of surprises | đá quý lắm bất ngờ
> describe your dream piece of jewelry | tả món trang sức trong mơ của bạn đi / one line | một câu thôi
- tiny, sparkly, goes with sweatpants | nhỏ, lấp lánh, hợp cả quần nỉ
- A simple gold ring with one small stone. | Một chiếc nhẫn vàng đơn giản với một viên đá nhỏ.
- A vintage necklace with a deep blue stone. | Một sợi dây chuyền cổ điển với viên đá xanh thẫm.
@ any: I can see it | mình hình dung ra rồi / I want one too | mình cũng muốn

# birthstone gem 1
> do you know your birthstone? | bạn biết đá tháng sinh của mình không?
- nope, tell me | không, nói đi #no
- Yes, but I've never worn it. | Có, nhưng mình chưa đeo bao giờ. #yes
- I think so. Is emerald for May? | Hình như có. Ngọc lục bảo là tháng Năm phải không? #ask
@ no: January is garnet, May is emerald | tháng Một là garnet, tháng Năm là ngọc lục bảo / July is ruby, September is sapphire | tháng Bảy là ruby, tháng Chín là sapphire
@ yes: oh, maybe one day | ồ, chắc rồi sẽ có dịp
@ ask: yes, exactly | đúng rồi / May people are so lucky | người sinh tháng Năm sướng ghê
@ any: every month has at least one | tháng nào cũng có ít nhất một loại
> do you believe stones bring luck? | bạn có tin đá mang lại may mắn không?
- a little, just in case | chút chút, phòng hờ #yes
- Not really, but I like the stories. | Không hẳn, nhưng mình thích mấy câu chuyện. #story
- I believe they can remind us of something good. | Mình tin chúng nhắc ta nhớ điều tốt đẹp. #deep
@ yes: just in case, exactly | phòng hờ, chính xác
@ story: the stories are half the fun | mấy câu chuyện là một nửa cái vui
@ deep: that's a beautiful way to see it | nhìn vậy đẹp ghê
@ any: mm, fair | ừm, cũng phải
> a friend gives you a tiny stone for luck before a big meeting | bạn tặng bạn một viên đá nhỏ lấy may trước cuộc họp lớn / what do you say? | bạn nói gì?
- aww I'm keeping this in my pocket | aww mình sẽ để trong túi #thanks
- That's so thoughtful. Thank you! | Chu đáo quá. Cảm ơn nha! #thanks
- I'm touched. I'll carry it with me today. | Mình cảm động quá. Hôm nay mình sẽ mang theo. #thanks
@ thanks: and the meeting goes perfectly | và cuộc họp suôn sẻ / obviously because of the stone | rõ ràng là nhờ viên đá
@ any: haha, okay | haha, ok

# lab-diamond gem 3
> my friend is choosing an engagement ring | bạn mình đang chọn nhẫn cầu hôn / natural or lab-grown diamond? | kim cương tự nhiên hay nuôi trong phòng lab? / they've been arguing for a week | hai người cãi nhau cả tuần rồi
- lab. bigger rock, same sparkle | nhân tạo. viên to hơn, lấp lánh y vậy #lab
- I'd go for lab-grown. It's a real diamond too. | Mình chọn loại nuôi. Nó cũng là kim cương thật. #lab
- Some people care about the history of a natural stone. | Có người quan tâm tới câu chuyện của viên tự nhiên. #natural
@ lab: that's what she said | cô ấy cũng nói vậy
@ natural: that's his side | anh kia theo phe này / "a billion years old!" | "một tỷ năm tuổi đó!"
@ any: I'm staying out of it | mình không xen vào đâu
> what would matter most to you? | với bạn điều gì quan trọng nhất? 
- that it doesn't eat my savings | là nó không ngốn hết tiền tiết kiệm
- The design. I'd be looking at it every day. | Thiết kế. Ngày nào mình cũng nhìn nó mà.
- A clear certificate and an honest seller. | Giấy kiểm định rõ ràng và người bán trung thực.
@ any: very practical, I like it | thực tế ghê, mình thích / I'll pass that along | để mình nhắn lại
> they want us to end the fight | họ muốn tụi mình phân xử / be diplomatic, please | nói khéo nha
- both are pretty, go eat dinner | cái nào cũng đẹp, đi ăn tối đi
- Choose the one you'll both smile at. | Chọn chiếc làm cả hai cùng cười.
- Perhaps you could set a budget first, and then compare the two side by side. | Hai bạn thử chốt ngân sách trước, rồi đặt hai loại cạnh nhau so xem.
@ any: peace at last | cuối cùng cũng yên / you should be a manager | bạn nên làm quản lý đi

# try-on gem 1
> let's play store | mình chơi trò cửa hàng nha / I'm the seller, you're just looking | mình là người bán, bạn chỉ xem thôi / "hi, can I help you?" | "chào bạn, mình giúp gì được không?"
- just looking, thanks! | mình xem thôi, cảm ơn! #look
- Hi! Can I see that ring, please? | Chào bạn! Cho mình xem chiếc nhẫn kia được không? #ring
- Good afternoon. I'm looking for a gift for my mother. | Chào bạn. Mình đang tìm quà tặng mẹ. #gift
@ look: "of course, take your time" | "dạ, bạn cứ xem thoải mái"
@ ring: "this one? lovely choice" | "chiếc này ạ? bạn chọn đẹp lắm"
@ gift: "how lovely, does she like gold or silver?" | "dễ thương quá, mẹ bạn thích vàng hay bạc?"
@ any: "sure, right this way" | "dạ, mời bạn đi lối này"
> "would you like to try it on?" | "bạn có muốn đeo thử không?"
- ooh yes please | ồ có ạ
- Yes, please. Do you have a smaller size? | Có ạ. Bên bạn có cỡ nhỏ hơn không?
- I'd love to. Could you also show me something simpler? | Mình rất muốn. Bạn cho mình xem thêm mẫu đơn giản hơn được không?
@ any: "of course, here you go" | "dạ có, đây ạ" / it fits, and it sparkles | vừa in, mà còn lấp lánh
> now leave without buying | giờ rời đi mà không mua nha / this is the hard part | phần này mới khó
- lemme think about it, thanks! | để mình nghĩ đã, cảm ơn!
- It's beautiful, but I need some time to think. | Đẹp lắm, nhưng mình cần thời gian suy nghĩ.
- Thank you for your help. I'll come back if I decide to get it. | Cảm ơn bạn đã giúp. Nếu quyết định mua mình sẽ quay lại.
@ any: smooth | mượt ghê / no guilt, no running away | không áy náy, không bỏ chạy

# heirloom gem 2
> my grandmother left me a little silver ring | bà để lại cho mình một chiếc nhẫn bạc nhỏ / it isn't worth much, but I never take it off | không đáng nhiều tiền, nhưng mình không bao giờ tháo
- aww that's priceless | aww vô giá luôn #sweet
- That's lovely. Does it have a story? | Dễ thương quá. Nó có câu chuyện gì không? #ask
- Things like that are worth more than money. | Những món như vậy đáng hơn tiền. #sweet
@ sweet: it really is | đúng vậy
@ ask: she bought it with her first salary | bà mua bằng tháng lương đầu tiên
@ any: I think of her when I look at it | nhìn nó là mình nhớ bà
> does your family have something like that? | nhà bạn có món nào như vậy không?
- a super old clock that never works | cái đồng hồ siêu cũ không bao giờ chạy
- My mom kept her wedding jewelry for me. | Mẹ mình giữ lại trang sức cưới cho mình.
- We don't have jewelry, but we have my grandfather's letters. | Nhà mình không có trang sức, nhưng có thư của ông.
@ any: I love things that carry stories | mình thích những món mang câu chuyện / please keep it safe | nhớ giữ cẩn thận nha
> what would you like to pass on one day? | sau này bạn muốn để lại món gì?
- my game account lol | tài khoản game haha #laugh
- A piece of jewelry I bought for myself. | Một món trang sức mình tự mua cho mình.
- Maybe a notebook with advice and family recipes. | Có lẽ là quyển sổ ghi lời khuyên và công thức gia đình.
@ laugh: haha, very modern | haha, hiện đại ghê
@ any: oh, that's beautiful | ôi, đẹp quá / they'd be so lucky | người nhận may mắn lắm

# jewelry-care gem 2
> my ring looks so dull lately | dạo này nhẫn mình xỉn quá / what do I do? | làm sao giờ?
- clean it?? lol | rửa đi?? haha #laugh
- Try warm water and a little mild soap. | Thử nước ấm và chút xà phòng dịu. #clean
- You could take it to a jeweler for a proper cleaning. | Bạn có thể mang ra thợ kim hoàn làm sạch đàng hoàng. #shop
@ laugh: haha, okay, that's fair | haha, ok, cũng đúng
@ clean: and a soft toothbrush, right? | với bàn chải mềm, đúng không?
@ shop: that's the safest way | cách đó an toàn nhất
@ any: I'll give it a try | để mình thử
> careful, though | mà cẩn thận nha / pearls and opals don't like a bath | ngọc trai với opal không thích tắm đâu / did you know? | bạn biết không?
- omg I almost did that | trời suýt nữa mình làm rồi #oops
- No, I didn't. Good to know. | Không, mình không biết. May ghê. #new
- I'd heard pearls are quite delicate. | Mình có nghe ngọc trai khá mỏng manh. #know
@ oops: we saved a pearl today | hôm nay tụi mình cứu một viên ngọc
@ new: just wipe them with a soft cloth | chỉ cần lau bằng khăn mềm
@ know: yes, perfume first, pearls last | đúng, xịt nước hoa trước, đeo ngọc sau cùng
@ any: soft cloth only | chỉ dùng khăn mềm thôi
> do you wear jewelry every day? | bạn có đeo trang sức mỗi ngày không?
- same earrings since forever | một đôi bông tai từ thuở nào #same
- Just a watch and one ring. | Chỉ một chiếc đồng hồ và một chiếc nhẫn. #simple
- Only on special occasions. | Chỉ dịp đặc biệt thôi. #special
@ same: they're part of your face now | nó thành một phần khuôn mặt rồi
@ simple: simple is elegant | đơn giản là thanh lịch
@ special: any Tuesday can be special | thứ Ba nào cũng có thể đặc biệt mà
@ any: that suits you | hợp với bạn đó

# diamond-shape gem 2
> round, oval, or pear? | tròn, oval hay giọt nước? / diamonds, not fruit | kim cương nha, không phải trái cây
- pear, it's like a teardrop | giọt nước, như giọt nước mắt #pear
- Oval. It makes your fingers look longer. | Oval. Nó làm ngón tay trông dài hơn. #oval
- Round is a classic, and it sparkles the most. | Tròn là cổ điển, và lấp lánh nhất. #round
@ pear: romantic and a little dramatic | lãng mạn mà hơi kịch tính
@ oval: you've done your homework | bạn tìm hiểu kỹ ghê
@ round: you can never go wrong with round | chọn tròn thì không bao giờ sai
@ any: good eye | có mắt nhìn
< pear, because I'm dramatic | giọt nước, vì mình hơi kịch tính
> would you choose a bigger stone or a better cut? | bạn chọn viên to hơn hay cắt đẹp hơn?
- BIG | TO #big
- Better cut. Sparkle matters more. | Cắt đẹp hơn. Độ lấp lánh quan trọng hơn. #cut
- I'd find a balance between the two. | Mình sẽ tìm sự cân bằng giữa hai cái. #both
@ big: haha, I respect the honesty | haha, nể sự thật thà
@ cut: that's what the experts say too | dân chuyên cũng nói vậy
@ both: wise, as always | khôn ngoan như mọi khi
@ any: mm, hard choice | ừm, khó chọn thật
> explain "cut" to me like I'm five | giải thích "giác cắt" như mình năm tuổi đi
- it's how the diamond catches light | là cách viên kim cương bắt ánh sáng
- A good cut sends the light back to your eyes. | Cắt đẹp thì ánh sáng phản lại mắt bạn.
- It describes how well the stone is shaped, so it can reflect light. | Nó cho biết viên đá được mài tốt thế nào để phản chiếu ánh sáng.
@ any: even a five-year-old would get that | trẻ năm tuổi cũng hiểu / you'd be a good teacher | bạn mà đi dạy thì hay lắm

# fake-gem gem 3
> someone online is selling a "real ruby" | có người bán "ruby thật" trên mạng / for the price of lunch | giá bằng bữa trưa / should I? | mình có nên mua không?
- lol no | haha không #no
- That sounds too good to be true. | Nghe ngon quá thì chắc không thật. #no
- I'd ask for a certificate before paying anything. | Mình sẽ xin giấy kiểm định trước khi trả đồng nào. #check
@ no: I knew it | mình biết mà / my heart wanted it to be real | lòng mình thì mong là thật
@ check: they said "trust me" | họ nói "tin mình đi" / that's not a certificate | cái đó đâu phải giấy kiểm định
@ any: mm, I'm suspicious too | ừm, mình cũng nghi
> have you ever been tricked online? | bạn từng bị lừa khi mua online chưa?
- yep, the photo was a lie | rồi, hình nói dối #yes
- Once. The size was completely wrong. | Một lần. Cỡ sai hoàn toàn. #yes
- Not yet, because I always read the reviews first. | Chưa, vì mình luôn đọc đánh giá trước. #no
@ yes: oh no, did you get your money back? | ôi, bạn có lấy lại tiền được không?
@ no: reviews save lives | đọc đánh giá là cứu mạng
@ any: online shopping is a gamble | mua online hên xui ghê
> write to the seller for me | nhắn người bán giúp mình nha / polite, but no | lịch sự, nhưng là từ chối
- thanks, I'll pass | cảm ơn, mình không mua nha
- Thanks for your time, but I've decided not to buy it. | Cảm ơn bạn, nhưng mình quyết định không mua.
- I appreciate your offer, but I only buy stones with a lab report. | Cảm ơn lời đề nghị, nhưng mình chỉ mua đá có giấy kiểm định.
@ any: clean and firm | gọn và dứt khoát / you just saved my lunch money | bạn vừa cứu tiền ăn trưa của mình

# gold-silver gem 1
> gold or silver? | vàng hay bạc?
- gold, I'm fancy | vàng, mình sang mà #gold
- Silver. It suits my skin better. | Bạc. Hợp màu da mình hơn. #silver
- I mix both. It's fun. | Mình đeo lẫn cả hai. Vui mà. #mix
@ gold: warm and shiny, like you | ấm và sáng, như bạn vậy
@ silver: cool and calm, nice | mát mẻ và điềm tĩnh, hay đó
@ mix: rules are made to be broken | luật sinh ra để phá mà
@ any: good answer | trả lời hay
< silver, because of my grandmother's ring | bạc, vì chiếc nhẫn của bà mình
> do you ever buy yourself jewelry? | bạn có tự mua trang sức cho mình không?
- yep, payday is dangerous | có, ngày lương nguy hiểm lắm #yes
- Sometimes, when I finish something hard. | Đôi khi, khi mình làm xong việc khó. #reward
- Not yet, but I think I should. | Chưa, nhưng mình nghĩ nên thử. #start
@ yes: haha, I know that feeling | haha, mình biết cảm giác đó
@ reward: that's the best reason | lý do đó hay nhất
@ start: you should, start small | nên lắm, bắt đầu nhỏ thôi
@ any: a little treat is good for you | thưởng cho mình chút cũng tốt
> finish this sentence | hoàn thành câu này nha / "I bought it because..." | "mình mua nó vì..."
- because it was on sale, duh | vì nó giảm giá, chứ sao #laugh
- Because I deserve something nice. | Vì mình xứng đáng có thứ đẹp.
- Because it reminds me how far I've come. | Vì nó nhắc mình đã đi được bao xa.
@ laugh: the most honest reason | lý do thật nhất
@ any: yes, you do | đúng, bạn xứng đáng / say that again tomorrow | mai nói lại lần nữa nha

# gem-gift gem 2
> imagine someone gives you jewelry | tưởng tượng có người tặng bạn trang sức / and it's really not your style | mà nó hoàn toàn không phải gu của bạn / what's your face doing? | mặt bạn đang thế nào?
- smiling through the pain | cười trong đau khổ #laugh
- I'd smile and say thank you. | Mình sẽ cười và cảm ơn. #kind
- I'd focus on the thought behind it. | Mình sẽ nghĩ tới tấm lòng của người tặng. #kind
@ laugh: haha, I can picture it | haha, mình hình dung được luôn
@ kind: you're a good person | bạn tốt ghê
@ any: mm, it's a tricky moment | ừm, khoảnh khắc khó xử
> say something nice but honest | nói gì đó dễ nghe mà thật lòng nha
- wow, you really thought about this | wow, cậu suy nghĩ kỹ thật đó
- It's so kind of you to think of me. | Bạn nghĩ tới mình vậy thật tử tế.
- What a thoughtful gift. Where did you find it? | Món quà chu đáo quá. Bạn tìm ở đâu vậy?
@ any: that's perfect | tuyệt đó / kind, and not a lie | tử tế mà không nói dối
> now they ask "will you wear it tomorrow?" | giờ họ hỏi "mai cậu đeo nha?" / quick | nhanh nào
- uhh saving it for something special! | ờ để dành dịp đặc biệt! #laugh
- I'll wear it when I find the right outfit. | Khi nào có bộ đồ hợp mình sẽ đeo.
- I'd love to save it for a special day. | Mình muốn để dành cho một ngày đặc biệt.
@ laugh: haha, nice save | haha, thoát hiểm hay đó
@ any: smooth | mượt ghê / nobody's feelings were hurt | không ai bị tổn thương

# market-stall gem 2
> I love little jewelry stalls when I travel | mình mê mấy quầy trang sức nhỏ khi đi du lịch / do you haggle? | bạn có trả giá không?
- YES it's a sport | CÓ, đó là môn thể thao #yes
- A little, but I feel shy about it. | Một chút, nhưng mình ngại. #shy
- Only if it seems normal in that place. | Chỉ khi ở đó người ta hay trả giá. #polite
@ yes: I need you with me next time | lần sau mình cần bạn đi cùng
@ shy: me too, I just smile and pay | mình cũng vậy, cười rồi trả tiền
@ polite: very respectful | tôn trọng ghê
@ any: mm, it depends on the day | ừm, tuỳ hôm
> I'm the seller | mình là người bán nha / "this bracelet, very special, 40 dollars" | "vòng tay này, đặc biệt lắm, 40 đô"
- 40?? how about 20 | 40?? 20 nha
- It's lovely, but could you do 25? | Đẹp lắm, nhưng 25 được không?
- It's a little expensive for me. Is that your best price? | Hơi mắc với mình. Đó là giá tốt nhất chưa ạ?
@ any: "for you, 30, last price" | "bớt cho bạn, 30, giá chót"
> do you take it? | bạn lấy không?
- deal! | chốt! #deal
- Okay, if you add those earrings. | Ok, nếu tặng kèm đôi bông tai kia. #more
- Thank you, but I'll have a look around first. | Cảm ơn, nhưng để mình đi xem một vòng đã. #leave
@ deal: "happy buyer, happy seller" | "người mua vui, người bán vui"
@ more: "you are good at this" | "bạn giỏi vụ này ghê" / okay, that was impressive | ok, đỉnh thật
@ leave: "okay okay, 25!" | "thôi được, 25!" / walking away always works | bỏ đi là chiêu luôn hiệu quả
@ any: haha, that was fun | haha, vui ghê
`);
