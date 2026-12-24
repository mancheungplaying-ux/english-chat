// Achiles, đồng nghiệp: gọn, tỉnh bơ, hài khô. Viết hoa, chấm câu đủ.
import { parse } from './parse.js';
export default parse(`
# late-work work 1
> Hey. | Chào. / Have you been working late this week? | Tuần này bạn có làm trễ không?
- ugh yeah, I'm swamped | haizz có, ngập đầu luôn #busy
- A little, but it was worse last week. | Một chút, nhưng tuần trước còn tệ hơn. #yes
- Not really. I've been leaving on time. | Không hẳn. Mình vẫn về đúng giờ. #no
@ busy: Same. | Y vậy. / The chair knows my shape now. | Cái ghế thuộc dáng tôi rồi.
@ yes: Progress. | Có tiến bộ.
@ no: On time? | Đúng giờ? / That's legal? | Vậy có hợp pháp không?
@ any: I see. | Hiểu rồi.
< I said I would stop. I did not stop. | Tôi nói sẽ thôi. Tôi không thôi.
> Situation. | Tình huống nhé. / A coworker texts you at 9 pm. | Đồng nghiệp nhắn lúc 9 giờ tối. / "Can you fix my slides right now?" | "Sửa slide giúp mình ngay được không?"
- lol no, it can wait till tomorrow | haha không, để mai đi #no
- I can't tonight, but I'll look at it first thing tomorrow. | Tối nay mình không làm được, sáng mai mình xem ngay. #no
- I'm afraid I'm not available tonight. Would tomorrow morning work? | Tối nay e là mình không tiện. Sáng mai được không? #no
@ no: Boundaries. | Có giới hạn. / Beautiful. | Đẹp lắm.
@ yes: You're too kind. | Bạn tử tế quá. / They will text again tomorrow. | Mai họ sẽ nhắn nữa.
@ any: Interesting. | Thú vị. / I would pretend to be asleep. | Tôi thì giả vờ ngủ.
> Do you have to say no a lot at work? | Đi làm bạn có hay phải từ chối không?
- yeah and I'm so bad at it | có, mà mình dở vụ đó lắm #yes
- Sometimes. I try to offer another time. | Đôi khi. Mình cố đề xuất lúc khác. #smart
- Not often, but it's part of managing people. | Không thường, nhưng quản lý thì phải vậy. #manage
@ yes: It gets easier. | Rồi sẽ dễ hơn. / Slightly. | Hơi hơi.
@ smart: That's the trick. | Đó là mẹo đấy. / A "no" with a calendar. | Một chữ "không" kèm lịch hẹn.
@ manage: Spoken like a boss. | Nói đúng kiểu sếp.
@ any: Makes sense. | Hợp lý.
< I say "let me check" and then I panic. | Tôi nói "để xem đã" rồi hoảng.

# meeting work 1
~ late-work: And of course there are meetings. | Và tất nhiên còn có họp.
> Any meetings today? | Hôm nay có họp không?
- way too many lol | quá nhiều luôn haha #many
- Just one this afternoon. | Chỉ một cuộc chiều nay. #one
- No meetings today, luckily. | May quá, hôm nay không họp. #no
@ many: My condolences. | Xin chia buồn.
@ one: One is how it starts. | Một là bắt đầu đấy.
@ no: A miracle. | Phép màu. / Don't tell anyone. | Đừng nói ai biết.
@ any: Okay. | Ok.
> My last one was an hour long. | Cuộc họp gần nhất của tôi dài một tiếng. / We decided to have another meeting. | Chúng tôi chốt là sẽ họp thêm một cuộc nữa.
- LOL classic | haha kinh điển #laugh
- That happens to us all the time. | Bên mình cũng bị vậy hoài. #yes
- That sounds frustrating. Did anyone take notes? | Nghe bực thật. Có ai ghi lại không? #ask
@ laugh: I wish I was joking. | Ước gì tôi nói đùa.
@ yes: So it's everywhere. | Vậy là ở đâu cũng thế.
@ ask: Notes? | Ghi chú? / I drew a boat. | Tôi vẽ một chiếc thuyền.
@ any: It was a long hour. | Một tiếng rất dài.
> Do you talk much in meetings? | Họp bạn có nói nhiều không? / Or are you camera off? | Hay thuộc hội tắt camera?
- camera off 100% | tắt camera 100% #off
- I usually speak when I have something useful. | Mình thường nói khi có gì hữu ích. #useful
- I often lead them, so I don't have a choice. | Mình hay chủ trì nên đâu có chọn được. #lead
@ off: My people. | Đồng bọn đây rồi.
@ useful: Rare. Keep doing that. | Hiếm đấy. Cứ vậy nhé.
@ lead: So you're the reason. | Vậy ra là tại bạn. / Kidding. Mostly. | Đùa thôi. Gần như vậy.
@ any: Understood. | Hiểu rồi.
< I nod a lot. Very professional. | Tôi gật đầu nhiều lắm. Rất chuyên nghiệp.

# deadline-nudge work 2
> I need someone's report by noon. | Tôi cần báo cáo của một người trước trưa. / It's 11:40. | Giờ là 11 giờ 40. / They're "almost done" since Monday. | Họ "gần xong" từ thứ Hai.
- almost done = not started | gần xong = chưa bắt đầu #laugh
- Have you asked what's blocking them? | Bạn hỏi họ đang vướng gì chưa? #ask
- Maybe they need help but don't want to say so. | Có thể họ cần giúp mà ngại nói. #kind
@ laugh: You've met them, I see. | Vậy là bạn gặp họ rồi.
@ ask: No. That's annoyingly reasonable. | Chưa. Hợp lý đến phát bực.
@ kind: You're nicer than me. | Bạn tử tế hơn tôi.
@ any: The clock is ticking. | Đồng hồ vẫn chạy.
> How would you remind them without sounding angry? | Bạn nhắc sao cho không nghe như đang giận?
- hey, any chance I get that before lunch? | ê, trước giờ trưa mình có nhận được không?
- Just checking in. Is the report still on track for noon? | Mình hỏi thăm chút. Báo cáo vẫn kịp trưa nay chứ?
- Could you send me what you have so far? I can work with a draft. | Bạn gửi mình phần đã có được không? Bản nháp cũng được.
@ any: Polite. With a deadline inside. | Lịch sự. Mà có thời hạn bên trong. / I'm sending that. | Tôi gửi câu đó.
> They replied. | Họ trả lời rồi. / "Oh, was that today?" | "Ủa, hôm nay hả?" / Now what? | Giờ sao?
- breathe. then reply | hít thở. rồi trả lời #laugh
- Yes, today. What can you finish in the next hour? | Đúng, hôm nay. Trong một tiếng tới bạn xong được phần nào?
- Let's agree on a new time, and please tell me earlier next time. | Mình thống nhất giờ mới nhé, lần sau bạn báo mình sớm hơn.
@ laugh: I took three breaths. Four. | Tôi hít ba hơi. Bốn.
@ any: Calm and clear. | Bình tĩnh và rõ ràng. / I would have used a lot of dots... | Tôi thì đã dùng rất nhiều dấu chấm...

# say-no work 2
~ late-work: More on saying no. | Nói tiếp chuyện từ chối.
> I said yes to three projects today. | Hôm nay tôi nhận lời ba dự án. / I have time for one. | Tôi đủ giờ cho một. / Help. | Cứu.
- why are you like this | sao bạn lại vậy #laugh
- Which one matters the most? | Cái nào quan trọng nhất? #ask
- You could go back and explain honestly. | Bạn có thể quay lại giải thích thật lòng. #smart
@ laugh: I ask myself every day. | Ngày nào tôi cũng tự hỏi.
@ ask: The one my boss mentioned twice. | Cái mà sếp nhắc hai lần.
@ smart: Honesty. Risky. | Thật lòng. Mạo hiểm.
@ any: Noted. In panic. | Ghi nhận. Trong hoảng loạn.
> So write it for me. | Vậy viết giúp tôi đi. / A polite no. One or two lines. | Một lời từ chối lịch sự. Một hai câu.
- sorry, I'm full this week. next one? | xin lỗi, tuần này mình kín rồi. dịp sau nhé?
- I'd like to help, but I don't have the time to do it well. | Mình muốn giúp, nhưng không đủ thời gian để làm tốt.
- Thank you for thinking of me. Unfortunately, I can't take this on right now. | Cảm ơn bạn đã nghĩ tới mình. Tiếc là lúc này mình không nhận được.
@ any: Short. No long excuse. | Ngắn. Không viện cớ dài. / People respect that. | Người ta tôn trọng kiểu đó.
> And if they push? | Còn nếu họ nài thêm? / "It will only take five minutes." | "Có năm phút thôi mà."
- it's never five minutes lol | có bao giờ là năm phút haha #laugh
- I understand, but my answer is still no for this week. | Mình hiểu, nhưng tuần này mình vẫn không nhận được. #firm
- If it's urgent, I'd need to move something else. Which one should wait? | Nếu gấp, mình phải dời việc khác. Bạn muốn lùi việc nào? #manage
@ laugh: Five minutes. The biggest lie in any office. | Năm phút. Lời nói dối lớn nhất văn phòng.
@ firm: Same answer, calm voice. | Vẫn câu đó, giọng bình tĩnh. / Hard to beat. | Khó mà đánh bại.
@ manage: Oh, that's good. | Ồ, hay đấy. / Now it's their problem too. | Giờ nó cũng là vấn đề của họ.
@ any: That should work. | Chắc được đấy.

# feedback-staff work 3
> Someone on the team keeps sending work with small mistakes. | Một người trong nhóm cứ gửi bài có lỗi nhỏ. / Good person. Sloppy files. | Người thì tốt. Tệp thì cẩu thả. / Do you say something? | Bạn có nói không?
- yeah, but nicely | có, mà nhẹ nhàng #yes
- Yes, in private. Never in front of the team. | Có, nói riêng. Không bao giờ nói trước cả nhóm. #private
- First, I'd check whether they have too much on their plate. | Trước hết mình xem họ có đang quá tải không. #check
@ yes: Nicely is the hard part. | Nhẹ nhàng mới khó.
@ private: Good. | Tốt. / Public feedback is just theater. | Góp ý trước đám đông chỉ là diễn kịch.
@ check: Fair. | Công bằng. / I forgot to check that. | Tôi quên kiểm tra chuyện đó.
@ any: Okay, I'm listening. | Ok, tôi đang nghe.
> How would you start? | Bạn sẽ mở đầu thế nào? / First sentence only. | Chỉ câu đầu thôi.
- got a minute? nothing scary | rảnh chút không? không có gì đáng sợ đâu
- I like your ideas. I want to talk about the last step, checking. | Mình thích ý tưởng của bạn. Mình muốn nói về bước cuối, bước kiểm tra.
- I've noticed a few small errors in the last three files. Can we look at them together? | Mình thấy vài lỗi nhỏ trong ba tệp gần đây. Mình cùng xem nhé?
@ any: Specific and calm. | Cụ thể và bình tĩnh. / Nobody has to cry in the kitchen. | Không ai phải khóc trong bếp.
> They say "sorry, I was rushing." | Họ nói "xin lỗi, mình làm vội." / How do you close it well? | Bạn kết lại sao cho đẹp?
- all good, take the extra ten minutes | không sao, cứ dành thêm mười phút
- Next time, tell me if you need more time. | Lần sau nếu cần thêm thời gian thì nói mình nhé.
- What would help you check your work before you send it? | Điều gì sẽ giúp bạn kiểm tra trước khi gửi? #ask
@ ask: A question. Not a lecture. | Một câu hỏi. Không phải bài giảng. / I should try that. | Tôi nên thử.
@ any: And they leave with a plan. | Và họ ra về với một hướng làm. / That's good managing. | Quản lý vậy là tốt.

# day-off work 1
> I'm taking Friday off. | Thứ Sáu này tôi nghỉ. / I practiced asking for ten minutes. | Tôi tập xin nghỉ mất mười phút. / Is it just me? | Có mỗi tôi vậy không?
- no lol, it's scary for no reason | không haha, tự nhiên thấy sợ #same
- No, I always feel a bit guilty too. | Không, mình cũng luôn thấy hơi có lỗi. #same
- You've earned it. There's no need to feel bad. | Bạn xứng đáng mà. Không cần áy náy đâu. #kind
@ same: Good. | Tốt. / We're all broken. | Ai cũng hỏng như nhau.
@ kind: I'll print that. | Tôi sẽ in câu đó ra.
@ any: Alright. | Được rồi.
> Your turn. | Tới bạn. / Ask me for a day off. I'm the boss. | Xin tôi nghỉ một ngày đi. Tôi là sếp.
- hey boss, ok if I take Friday off? | sếp ơi, thứ Sáu em nghỉ được không ạ?
- Could I take Friday off? I'll finish everything by Thursday. | Em xin nghỉ thứ Sáu được không ạ? Em sẽ xong hết trước thứ Năm.
- I'd like to request Friday off for a family matter. | Em xin phép nghỉ thứ Sáu vì việc gia đình.
@ any: "Sure. Who covers for you?" | "Được. Ai làm thay em?"
> Answer the boss. | Trả lời sếp đi. / I'm still being the boss. I enjoy it. | Tôi vẫn đang làm sếp. Tôi thích.
- Minh's got it, all good | có Minh lo rồi ạ, ổn hết
- Minh will cover for me, and I'll leave clear notes. | Minh sẽ làm thay, và em sẽ để lại ghi chú rõ ràng.
- I've already spoken to Minh, and I'll be reachable for anything urgent. | Em đã trao đổi với Minh, việc gấp vẫn liên lạc được với em ạ.
@ any: "Approved." | "Duyệt." / See? Nobody died. | Thấy chưa? Có ai chết đâu.

# reschedule work 2
> I have two meetings at 3. | Tôi có hai cuộc họp lúc 3 giờ. / I'm one person. | Tôi có một mình. / Which do you skip? | Bạn bỏ cuộc nào?
- the one with more people. nobody notices | cuộc đông người. chẳng ai để ý #laugh
- The one where I'm not really needed. | Cuộc mà mình không thật sự cần có mặt. #smart
- I'd ask to move the smaller one. | Mình sẽ xin dời cuộc nhỏ hơn. #move
@ laugh: Dangerous. Correct. | Nguy hiểm. Mà đúng.
@ smart: So both. | Vậy là cả hai.
@ move: Mature. I was going to hide. | Chững chạc. Tôi định trốn.
@ any: Okay. Decision time. | Ok. Tới lúc quyết.
> Write the message to move it. | Viết tin xin dời đi.
- can we do 4 instead? got a clash | mình dời 4 giờ được không? mình bị trùng lịch
- Sorry, something came up at 3. Could we move it to 4? | Xin lỗi, 3 giờ mình có việc phát sinh. Dời sang 4 giờ được không?
- I have a scheduling conflict at 3. Would 4 pm or tomorrow morning suit you? | 3 giờ mình bị trùng lịch. 4 giờ chiều hoặc sáng mai có tiện cho bạn không?
@ any: You gave a new time. | Bạn đưa luôn giờ mới. / That saves six messages. | Đỡ được sáu tin nhắn.
> They say 4 is bad. Tomorrow at 8? | Họ nói 4 giờ không được. Mai 8 giờ nhé? / In the morning. | Buổi sáng. / People do that. | Có người làm vậy đấy.
- 8 am?? ok fine | 8 giờ sáng?? thôi được #yes
- Tomorrow at 8 works for me. | Mai 8 giờ mình được. #yes
- Could we make it 9? I'd like to be fully awake. | 9 giờ được không? Mình muốn tỉnh hẳn đã. #move
@ yes: Brave. | Can đảm. / I'll send flowers. | Tôi sẽ gửi hoa.
@ move: Honest and charming. | Thật thà mà duyên. / I'd accept. | Tôi thì nhận lời.
@ any: Settled. | Xong. / One meeting at a time. | Mỗi lúc một cuộc họp thôi.

# angry-client work 3
> A client wrote to me in capital letters. | Khách viết cho tôi toàn chữ in hoa. / "WHERE IS MY ORDER." | "ĐƠN HÀNG CỦA TÔI ĐÂU." / No question mark. | Không có dấu chấm hỏi. / That's how you know. | Vậy là biết rồi.
- oh no, the caps | trời, chữ in hoa #bad
- Do you know where the order is? | Bạn biết đơn hàng đang ở đâu không? #ask
- They're probably worried, not just angry. | Chắc họ lo, chứ không chỉ giận. #kind
@ bad: I read it in a loud voice. | Tôi đọc nó bằng giọng rất to.
@ ask: Yes. In the wrong city. | Có. Ở nhầm thành phố.
@ kind: That's a useful way to see it. | Nhìn vậy có ích đấy.
@ any: I need a reply in five minutes. | Tôi cần trả lời trong năm phút.
> What's your first line? | Câu đầu tiên của bạn là gì? / Before any excuse. | Trước mọi lời giải thích.
- so sorry about this, checking now | xin lỗi bạn, mình đang kiểm tra ngay
- I'm sorry for the delay. Let me find out what happened. | Xin lỗi vì chậm trễ. Để mình tìm hiểu chuyện gì xảy ra.
- I completely understand your frustration, and I'm looking into it right now. | Mình rất hiểu sự bực bội của bạn, và đang xử lý ngay.
@ any: Sorry first. Reasons later. | Xin lỗi trước. Lý do sau. / Good order. | Đúng thứ tự.
> Now give them something real. | Giờ đưa họ điều gì cụ thể đi. / A time. A next step. | Một mốc giờ. Một bước tiếp theo.
- I'll update you by 5 today | mình báo lại trước 5 giờ hôm nay nhé
- It will arrive tomorrow, and I'll send you the tracking number. | Mai hàng sẽ tới, và mình gửi bạn mã theo dõi.
- I'll personally follow up and contact you before 5 pm with an update. | Mình sẽ trực tiếp theo dõi và báo lại trước 5 giờ chiều.
@ any: They wrote back. | Họ trả lời rồi. / "ok thank you" | "ok cảm ơn" / Lowercase. We won. | Chữ thường. Ta thắng rồi.

# email-tone work 2
> I wrote "per my last email" today. | Hôm nay tôi viết "như email trước của tôi". / I felt powerful. | Tôi thấy mình quyền lực. / Too much? | Có quá không?
- LOL that's a fight | HAHA vậy là gây sự rồi #laugh
- A little cold. Were you annoyed? | Hơi lạnh. Lúc đó bạn bực hả? #ask
- It may sound like you're blaming them. | Nghe có thể như đang trách họ. #tone
@ laugh: A very polite fight. | Gây sự rất lịch sự.
@ ask: Extremely. | Cực kỳ. / With good grammar. | Mà đúng ngữ pháp.
@ tone: That was the idea. | Ý là vậy đấy. / Okay. Not my best idea. | Ok. Không phải ý hay nhất.
@ any: I already sent it. | Tôi gửi mất rồi.
> Give me a warmer version. | Cho tôi bản ấm áp hơn đi. / Same meaning. Less war. | Cùng ý. Bớt chiến tranh.
- hey, did you see my email from Monday? | ê, bạn thấy email hôm thứ Hai chưa?
- Just following up on my email from Monday. | Mình nhắc lại email hôm thứ Hai nhé.
- I know you're busy. When you get a chance, could you look at my email from Monday? | Mình biết bạn bận. Khi nào tiện, bạn xem giúp email hôm thứ Hai nhé?
@ any: Same request. No blood. | Cùng yêu cầu. Không đổ máu. / Better. | Tốt hơn.
> What's a phrase at work you can't stand? | Câu nào ở chỗ làm bạn không chịu nổi?
- "quick call?" | "gọi nhanh chút?"
- "Let's circle back." Please, let's not. | "Mình quay lại sau." Thôi, đừng.
- "As soon as possible." It never means anything clear. | "Càng sớm càng tốt." Chẳng bao giờ rõ nghĩa.
@ any: Terrible. | Kinh khủng. / I used it this morning. | Sáng nay tôi vừa dùng.
< "We're a family here." Run. | "Ở đây chúng ta là gia đình." Chạy đi.

# new-hire work 1
> We have a new person today. | Hôm nay bên tôi có người mới. / They're sitting very still. | Người ta ngồi im phăng phắc. / Do you remember your first day? | Bạn nhớ ngày đầu đi làm không?
- yep, I got lost finding the toilet | nhớ, mình lạc đường tìm nhà vệ sinh #laugh
- Yes. I forgot everyone's name. | Nhớ. Mình quên tên mọi người. #same
- I do. One kind person made it much easier. | Nhớ. Có một người tốt bụng làm mọi thứ dễ hơn nhiều. #kind
@ laugh: A classic. | Kinh điển. / I pushed a door that said pull. | Tôi đẩy cái cửa ghi là kéo.
@ same: I still don't know two of them. | Tới giờ tôi vẫn chưa biết tên hai người.
@ kind: Be that person, then. | Vậy hãy là người đó.
@ any: Same energy. | Y vậy.
> Go say hi to them. | Ra chào người ta đi. / What's your first line? | Câu đầu của bạn là gì?
- hey! lunch with us later? | chào! lát ăn trưa với tụi mình không?
- Hi, welcome! I'm two desks away if you need anything. | Chào, mừng bạn! Mình ngồi cách hai bàn, cần gì cứ hỏi.
- Welcome to the team. Please feel free to ask me anything. | Chào mừng bạn vào nhóm. Có gì cứ thoải mái hỏi mình.
@ any: They smiled. | Người ta cười rồi. / They moved. It's alive. | Cử động rồi. Còn sống.
> One piece of advice for a new person? | Một lời khuyên cho người mới?
- never say "it's quiet today" | đừng bao giờ nói "hôm nay yên ắng ghê"
- Write everything down for the first week. | Tuần đầu cái gì cũng ghi lại.
- Ask questions early. Nobody expects you to know everything. | Hỏi sớm đi. Không ai mong bạn biết hết đâu.
@ any: Solid. | Chuẩn. / I'd add: find the good coffee. | Tôi thêm: tìm chỗ có cà phê ngon.

# idea-credit work 3
> I shared an idea on Monday. | Thứ Hai tôi nêu một ý tưởng. / On Wednesday, someone else presented it. | Thứ Tư, người khác trình bày nó. / As theirs. | Như của họ.
- WOW the nerve | WOW gan thật #bad
- That's not okay. Did anyone notice? | Vậy là không được. Có ai để ý không? #ask
- Maybe it was a mistake, but you should bring it up. | Có thể là nhầm, nhưng bạn nên nói ra. #kind
@ bad: I smiled. | Tôi mỉm cười. / With my mouth only. | Chỉ bằng miệng.
@ ask: Kevin did. | Kevin có để ý. / Kevin is my plant. | Kevin là cái cây của tôi.
@ kind: You sound like my sister. | Nghe như chị gái tôi vậy. / She's usually right. | Chị ấy thường đúng.
@ any: I'm still thinking about it. | Tôi vẫn còn nghĩ.
> What would you say to that person? | Bạn sẽ nói gì với người đó? / Calm. No crime. | Bình tĩnh. Không phạm pháp.
- hey, that was my idea, remember? | ê, ý đó của mình mà, nhớ không?
- That idea came from me on Monday. Please mention that next time. | Ý đó là mình nêu hôm thứ Hai. Lần sau bạn nhắc tới giúp nhé.
- I was surprised you didn't mention my part. Can we clear that up with the team? | Mình ngạc nhiên vì bạn không nhắc phần của mình. Mình làm rõ với nhóm được không?
@ any: Direct. | Thẳng thắn. / And I still get to keep my job. | Mà tôi vẫn giữ được việc.
> And in the next meeting? | Còn trong cuộc họp tới? / How do you take the idea back politely? | Làm sao lấy lại ý tưởng một cách lịch sự?
- "yeah, like I said on Monday..." | "đúng, như mình nói hôm thứ Hai..."
- "I'm glad you liked my idea. Here's the next step." | "Mừng là mọi người thích ý của mình. Đây là bước tiếp theo."
- "To build on what I suggested on Monday, I'd like to add one thing." | "Tiếp nối điều mình đề xuất hôm thứ Hai, mình muốn thêm một ý."
@ any: Oh, that's elegant. | Ồ, tinh tế đấy. / Kevin approves. | Kevin duyệt.

# present work 2
> I have to present tomorrow. | Mai tôi phải thuyết trình. / Fifteen people. | Mười lăm người. / My slides are ready. I'm not. | Slide sẵn sàng rồi. Tôi thì chưa.
- fake it, nobody knows | cứ làm như tự tin, không ai biết đâu #laugh
- You'll be fine. Do you know your first line? | Ổn thôi. Bạn thuộc câu mở đầu chưa? #ask
- Practicing out loud once really helps. | Tập nói thành tiếng một lần giúp nhiều lắm. #smart
@ laugh: I've been doing that for years. | Tôi làm vậy nhiều năm rồi.
@ ask: "Good morning." After that, fog. | "Chào buổi sáng." Sau đó là sương mù.
@ smart: Kevin will be my audience. | Kevin sẽ làm khán giả. / Kevin is a plant. | Kevin là cái cây.
@ any: Thank you. I think. | Cảm ơn. Chắc vậy.
> Give me an opening line. | Cho tôi một câu mở đầu đi. / Not "can everyone hear me?" | Đừng là "mọi người nghe rõ không?"
- hi all, I'll keep this short | chào mọi người, mình nói ngắn thôi
- Good morning. I'd like to show you one problem and one solution. | Chào buổi sáng. Mình muốn trình bày một vấn đề và một giải pháp.
- Thank you for coming. In ten minutes, you'll know why this matters. | Cảm ơn mọi người đã đến. Mười phút nữa, mọi người sẽ biết vì sao việc này quan trọng.
@ any: I'd listen to that. | Tôi sẽ nghe đấy. / And I never listen. | Mà tôi có bao giờ nghe đâu.
> Now the scary part. | Giờ tới phần đáng sợ. / They ask something you don't know. | Họ hỏi điều bạn không biết.
- ooh good one, let me get back to you | ồ câu hay, để mình trả lời sau nhé
- I'm not sure. Let me check and get back to you today. | Mình không chắc. Để mình kiểm tra và trả lời trong hôm nay.
- That's a great question. I don't have the exact answer, but I'll find out. | Câu hỏi rất hay. Mình chưa có câu trả lời chính xác, nhưng mình sẽ tìm hiểu.
@ any: Honest, and still professional. | Thật lòng mà vẫn chuyên nghiệp. / I feel 12% better. | Tôi thấy khá hơn 12%.

# ask-raise work 3
> I'm thinking of asking for a raise. | Tôi đang tính xin tăng lương. / I've been thinking for eleven months. | Tính mười một tháng rồi. / Have you ever done it? | Bạn làm bao giờ chưa?
- nope, too scared | chưa, sợ lắm #no
- Once. I prepared a list of results. | Một lần. Mình chuẩn bị danh sách kết quả. #list
- I have. The timing matters a lot. | Rồi. Chọn thời điểm rất quan trọng. #time
@ no: Good. We can be scared together. | Tốt. Cùng nhau sợ.
@ list: A list. | Một danh sách. / Mine says "still here." | Của tôi ghi "vẫn còn ở đây."
@ time: So not during a fire drill. | Vậy là không phải lúc diễn tập cháy.
@ any: Hm. | Hừm. / I need a better plan than hope. | Tôi cần kế hoạch tốt hơn là hy vọng.
> How would you open that talk? | Bạn sẽ mở đầu cuộc nói chuyện đó sao?
- can we talk about my pay sometime this week? | tuần này mình nói về lương của em được không ạ?
- I'd like to talk about my role and my salary. | Em muốn trao đổi về vai trò và mức lương của em.
- Over the past year, I've taken on more responsibility. I'd like to discuss my salary. | Năm qua em đã nhận thêm trách nhiệm. Em muốn trao đổi về mức lương ạ.
@ any: Clear. No apology in it. | Rõ ràng. Không có lời xin lỗi nào. / That's the part I get wrong. | Tôi hay sai chỗ đó.
> Boss says "not this quarter." | Sếp nói "quý này chưa được." / Don't just say okay. | Đừng chỉ nói ok.
- ok, so when? | dạ, vậy khi nào ạ?
- I understand. When could we look at it again? | Em hiểu. Khi nào mình xem lại được ạ?
- What would you need to see from me to make it possible next quarter? | Em cần đạt điều gì để quý sau có thể được ạ?
@ any: Now they owe you an answer. | Giờ họ nợ bạn một câu trả lời. / I'm booking the meeting. | Tôi đặt lịch họp đây. / Tomorrow. Probably. | Mai. Chắc vậy.

# own-mistake work 2
> I sent the wrong file to a client. | Tôi gửi nhầm tệp cho khách. / It was my grocery list. | Đó là danh sách đi chợ.
- HAHA what was on it | HAHA trong đó có gì #laugh
- Oh no. Did they say anything? | Trời. Họ có nói gì không? #ask
- It happens to everyone. Just correct it quickly. | Ai cũng có lúc vậy. Sửa nhanh là được. #kind
@ laugh: Eggs. Rice. "Something green." | Trứng. Gạo. "Cái gì xanh xanh."
@ ask: "Thanks! We also need milk." | "Cảm ơn! Bên mình cũng cần sữa."
@ kind: Quickly. Right. | Nhanh. Đúng rồi.
@ any: My finest work. | Tác phẩm để đời.
> Write the follow-up. | Viết tin đính chính đi. / Save my name. | Cứu danh dự của tôi.
- oops, wrong file! here's the right one | ối, nhầm tệp! đây là bản đúng
- Sorry, I attached the wrong file. Here is the correct one. | Xin lỗi, mình đính kèm nhầm. Đây là tệp đúng.
- Please ignore my previous email. I apologize for the confusion. | Bạn vui lòng bỏ qua email trước. Xin lỗi vì sự nhầm lẫn.
@ any: Fast, short, no drama. | Nhanh, ngắn, không kịch tính. / Sent. The right one. I checked twice. | Gửi rồi. Đúng tệp. Tôi xem lại hai lần.
> What's worse? | Cái nào tệ hơn? / Wrong file, or "reply all"? | Nhầm tệp, hay "trả lời tất cả"?
- reply all. I still have nightmares | trả lời tất cả. mình vẫn còn ác mộng #all
- Reply all, especially if you were complaining. | Trả lời tất cả, nhất là khi đang than phiền. #all
- The wrong file, if it contains private information. | Nhầm tệp, nếu trong đó có thông tin riêng tư. #file
@ all: There's a story there. | Có chuyện gì đó ở đây. / I won't ask. Today. | Tôi không hỏi. Hôm nay.
@ file: Serious answer. Also correct. | Trả lời nghiêm túc. Mà cũng đúng.
@ any: Both end careers. | Cái nào cũng tiêu sự nghiệp.

# boss-idea work 3
> My boss has a new idea. | Sếp tôi có ý tưởng mới. / It's a bad idea. | Ý tưởng dở. / Everyone said "great." | Ai cũng nói "tuyệt vời." / I said "hm." | Tôi nói "hừm."
- "hm" is very loud | chữ "hừm" to lắm đó #laugh
- What's wrong with the idea? | Ý tưởng đó có gì không ổn? #ask
- It's better to raise concerns early. | Lo ngại thì nên nói sớm. #early
@ laugh: He heard it. | Sếp nghe thấy. / Everyone heard it. | Ai cũng nghe thấy.
@ ask: It needs six people. We're three. | Cần sáu người. Chúng tôi có ba.
@ early: Before it gets a logo. | Trước khi nó có logo.
@ any: So now I have to explain the "hm." | Giờ tôi phải giải thích chữ "hừm."
> How do you disagree with a boss politely? | Làm sao để không đồng ý với sếp mà vẫn lịch sự?
- love it, one small worry tho | hay ạ, mà em lo một chút
- I like the goal. I'm a bit worried about the time. | Em thích mục tiêu này. Em chỉ hơi lo về thời gian.
- May I share a concern before we decide? | Trước khi quyết, em xin nêu một lo ngại được không ạ?
@ any: Agree with the goal. Question the path. | Đồng ý mục tiêu. Đặt câu hỏi về cách làm. / Smart. | Khôn đấy.
> He says "then what do you suggest?" | Sếp hỏi "vậy em đề xuất gì?" / This is the trap. | Đây là cái bẫy.
- start small, see if it works? | làm nhỏ trước, xem có ổn không ạ?
- We could test it with one team for two weeks. | Mình có thể thử với một nhóm trong hai tuần.
- I'd suggest a small trial first, and then we can decide with real numbers. | Em đề xuất thử quy mô nhỏ trước, rồi quyết dựa trên số liệu thật.
@ any: He liked it. | Sếp thích. / Now it's his idea. | Giờ nó là ý tưởng của sếp. / That's how it works. | Đời là vậy.

# praise-team work 2
> My team did something good. | Nhóm tôi làm được một việc tốt. / I want to say it without sounding like a robot. | Tôi muốn khen mà không nghe như robot. / "Good job" is all I have. | Tôi chỉ có mỗi câu "Làm tốt lắm."
- lol "acceptable, humans" | haha "chấp nhận được, loài người" #laugh
- Say exactly what they did well. | Nói rõ họ làm tốt điều gì. #detail
- People remember praise when it's specific. | Người ta nhớ lời khen khi nó cụ thể. #detail
@ laugh: I almost sent that. | Suýt nữa tôi gửi câu đó.
@ detail: Specific. Right. | Cụ thể. Đúng rồi. / "Good job at the thing." | "Làm tốt cái việc đó."
@ any: I'm open to ideas. | Tôi sẵn sàng nghe ý tưởng.
> They fixed a big problem in one night. | Họ xử lý một sự cố lớn trong một đêm. / Write it for me. | Viết giúp tôi đi.
- you all saved us last night, thank you | tối qua mọi người cứu cả đám, cảm ơn nhé
- You found the problem and stayed calm. I'm proud of this team. | Mọi người tìm ra vấn đề và giữ bình tĩnh. Mình tự hào về nhóm.
- Thank you for your hard work last night. It made a real difference to our client. | Cảm ơn mọi người đã vất vả tối qua. Điều đó thật sự có ý nghĩa với khách hàng.
@ any: That's human. | Nghe như con người. / I'll say it out loud. | Tôi sẽ nói thành lời. / With eye contact. Briefly. | Có nhìn vào mắt. Một chút.
> Do you like being praised in public or in private? | Bạn thích được khen trước mọi người hay khen riêng?
- private pls, I turn red | riêng thôi, mình đỏ mặt #private
- In private. A short message is enough. | Riêng. Một tin ngắn là đủ. #private
- In public is nice, as long as it's sincere. | Trước mọi người cũng hay, miễn là thật lòng. #public
@ private: Same. Public praise makes me study the floor. | Y vậy. Được khen trước đám đông là tôi nhìn sàn nhà.
@ public: Confident. Good. | Tự tin. Tốt.
@ any: Noted for later. | Ghi lại để dùng sau.

# monday work 1
> How do you feel about Mondays? | Bạn thấy thứ Hai thế nào?
- illegal | nên bị cấm #bad
- They're fine after the second coffee. | Sau ly cà phê thứ hai thì ổn. #coffee
- I like them, actually. It feels like a fresh start. | Thật ra mình thích. Cảm giác như khởi đầu mới. #good
@ bad: I'd sign that petition. | Tôi sẽ ký đơn đó.
@ coffee: Second? | Ly thứ hai? / Amateur. | Nghiệp dư.
@ good: Who hurt you? | Ai làm gì bạn vậy? / No, that's nice. | Không, vậy cũng hay.
@ any: Mm. Mondays. | Ừm. Thứ Hai.
< I open my laptop and we look at each other. | Tôi mở laptop rồi hai đứa nhìn nhau.
> What's the first thing you do when you start work? | Vào làm việc đầu tiên bạn làm gì?
- stare at my inbox | nhìn chằm chằm hộp thư #inbox
- I write down three things to finish. | Mình ghi ra ba việc cần xong. #list
- I check in with my team before anything else. | Mình hỏi thăm nhóm trước mọi thứ khác. #team
@ inbox: It stares back. | Nó nhìn lại đấy.
@ list: Three. Realistic. | Ba. Thực tế.
@ team: That's a good boss move. | Sếp tốt là vậy.
@ any: Better than my routine. | Hơn cách của tôi.
> What's one thing you want off your list this week? | Tuần này bạn muốn gạch xong việc gì nhất?
- that ONE email I keep avoiding | cái email mình cứ né hoài
- The monthly report. It's almost there. | Báo cáo tháng. Gần xong rồi.
- I'd like to finish my team's reviews before Friday. | Mình muốn xong đánh giá nhóm trước thứ Sáu.
@ any: Do it first tomorrow. | Mai làm nó trước. / Before you open anything else. | Trước khi mở bất cứ thứ gì. / I'll ask you about it. | Tôi sẽ hỏi lại đấy.

# lunch-break work 1
> Do you take a real lunch break? | Bạn có nghỉ trưa đàng hoàng không?
- lunch at my desk, sadly | ăn tại bàn, buồn ghê #desk
- Yes, I always go out with my team. | Có, mình luôn ra ngoài với nhóm. #out
- I try to, but some days it's just a sandwich. | Mình cố, nhưng có hôm chỉ là ổ bánh mì. #some
@ desk: Your keyboard has more rice than you do. | Bàn phím của bạn có nhiều cơm hơn bạn.
@ out: A civilized office. | Một văn phòng văn minh.
@ some: A sandwich counts if you sit down. | Bánh mì vẫn tính nếu bạn ngồi xuống.
@ any: Lunch matters. | Bữa trưa quan trọng.
< I walk 20 minutes, then I eat in five. | Tôi đi bộ 20 phút rồi ăn trong năm phút.
> Someone books a meeting at 12:30. | Có người đặt họp lúc 12 giờ 30. / What do you do? | Bạn làm gì?
- decline. it's a crime | từ chối. đó là tội ác
- I'd ask if we could start at one. | Mình sẽ hỏi có bắt đầu lúc một giờ được không.
- I usually have lunch then. Would 1:15 work? | Giờ đó mình thường ăn trưa. 1 giờ 15 được không?
@ any: Good. Protect the noodles. | Tốt. Bảo vệ tô mì.
> Last one. | Câu cuối. / Lunch alone or with people? | Ăn trưa một mình hay với mọi người?
- alone, I need silence | một mình, mình cần yên tĩnh #alone
- With people, if they don't talk about work. | Với mọi người, nếu họ không nói chuyện công việc. #people
- A mix. Some days I need quiet, some days company. | Cả hai. Có hôm cần yên, có hôm cần người. #mix
@ alone: Respect. | Nể. / I eat with Kevin. He doesn't talk. | Tôi ăn với Kevin. Nó không nói.
@ people: They always talk about work. | Họ luôn nói chuyện công việc.
@ mix: Balanced. Suspicious. | Cân bằng. Đáng ngờ.
@ any: Fair. | Cũng phải.

# ai-tools tech 1
~ late-work: This might actually help. | Cái này có khi giúp được.
~ deadline-nudge: Speaking of getting things done. | Nhân chuyện làm cho xong việc.
> Do you use AI for work? | Bạn có dùng AI cho công việc không?
- all the time ngl | suốt luôn, nói thật #yes
- Sometimes, mostly for emails. | Đôi khi, chủ yếu để viết email. #email
- I do, but I always double-check the results. | Có, nhưng mình luôn kiểm tra lại. #check
@ yes: Efficient. | Hiệu quả. / Or lazy. Same thing. | Hoặc lười. Như nhau.
@ email: So my emails are from a robot. | Vậy email gửi tôi là của robot.
@ check: The only correct way. | Cách đúng duy nhất.
@ no: Old school. I respect it. | Kiểu truyền thống. Tôi nể.
@ any: Okay. | Ok.
> What's one boring task you'd give away forever? | Việc chán nào bạn muốn giao đi mãi mãi?
- reports. take them all | báo cáo. lấy hết đi
- Replying to the same questions every day. | Ngày nào cũng trả lời mấy câu hỏi giống nhau.
- I would gladly hand over the weekly reports. | Mình sẵn lòng giao đi báo cáo hằng tuần.
@ any: Understandable. | Dễ hiểu. / Mine is booking meeting rooms. | Của tôi là đặt phòng họp.
> And one thing you'd never let AI do? | Còn việc gì bạn không bao giờ để AI làm?
- order my food lol | gọi món cho mình haha #laugh
- Giving feedback to my team. That should be personal. | Góp ý cho nhóm của mình. Việc đó nên trực tiếp. #human
- Making decisions about people. | Đưa ra quyết định về con người. #human
@ laugh: Trust issues. | Không tin ai cả. / Valid ones. | Có lý do.
@ human: Good answer. | Trả lời hay. / I mean it. I rarely do. | Tôi nói thật. Hiếm khi lắm.
@ any: Fair. | Cũng phải.

# movie tech 1
> I need something to watch. | Tôi cần gì đó để xem. / Seen anything good lately? | Gần đây bạn xem gì hay không?
- yes and I cried | có và mình đã khóc #yes
- Yeah, I just finished a really good series. | Có, mình vừa xem xong một series rất hay. #yes
- Not recently. Do you have any recommendations? | Gần đây thì không. Bạn có gợi ý gì không? #no
@ yes: Promising. | Có triển vọng.
@ no: I rewatch the same show. | Tôi cứ xem lại một bộ. / So, no. | Nên là không.
@ any: Go on. | Kể tiếp đi.
< I rewatched the same show. Again. | Tôi lại xem lại bộ cũ. Lần nữa.
> Pick one and tell me what it's about. | Chọn một phim rồi kể tôi nghe nó nói về gì. / No spoilers. | Đừng tiết lộ nội dung.
- it's kinda dark but so good | hơi u ám nhưng hay lắm
- It's about two sisters running a restaurant. | Về hai chị em mở một nhà hàng.
- It's hard to explain, but the acting is excellent. | Khó tả lắm, nhưng diễn xuất tuyệt vời.
@ any: Sold. | Chốt. / Tonight. With snacks. | Tối nay. Kèm đồ ăn vặt.
> Subtitles? | Phụ đề? / English or Vietnamese? | Tiếng Anh hay tiếng Việt?
- vietnamese, I wanna relax | tiếng Việt, mình muốn thư giãn #viet
- English ones. It's good practice. | Tiếng Anh. Luyện luôn. #eng
- I usually start with Vietnamese, then rewatch in English. | Mình thường xem tiếng Việt trước, rồi xem lại tiếng Anh. #both
@ viet: Also valid. | Cũng hợp lý. / Relaxing is a skill. | Thư giãn là một kỹ năng.
@ eng: That explains your English. | Hèn gì tiếng Anh của bạn vậy.
@ both: That's a system. | Có hệ thống đấy. / A good one. | Mà hay.
@ any: Fair enough. | Cũng phải.

# habits tech 1
> Be honest. | Nói thật nhé. / How many hours did you sleep last night? | Đêm qua bạn ngủ mấy tiếng?
- like 5, don't judge me | cỡ 5 tiếng, đừng phán xét mình #tired
- Around seven. Pretty normal for me. | Khoảng bảy tiếng. Bình thường với mình. #good
- Not enough, I'm afraid. I'm trying to improve that. | E là không đủ. Mình đang cố cải thiện. #tired
@ tired: No judgment. | Không phán xét. / A little judgment. | Phán xét chút xíu.
@ good: A healthy person. | Một người khoẻ mạnh. / In the wild. | Ngoài đời thật.
@ any: Hm. | Hừm.
< Six and a half. Personal best. | Sáu tiếng rưỡi. Kỷ lục cá nhân.
> I'm trying to walk 20 minutes a day. | Tôi đang tập đi bộ 20 phút mỗi ngày. / Day three. It's raining. | Ngày thứ ba. Trời mưa.
- the universe said no lol | vũ trụ nói không haha #laugh
- You could walk indoors, or just start again tomorrow. | Bạn có thể đi trong nhà, hoặc mai bắt đầu lại.
- Don't worry, one day off won't hurt. | Đừng lo, nghỉ một ngày không sao đâu.
@ laugh: The universe and I need to talk. | Tôi với vũ trụ cần nói chuyện.
@ any: Reasonable. | Hợp lý. / I'll walk to the kitchen. Many times. | Tôi sẽ đi bộ ra bếp. Nhiều lần.
> Is there a habit you're trying to build? | Bạn có đang tập thói quen nào không?
- drinking water. sounds easy, is not | uống nước. nghe dễ mà không dễ
- Yeah, I'm practicing English a little every day. | Có, mình luyện tiếng Anh mỗi ngày một chút.
- I'd like to read more and use my phone less. | Mình muốn đọc nhiều hơn và bớt dùng điện thoại.
@ no: Also fine. | Cũng ổn. / Resting is a habit too. | Nghỉ ngơi cũng là thói quen.
@ any: Good one. | Thói quen hay đấy. / Small steps. Annoying, but they work. | Từng bước nhỏ. Bực mình, nhưng có tác dụng.

# phone-time tech 1
> My phone told me my screen time today. | Hôm nay điện thoại báo thời gian dùng màn hình của tôi. / I turned the report off. | Tôi tắt luôn báo cáo. / Is yours bad? | Của bạn có tệ không?
- I don't wanna know | mình không muốn biết đâu #no
- Around five hours. Too much. | Khoảng năm tiếng. Nhiều quá. #bad
- It's fine during the day, but bad at night. | Ban ngày thì ổn, nhưng ban đêm thì tệ. #night
@ no: Wise. | Khôn ngoan. / Knowledge is pain. | Biết là khổ.
@ bad: Five is modest. | Năm là khiêm tốn. / I won't say mine. | Tôi không nói số của tôi đâu.
@ night: "One more video." | "Thêm một video nữa thôi." / It's always one more. | Lúc nào cũng thêm một.
@ any: I see. | Hiểu rồi.
> What app do you open without thinking? | App nào bạn mở mà không cần nghĩ?
- all of them, in a circle | tất cả, theo vòng tròn #laugh
- Short videos. They're dangerous. | Video ngắn. Nguy hiểm lắm.
- Messages, mostly. I don't like missing things. | Chủ yếu là tin nhắn. Mình không thích bỏ lỡ.
@ laugh: The circle of life. | Vòng tròn cuộc sống.
@ any: Same. My thumb decides. | Y vậy. Ngón cái của tôi tự quyết.
> Give me one tip to use my phone less. | Cho tôi một mẹo để bớt dùng điện thoại đi.
- put it in another room, good luck lol | để ở phòng khác, chúc may mắn haha
- Turn off notifications you don't need. | Tắt mấy thông báo không cần.
- Try keeping it out of the bedroom at night. | Thử để nó ngoài phòng ngủ vào ban đêm.
@ any: Painful. I'll try it. | Đau đấy. Tôi sẽ thử. / I read that tip on my phone, by the way. | Mà tôi đọc mẹo này trên điện thoại.

# passwords tech 2
> I forgot my password again. | Tôi lại quên mật khẩu. / "New password can't be the same as the old one." | "Mật khẩu mới không được trùng mật khẩu cũ." / So I did know it. | Vậy là tôi có nhớ.
- HAHA that one hurts | HAHA đau thật #laugh
- That happens to me every month. | Tháng nào mình cũng bị. #same
- Have you tried a password manager? | Bạn thử trình quản lý mật khẩu chưa? #tip
@ laugh: I sat in silence for a while. | Tôi ngồi im một lúc.
@ same: Every month. Like rent. | Hằng tháng. Như tiền nhà.
@ tip: Yes. I forgot its password. | Rồi. Tôi quên mật khẩu của nó.
@ any: A humbling moment. | Khoảnh khắc khiêm tốn.
> Your aunt gets a message. "You won! Click here." | Dì bạn nhận được tin. "Bạn trúng thưởng! Bấm vào đây." / What do you tell her? | Bạn nói gì với dì?
- don't click!! it's a scam | đừng bấm!! lừa đảo đó
- Please don't open it. Real companies don't do that. | Dì đừng mở nha. Công ty thật không làm vậy đâu.
- If you're not sure, call me before you click on anything. | Nếu không chắc, dì gọi con trước khi bấm vào bất cứ gì nha.
@ any: You just saved her savings. | Bạn vừa cứu tiền tiết kiệm của dì. / Good. | Tốt.
> How would you explain a strong password in one line? | Giải thích mật khẩu mạnh trong một câu thế nào?
- long, weird, not your birthday | dài, kỳ quặc, không phải ngày sinh
- Use a few random words that only you would remember. | Dùng vài từ ngẫu nhiên chỉ mình bạn nhớ.
- Make it long, and never use it for more than one account. | Đặt dài, và đừng dùng cho nhiều tài khoản.
@ any: Clear. | Rõ. / I need to change eleven things now. | Giờ tôi phải đổi mười một chỗ.

# bad-update tech 2
> My laptop updated itself. | Laptop của tôi tự cập nhật. / During a call. | Giữa cuộc gọi. / "Please wait. 12%." | "Vui lòng chờ. 12%."
- NOOO why now | KHÔNGGG sao lại lúc này #bad
- Did you join again on your phone? | Bạn có vào lại bằng điện thoại không? #ask
- That's terrible timing. How long did it take? | Đúng lúc ghê. Mất bao lâu? #time
@ bad: It chose that moment. | Nó chọn đúng lúc đó. / I believe it was personal. | Tôi tin là nó cố ý.
@ ask: Yes. From the hallway. | Có. Từ hành lang.
@ time: Forty minutes. | Bốn mươi phút. / I made tea. I drank tea. | Tôi pha trà. Tôi uống trà.
@ any: I stared at the circle. | Tôi nhìn vòng tròn quay.
> Call the help desk for me. | Gọi hỗ trợ kỹ thuật giúp tôi. / What do you say? | Bạn nói gì?
- hey, my laptop's stuck, help | chào, laptop mình bị đơ, cứu với
- Hi, my laptop is stuck on an update. What should I do? | Chào bạn, laptop mình kẹt lúc cập nhật. Mình nên làm gì?
- Good morning. My laptop has been updating for forty minutes, and I can't work. | Chào buổi sáng. Laptop mình cập nhật bốn mươi phút rồi, mình không làm việc được.
@ any: "Have you tried turning it off and on again?" | "Bạn thử tắt đi mở lại chưa?" / Every time. | Lần nào cũng vậy.
> Answer them. | Trả lời họ đi.
- yes, three times lol | rồi, ba lần haha
- Yes, I've already tried that twice. | Rồi, mình thử hai lần rồi.
- I have, but the same screen comes back. Could someone take a look? | Mình thử rồi, nhưng vẫn hiện màn hình đó. Có ai xem giúp được không?
@ any: It works now. | Giờ chạy lại rồi. / Nobody knows why. | Không ai biết vì sao. / Don't touch it. | Đừng đụng vào.

# back-pain tech 2
> I sat for nine hours today. | Hôm nay tôi ngồi chín tiếng. / My back made a sound. | Lưng tôi kêu một tiếng. / Like a door. | Như cái cửa.
- we're getting old lol | mình già rồi haha #laugh
- You need to get up more often. | Bạn cần đứng dậy thường xuyên hơn. #tip
- If it keeps hurting, you should see a doctor. | Nếu cứ đau thì bạn nên đi khám. #care
@ laugh: Speak for yourself. | Nói bạn thôi. / Fine. Yes. | Được rồi. Đúng vậy.
@ tip: My watch says the same thing. | Đồng hồ của tôi cũng nói vậy. / I don't listen to it either. | Tôi cũng không nghe nó.
@ care: You're right. I'll keep an eye on it. | Bạn đúng. Tôi sẽ để ý.
@ any: Mm. | Ừm.
> Do you exercise? | Bạn có tập thể dục không?
- I run late, that counts | mình chạy trễ giờ, cũng tính #laugh
- A bit of yoga at home. | Một chút yoga ở nhà. #yes
- I used to go to the gym, but I stopped. | Trước mình có đi phòng gym, nhưng nghỉ rồi. #stop
@ laugh: Olympic level. | Trình độ Olympic.
@ yes: Good for you. | Tốt cho bạn. / I tried yoga. I fell asleep. | Tôi thử yoga rồi. Ngủ quên.
@ stop: But you still pay for it. | Nhưng vẫn trả tiền hằng tháng. / Don't you? | Đúng không?
@ any: Better than nothing. | Có còn hơn không.
< I walk 20 minutes a day. In theory. | Tôi đi bộ 20 phút mỗi ngày. Trên lý thuyết.
> Convince me to stand up right now. | Thuyết phục tôi đứng dậy ngay đi.
- up. now. water | dậy. ngay. uống nước
- Stand up, stretch, and get some water. It takes two minutes. | Đứng dậy, vươn vai, lấy chút nước. Mất hai phút thôi.
- Your work will still be there in five minutes, so take care of your back. | Năm phút nữa việc vẫn còn đó, nên lo cho cái lưng đi.
@ any: I'm standing. | Tôi đứng rồi. / Your turn. Go on. | Tới bạn. Đứng đi.

# spoiler tech 1
> Someone told me the ending of my show. | Có người nói tôi nghe cái kết bộ phim tôi đang xem. / In the elevator. | Trong thang máy. / I had nowhere to run. | Tôi không có đường chạy.
- that's a crime | đó là tội ác #bad
- Oh no! Are you still going to watch it? | Trời! Bạn vẫn xem tiếp chứ? #ask
- Some people really don't think before they talk. | Có người nói mà không nghĩ thật. #bad
@ bad: I took the stairs after that. | Từ đó tôi đi thang bộ.
@ ask: Yes. Angrily. | Có. Trong giận dữ.
@ any: I'm fine. I'm not fine. | Tôi ổn. Tôi không ổn.
> How do you stop someone before they spoil it? | Làm sao chặn trước khi họ lỡ lời?
- STOP I haven't seen it | DỪNG mình chưa xem
- Wait, don't tell me! I'm only on episode three. | Khoan, đừng nói! Mình mới xem tới tập ba.
- Sorry to interrupt, but I haven't finished it yet. | Xin lỗi cắt lời, nhưng mình chưa xem xong.
@ any: Fast. Good reflexes. | Nhanh. Phản xạ tốt.
> Do you watch one episode a day, or all at once? | Bạn xem mỗi ngày một tập hay một lèo?
- all at once, no self-control | một lèo, không kiềm chế được #all
- One or two, or I won't sleep. | Một hai tập thôi, không thì mất ngủ. #slow
- I save them for the weekend. | Mình để dành cuối tuần. #save
@ all: "Are you still watching?" | "Bạn vẫn đang xem chứ?" / Rude question. | Câu hỏi vô duyên.
@ slow: One or two. Sure. | Một hai tập. Ừ, tin rồi.
@ save: Such discipline. | Kỷ luật ghê. / I don't trust it. | Tôi không tin đâu.
@ any: Okay. | Ok.

# music tech 1
> What do you listen to when you work? | Làm việc bạn nghe gì?
- sad songs, very productive | nhạc buồn, rất năng suất #sad
- Something calm, without words. | Gì đó nhẹ nhàng, không lời. #calm
- Nothing. I need silence to think. | Không gì cả. Mình cần yên tĩnh để nghĩ. #none
@ sad: Crying on schedule. Efficient. | Khóc đúng lịch. Hiệu quả.
@ calm: Same. Words get into my emails. | Y vậy. Có lời là nó chui vào email.
@ none: In an open office? | Trong văn phòng mở á? / Good luck. | Chúc may mắn.
@ any: Not bad. | Không tệ.
< One song. On repeat. For days. | Một bài. Lặp lại. Nhiều ngày.
> Is there a song that always wakes you up? | Có bài nào lúc nào cũng làm bạn tỉnh không?
- my alarm. I hate it now | tiếng báo thức. giờ mình ghét nó #laugh
- Yes, an old pop song from high school. | Có, một bài pop cũ hồi cấp ba.
- Anything with a strong beat works for me. | Bài nào nhịp mạnh là được.
@ laugh: Never use a song you love. | Đừng bao giờ dùng bài mình thích. / I learned that too late. | Tôi biết điều đó quá trễ.
@ any: Respectable. | Đáng nể.
> A friend invites you to karaoke. | Bạn rủ bạn đi karaoke. / Yes, no, or sick? | Đi, không, hay bệnh?
- YES give me the mic | ĐI đưa micro đây #yes
- Yes, but I'll just clap. | Đi, nhưng mình chỉ vỗ tay thôi. #clap
- Thanks for asking, but I'd rather join for dinner first. | Cảm ơn đã rủ, nhưng mình xin đi ăn tối thôi nhé. #dinner
@ yes: I knew there was another side to you. | Tôi biết bạn còn một mặt khác mà.
@ clap: The most important job. | Công việc quan trọng nhất.
@ dinner: A clean escape. | Trốn rất gọn.
@ any: Good to know. | Biết vậy đã.

# ai-mistake tech 2
~ ai-tools: Since we're talking about AI. | Nhân đang nói chuyện AI.
> I asked an AI for a book list. | Tôi nhờ AI lập danh sách sách. / Two of the books don't exist. | Hai quyển không hề tồn tại. / It sounded so sure. | Mà nó nói chắc nịch.
- LOL it made them up | HAHA nó bịa ra #laugh
- That's why I always check. | Vì vậy mình luôn kiểm tra lại. #check
- Confident and wrong. I know people like that. | Tự tin mà sai. Mình biết mấy người như vậy. #people
@ laugh: With authors. And reviews. | Có cả tác giả. Và đánh giá.
@ check: I do too. Now. | Tôi cũng vậy. Bây giờ.
@ people: Some of them have offices. | Vài người còn có phòng riêng.
@ any: I went to the bookstore and asked. | Tôi còn ra nhà sách hỏi. / Out loud. | Thành tiếng.
> How do you check if something online is true? | Làm sao bạn kiểm tra thông tin trên mạng có thật không?
- google it twice | tra hai lần
- I look for the original source. | Mình tìm nguồn gốc.
- I compare a few sources and check the date. | Mình so vài nguồn và xem ngày đăng.
@ any: Good habit. | Thói quen tốt. / Most people stop at the title. | Đa số dừng ở tiêu đề.
> Your coworker shares fake news in the group chat. | Đồng nghiệp chia sẻ tin giả trong nhóm. / Correct them. Gently. | Đính chính đi. Nhẹ nhàng thôi.
- hey I think that one's fake | ê mình nghĩ tin đó giả đó
- I checked this, and it doesn't seem to be true. | Mình kiểm tra rồi, có vẻ không đúng.
- I saw this too, but it looks like it's been corrected. Here's the source. | Mình cũng thấy tin này, nhưng hình như đã được đính chính. Đây là nguồn.
@ any: Facts without shame. | Sự thật mà không làm ai xấu hổ. / They deleted it. | Người ta xoá rồi. / Peace in the group chat. | Nhóm chat bình yên.

# burnout tech 3
> Serious question. | Câu hỏi nghiêm túc. / How do you know when you need a break? | Làm sao bạn biết khi mình cần nghỉ?
- when I get mad at the printer | khi mình nổi giận với máy in #laugh
- When small things start to annoy me. | Khi chuyện nhỏ bắt đầu làm mình bực. #sign
- When I sleep enough and still feel tired. | Khi ngủ đủ mà vẫn thấy mệt. #sign
@ laugh: The printer deserves it. | Máy in đáng bị vậy. / But yes. That's a sign. | Nhưng đúng. Đó là dấu hiệu.
@ sign: Yes. That's the one people ignore. | Đúng. Dấu hiệu người ta hay bỏ qua.
@ any: Worth noticing. | Đáng để ý đấy.
< When I start explaining things to Kevin. | Khi tôi bắt đầu giải thích mọi thứ với Kevin.
> What actually helps you recharge? | Điều gì thật sự giúp bạn hồi sức?
- doing absolutely nothing | không làm gì hết trơn
- A long walk and no phone. | Đi bộ thật lâu, không điện thoại.
- Spending time with people who don't need anything from me. | Ở bên những người không cần gì ở mình.
@ any: Hm. That's good. | Hừm. Hay đấy. / Put it on your calendar. Like a meeting. | Đưa nó vào lịch đi. Như một cuộc họp. / But useful. | Nhưng có ích.
> Someone on your team looks exhausted. | Có người trong nhóm bạn trông kiệt sức. / What do you say? | Bạn nói gì?
- go home, I got this | về đi, để mình lo
- You look tired. Do you want to leave early today? | Trông bạn mệt quá. Hôm nay bạn về sớm không?
- I've noticed you've had a lot lately. What can I take off your plate? | Mình thấy dạo này bạn nhiều việc quá. Mình đỡ bớt cho bạn việc gì được?
@ any: That's a good person to work with. | Làm việc với người vậy thì tốt. / Say it to yourself too. | Cũng nói với chính mình nữa nhé. / That's all. I'm done being nice. | Hết rồi. Tôi tử tế đủ rồi.

# small-goal tech 2
> I bought a book about finishing things. | Tôi mua một quyển sách về cách làm xong mọi việc. / I didn't finish it. | Tôi chưa đọc xong.
- that's poetry | đúng là thơ #laugh
- How far did you get? | Bạn đọc tới đâu rồi? #ask
- Maybe the goal was too big. Try five pages a day. | Có thể mục tiêu lớn quá. Thử năm trang mỗi ngày xem. #tip
@ laugh: I know. | Tôi biết.
@ ask: Chapter two. "Why we stop." | Chương hai. "Vì sao ta bỏ dở."
@ tip: Five. That's insulting. | Năm. Xúc phạm quá. / And possible. | Mà làm được.
@ any: It looks great on my desk. | Để trên bàn nhìn đẹp lắm.
> What's something you started and never finished? | Có gì bạn bắt đầu mà chưa bao giờ xong?
- learning guitar, 3 chords | học guitar, được 3 hợp âm
- An online course. I watched one video. | Một khoá học online. Mình xem một video.
- A diary. I wrote every day for about a week. | Nhật ký. Mình viết mỗi ngày được khoảng một tuần.
@ any: Still counts as experience. | Vẫn tính là kinh nghiệm. / I'd put it on my CV. | Tôi thì ghi vào hồ sơ xin việc.
> Pick a tiny goal for tomorrow. | Chọn một mục tiêu bé xíu cho ngày mai đi. / So small it's embarrassing. | Nhỏ tới mức ngại nói.
- drink one glass of water | uống một ly nước
- Read two pages before bed. | Đọc hai trang trước khi ngủ.
- I'll write three sentences in English. | Mình sẽ viết ba câu tiếng Anh.
@ any: Approved. | Duyệt. / If you do more, that's extra. | Làm hơn thì là thưởng thêm. / If you don't, we start again. | Không làm được thì mình bắt đầu lại.

# smart-home tech 2
> I bought a smart lamp. | Tôi mua cái đèn thông minh. / It doesn't listen to me. | Nó không nghe lời tôi. / It turned on at 3 am. | Nó bật lúc 3 giờ sáng.
- it's haunted | nó bị ma ám rồi #laugh
- Did you set a timer by mistake? | Bạn có lỡ hẹn giờ không? #ask
- That's why I prefer a normal switch. | Vì vậy mình thích công tắc thường hơn. #simple
@ laugh: I said "off" very politely. | Tôi nói "tắt" rất lịch sự. / To a ghost. | Với con ma.
@ ask: I set it for 3 pm. | Tôi hẹn 3 giờ chiều. / In theory. | Trên lý thuyết.
@ simple: A switch never judged me. | Công tắc chưa bao giờ phán xét tôi.
@ any: We're not friends, me and the lamp. | Tôi với cái đèn không phải bạn.
> What gadget do you really use every day? | Món đồ công nghệ nào bạn thật sự dùng mỗi ngày?
- headphones, 24/7 | tai nghe, 24/7
- My rice cooker. It never lets me down. | Nồi cơm điện. Nó không bao giờ làm mình thất vọng.
- My watch, mostly to check the time. | Đồng hồ, chủ yếu để xem giờ.
@ any: A loyal machine. | Một cỗ máy trung thành. / Unlike some lamps. | Không như vài cái đèn.
> Help me return this lamp. | Giúp tôi trả cái đèn này đi. / I'm at the store. | Tôi đang ở cửa hàng.
- hi, this doesn't work, can I return it? | chào, cái này không chạy, mình trả được không?
- I bought this last week, and it isn't working properly. | Mình mua tuần trước, mà nó hoạt động không đúng.
- I'd like to return this, please. Here's my receipt. | Mình muốn trả món này ạ. Đây là hoá đơn.
@ any: "Refund or exchange?" | "Hoàn tiền hay đổi hàng?" / Refund. | Hoàn tiền. / I'm going back to candles. | Tôi quay lại dùng nến.
`);
