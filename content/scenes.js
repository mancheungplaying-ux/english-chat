// Bối cảnh Phản ứng. Cách viết: xem parseScenes trong beats/parse.js
import { parseScenes } from './beats/parse.js';
export const scenes = parseScenes(`
# w-late-report work 2
? Báo cáo của bạn trễ một ngày.
= Sếp
> Hi, I haven't received the report yet. Is everything okay? | Chào em, anh chưa nhận được báo cáo. Mọi việc ổn chứ?
- Sorry, it's almost done! You'll have it by 3. | Em xin lỗi, gần xong rồi ạ! Trước 3 giờ em gửi.
- I'm sorry for the delay. I'll send it by 3 pm today. | Em xin lỗi vì trễ. Em sẽ gửi trước 3 giờ chiều nay.
- I apologize for the delay. I needed to check some numbers, and you'll have it by 3 pm. | Em xin lỗi vì chậm trễ. Em cần kiểm tra vài số liệu, 3 giờ chiều anh sẽ có ạ.
! Xin lỗi một lần rồi đưa mốc giờ cụ thể. "Soon" dễ làm người ta hỏi lại.

# w-friday-6pm work 2
? Chiều thứ Sáu, bạn sắp về thì có tin.
= Đồng nghiệp
> Hey, could you stay a bit and help me finish this? | Ê, bạn ở lại chút giúp mình làm nốt được không?
- Ah I can't today, sorry! Monday? | À hôm nay mình không được, xin lỗi nha! Thứ Hai nhé?
- Sorry, I have plans tonight. I can help first thing Monday. | Xin lỗi, tối nay mình có hẹn. Sáng thứ Hai mình giúp ngay.
- I'm afraid I need to leave on time today, but I could look at it on Monday morning. | Hôm nay mình phải về đúng giờ, nhưng sáng thứ Hai mình xem được.
! Không cần kể lý do dài. "I have plans" là đủ, kể cả khi kế hoạch là nằm nghỉ.

# w-new-idea work 2
? Một nhân viên trẻ nhắn riêng cho bạn.
= Nhân viên
> I have an idea for the project, but I'm not sure it's good. | Em có một ý cho dự án, mà em không chắc có hay không.
- Ooh tell me! | Ồ kể nghe đi!
- I'd love to hear it. Do you have ten minutes this afternoon? | Mình muốn nghe lắm. Chiều nay em rảnh mười phút không?
- Thank you for sharing. Please write down the main points, and we'll go through them together. | Cảm ơn em đã chia sẻ. Em ghi vài ý chính rồi mình cùng xem nhé.
! Khuyến khích trước, đánh giá sau. Nói "maybe later" lúc này dễ làm người ta không dám nói nữa.

# w-sick work 1
? Sáng dậy bạn bị sốt. Bạn cần báo nghỉ.
= Sếp
> Good morning! Are you joining the 9 am call? | Chào buổi sáng! Em vào cuộc gọi 9 giờ chứ?
- Morning, I'm sick today. Can I take the day off? | Chào anh, hôm nay em bệnh. Em xin nghỉ được không ạ?
- I have a fever, so I need to take a sick day. | Em bị sốt nên hôm nay em xin nghỉ bệnh.
- I'm not feeling well and need to rest today. Lan can join the call for me. | Em không khoẻ, hôm nay cần nghỉ. Lan có thể vào họp thay em ạ.
! "Sick day" là ngày nghỉ bệnh. Không cần tả triệu chứng chi tiết.

# w-wrong-invoice work 3
? Khách phát hiện hoá đơn tính sai.
= Khách hàng
> This invoice is wrong. You charged us twice. | Hoá đơn này sai rồi. Bên bạn tính tiền hai lần.
- So sorry! Checking it now. | Xin lỗi bạn! Mình kiểm tra ngay.
- I'm sorry about that. I'll check it and send a new one today. | Mình xin lỗi. Mình sẽ kiểm tra và gửi hoá đơn mới trong hôm nay.
- Thank you for pointing this out. I apologize for the mistake, and I'll send a corrected invoice within the hour. | Cảm ơn bạn đã báo. Mình xin lỗi vì sai sót, và sẽ gửi hoá đơn đúng trong vòng một tiếng.
! Với khách, "point out" nghe nhẹ hơn "complain". Đừng viết "you complained".

# w-praise work 1
? Bạn vừa trình bày xong một buổi họp.
= Sếp
> Great presentation today! | Bài trình bày hôm nay hay lắm!
- Thanks! I was so nervous haha | Cảm ơn anh! Em run lắm haha
- Thank you! The team helped me a lot. | Cảm ơn anh! Cả nhóm giúp em nhiều lắm.
- Thank you, I really appreciate it. I'm glad it was useful. | Cảm ơn anh, em rất trân trọng. Mừng là nó có ích.
! Cứ nhận lời khen. "No, it was bad" nghe như bạn không tin người khen.

# w-group-task work 2
? Trong nhóm chat, cần người ghi biên bản và ai cũng im.
= Nhóm dự án
> Can someone take notes in tomorrow's meeting? | Mai họp có ai ghi biên bản được không?
- I can do it! | Mình làm cho!
- I'll take notes this time. Can we take turns after that? | Lần này mình ghi. Sau đó mình luân phiên nhé?
- I'm happy to do it tomorrow. Perhaps we could set up a rotation. | Mai mình làm được. Hay là mình lập lịch xoay vòng luôn nhé.
! "Take turns" là luân phiên. Nhận việc kèm đề nghị công bằng thì không thành người ghi mãi.

# w-confused work 2
? Sếp giao việc nhưng bạn chưa hiểu rõ.
= Sếp
> Please make the slides more dynamic. | Em làm slide sinh động hơn nhé.
- Sure! More dynamic how? | Dạ! Sinh động kiểu nào ạ?
- Sure. Do you mean more pictures or fewer words? | Dạ. Ý anh là thêm hình hay bớt chữ ạ?
- Of course. Could you show me an example of what you have in mind? | Dạ được. Anh cho em xem một ví dụ đúng ý anh được không ạ?
! Hỏi bằng hai lựa chọn giúp người ta dễ trả lời hơn "I don't understand".

# w-quit work 3
? Một người trong nhóm báo tin buồn.
= Nhân viên
> I wanted to tell you first. I got another job offer. | Em muốn báo anh/chị trước. Em nhận được lời mời làm việc khác.
- Wow, congrats! Sad for us tho | Wow, chúc mừng em! Mà buồn cho nhóm mình
- Thank you for telling me first. Congratulations! Can we talk today? | Cảm ơn em đã báo mình trước. Chúc mừng em! Hôm nay mình nói chuyện nhé?
- I'm happy for you, and we'll miss you. When would your last day be? | Mình mừng cho em, và cả nhóm sẽ nhớ em. Ngày cuối của em là khi nào?
! Chúc mừng trước, bàn giao sau. Đừng hỏi ngay "Why?" với giọng trách.

# w-not-my-job work 3
? Phòng khác nhờ việc không thuộc phần bạn.
= Đồng nghiệp phòng khác
> Can you update the website by tomorrow? | Mai bạn cập nhật xong website được không?
- That's not me, try Nam! | Không phải mình đâu, bạn hỏi Nam nhé!
- I don't handle the website. Nam can help you with that. | Mình không phụ trách website. Nam giúp bạn được đó.
- That's outside my area, but I can put you in touch with the right person. | Việc đó ngoài phần của mình, nhưng mình có thể nối bạn với đúng người.
! "That's not my job" nghe gắt. Chỉ người đúng thì vẫn từ chối mà có ích.

# d-late daily 1
? Bạn hẹn 6 giờ, giờ 6 giờ 10 và bạn còn đang ở nhà.
= Bạn thân
> I'm here! Where are you? | Tới rồi nè! Đâu rồi?
- omg sorry, 20 min!! | trời xin lỗi, 20 phút nữa!!
- I'm so sorry, I'm running late. I'll be there in 20 minutes. | Xin lỗi nha, mình trễ rồi. 20 phút nữa tới.
- I'm really sorry. Please order first, and dinner's on me. | Xin lỗi thật lòng. Cậu gọi món trước đi, bữa này mình mời.
! "On my way" nghĩa là đang đi rồi. Còn ở nhà mà nói vậy thì bạn bè biết hết.

# d-bad-day daily 1
? Bạn thân nhắn lúc 10 giờ tối.
= Bạn thân
> today was the worst day ever | hôm nay là ngày tệ nhất luôn
- nooo what happened?? | khônggg chuyện gì vậy??
- I'm sorry. Do you want to talk about it? | Thương ghê. Cậu muốn kể không?
- That sounds really hard. I'm here if you want to talk, or just want company. | Nghe khó khăn quá. Mình ở đây nếu cậu muốn kể, hoặc chỉ cần có người bên cạnh.
! Hỏi trước khi khuyên. "At least..." lúc này dễ làm người ta thấy bị coi nhẹ.

# d-invite daily 1
? Một người bạn mới quen rủ bạn.
= Bạn mới quen
> A few of us are getting dinner on Friday. Want to come? | Thứ Sáu tụi mình đi ăn tối. Bạn đi không?
- I'm in! What time? | Đi chứ! Mấy giờ?
- Sounds fun! Where are you going? | Nghe vui đó! Đi chỗ nào vậy?
- Thank you for inviting me. I'd love to join you. | Cảm ơn đã rủ mình. Mình rất muốn đi cùng.
! "I'm in" là "tính mình một suất". "I'm down" cũng vậy, không phải đang buồn.

# d-decline daily 2
? Bạn được mời tiệc sinh nhật, nhưng bạn cần nghỉ ngơi.
= Đồng nghiệp
> You're coming to my party on Saturday, right? | Thứ Bảy bạn tới tiệc của mình chứ?
- Can't make it, but happy birthday!! | Mình không tới được, nhưng chúc mừng sinh nhật nha!!
- I'm sorry, I can't make it this time. Let's get lunch next week! | Xin lỗi, lần này mình không tới được. Tuần sau đi ăn trưa nhé!
- Thank you so much for inviting me. Unfortunately, I can't be there, but I hope it's a wonderful night. | Cảm ơn đã mời mình. Tiếc là mình không tới được, chúc bạn một đêm thật vui.
! "I can't make it" là "không tới được". Đề nghị dịp khác thì lời từ chối ấm hơn.

# d-wrong-number daily 1
? Số lạ nhắn cho bạn.
= Số lạ
> Hi Linda, are we still meeting at 5? | Chào Linda, 5 giờ mình vẫn gặp nhau chứ?
- wrong number, sorry! | nhầm số rồi, xin lỗi nha!
- Sorry, I think you have the wrong number. | Xin lỗi, hình như bạn nhầm số rồi.
- I'm not Linda, but I hope you find her before 5. | Mình không phải Linda, nhưng chúc bạn tìm được cô ấy trước 5 giờ.
! Trả lời ngắn rồi thôi. Nếu người lạ cứ bắt chuyện tiếp, hãy cẩn thận vì đó là một kiểu lừa đảo.

# d-congrats daily 1
? Bạn cũ báo tin vui.
= Bạn cũ
> I passed my exam!!! | Mình thi đậu rồi!!!
- YESSS I knew it! | YEAHH biết ngay mà!
- Congratulations! You worked so hard for this. | Chúc mừng! Cậu đã cố gắng nhiều lắm.
- That's wonderful news. I'm so proud of you. | Tin tuyệt quá. Mình tự hào về cậu.
! "Congratulations" luôn có "s" ở cuối. Nhắn thân thì viết "congrats".

# d-borrow daily 2
? Bạn cần mượn xe máy của hàng xóm một buổi.
= Hàng xóm
> Hi! What's up? | Chào! Có gì không bạn?
- could I borrow your bike for an hour? | cho mình mượn xe một tiếng được không?
- Could I borrow your motorbike this afternoon? I'll fill up the tank. | Chiều nay mình mượn xe máy được không? Mình sẽ đổ đầy xăng.
- I have a small favor to ask. Would it be okay if I borrowed your motorbike for a couple of hours? | Mình nhờ chút việc nhỏ. Mình mượn xe máy vài tiếng được không ạ?
! "Borrow" là mượn về, "lend" là cho mượn. "Can you borrow me" là sai.

# d-gossip daily 3
? Bạn bè đang nói xấu một người trong nhóm và hỏi bạn.
= Nhóm bạn
> Don't you think she's annoying? | Cậu không thấy cổ phiền hả?
- eh, I kinda like her | hmm, mình thấy cổ cũng được mà
- I haven't had any problems with her, honestly. | Thật lòng mình chưa có vấn đề gì với cổ.
- I'd rather not talk about her when she isn't here. | Mình không muốn nói về cổ khi cổ không có ở đây.
! "I'd rather not" là cách từ chối nhẹ mà rõ, dùng được trong rất nhiều chuyện.

# d-package daily 1
? Người giao hàng nhắn khi bạn không ở nhà.
= Người giao hàng
> Hello, I'm at your door with a package. | Chào bạn, mình đang ở trước cửa, có hàng cho bạn.
- not home, pls leave it by the door | mình không có nhà, bạn để trước cửa giúp nha
- I'm not home right now. Could you leave it with the neighbor? | Giờ mình không có nhà. Bạn gửi hàng xóm giúp được không?
- Sorry, I'm out at the moment. Would it be possible to deliver it after 6? | Xin lỗi, mình đang ở ngoài. Bạn giao sau 6 giờ được không?
! "Leave it with..." là gửi cho ai giữ giúp. "Leave it at..." là để ở chỗ nào.

# d-forgot-bday daily 2
? Hôm nay bạn mới nhớ hôm qua là sinh nhật bạn thân.
= Bạn thân
> guess who turned a year older yesterday | đoán xem hôm qua ai thêm một tuổi
- NOOO I'm the worst. happy bday!! | KHÔNGGG mình tệ quá. chúc mừng sinh nhật!!
- I'm so sorry I missed it! Happy belated birthday! | Xin lỗi mình quên mất! Chúc mừng sinh nhật muộn nha!
- I feel terrible for forgetting. Let me take you out for dinner this week. | Mình thấy tệ quá vì đã quên. Tuần này để mình mời cậu ăn tối nhé.
! "Happy belated birthday" là lời chúc sinh nhật muộn.

# t-taxi travel 1
? Bạn lên taxi ở nước ngoài.
= Tài xế
> Hi there, where to? | Chào bạn, đi đâu đây?
- City center, please! | Trung tâm thành phố ạ!
- To the Central Hotel, please. How long will it take? | Tới khách sạn Central ạ. Đi mất bao lâu?
- Could you take me to this address, please? | Bạn chở mình tới địa chỉ này được không ạ?
! "Where to?" là cách nói gọn của "Where are you going?".

# t-reserve travel 1
? Bạn gọi đặt bàn cho 4 người, 7 giờ tối.
= Nhà hàng
> Good evening, how can I help you? | Xin chào, mình giúp gì được ạ?
- Hi, table for 4 at 7? | Chào bạn, bàn 4 người lúc 7 giờ được không?
- Hi, I'd like to book a table for four at seven tonight. | Chào bạn, mình muốn đặt bàn bốn người lúc bảy giờ tối nay.
- Good evening. Do you have a table for four at seven, by the window if possible? | Chào bạn. Bảy giờ còn bàn cho bốn người không ạ, gần cửa sổ thì tốt?
! "A table for four" là bàn cho bốn người. Không nói "a four-people table".

# t-allergy travel 2
? Phục vụ giới thiệu món có tôm. Bạn dị ứng tôm.
= Phục vụ
> Our special today is shrimp curry. | Món đặc biệt hôm nay là cà ri tôm ạ.
- ooh I'm allergic to shrimp. anything else? | ồ mình dị ứng tôm. có món khác không?
- I'm allergic to shrimp. What else do you recommend? | Mình dị ứng tôm. Bạn gợi ý món khác được không?
- Unfortunately, I'm allergic to shellfish. Could you make it without shrimp? | Tiếc quá, mình dị ứng hải sản có vỏ. Làm món đó không tôm được không ạ?
! Với dị ứng nặng, nói rõ "I'm allergic", đừng chỉ nói "I don't like it".

# t-lost-bag travel 2
? Hành lý không ra ở băng chuyền.
= Quầy hỗ trợ sân bay
> Hello, how can I help? | Chào bạn, mình giúp gì được?
- My bag didn't come out | Hành lý của mình không ra
- My suitcase didn't arrive. It's black, with a red tag. | Vali của mình chưa tới. Nó màu đen, có thẻ đỏ.
- I'd like to report a missing suitcase. Here is my baggage tag. | Mình muốn báo mất vali. Đây là cuống thẻ hành lý ạ.
! Giữ lại cuống thẻ hành lý ("baggage tag"), họ sẽ hỏi đầu tiên.

# t-photo travel 1
? Bạn muốn nhờ người lạ chụp giúp một tấm ảnh.
= Du khách
> Hi! Do you need something? | Chào! Bạn cần gì không?
- could you take a pic of us? | chụp giúp tụi mình tấm hình được không?
- Could you take a photo of us, please? | Bạn chụp giúp tụi mình một tấm được không?
- Excuse me, would you mind taking a photo of us? | Xin lỗi, bạn có phiền chụp giúp tụi mình không ạ?
! "Would you mind...?" mà đồng ý thì họ trả lời "Not at all", nghĩa là không phiền.

# t-no-wifi travel 1
? Wifi khách sạn không vào được.
= Lễ tân
> Front desk, good evening. | Lễ tân xin nghe.
- hi, the wifi's not working | chào bạn, wifi không vào được
- Hi, I can't connect to the Wi-Fi. What's the password? | Chào bạn, mình không vào được wifi. Mật khẩu là gì ạ?
- Good evening. I'm having trouble with the Wi-Fi in room 305. Could someone help me? | Chào bạn. Phòng 305 không vào được wifi. Có ai giúp mình được không ạ?
! "I'm having trouble with..." dùng được cho mọi thứ bị hỏng hoặc khó dùng.

# t-taste travel 2
? Chủ nhà nấu món bạn không thích lắm, và hỏi bạn.
= Chủ nhà
> So, how is it? | Sao, ăn được không?
- it's interesting! never had this before | lạ ghê! mình chưa ăn bao giờ
- It's different from what I'm used to, but thank you for cooking! | Khác với món mình quen, nhưng cảm ơn bạn đã nấu!
- Thank you for making this. The soup is my favorite part. | Cảm ơn bạn đã nấu. Mình thích nhất món súp.
! Khen thật một phần, thay vì nói dối cả món. Người Anh hay dùng "interesting" khi không thích lắm.

# t-late-checkout travel 2
? 11 giờ phải trả phòng, chuyến bay của bạn 6 giờ tối.
= Lễ tân
> Checkout is at 11. Is everything all right? | 11 giờ trả phòng ạ. Mọi thứ ổn chứ ạ?
- any chance I can stay till 1? | cho mình ở tới 1 giờ được không?
- Could I check out at one? My flight isn't until six. | Một giờ mình trả phòng được không? Sáu giờ mình mới bay.
- Would a late checkout be possible? If not, could I leave my luggage here? | Mình trả phòng muộn được không ạ? Nếu không, mình gửi hành lý ở đây nhé?
! "Late checkout" là trả phòng muộn. Có thể mất phí nên hỏi thêm "Is there an extra charge?".

# t-queue travel 2
? Có người chen ngang khi bạn đang xếp hàng.
= Người chen hàng
> Oh, is this the line? | Ủa, đây là hàng hả?
- yep, it starts back there :) | đúng rồi, bắt đầu ở đằng sau kia :)
- Yes, the end of the line is over there. | Vâng, cuối hàng ở đằng kia ạ.
- Excuse me, I think we were here first. The line starts back there. | Xin lỗi, hình như tụi mình tới trước. Hàng bắt đầu ở đằng kia ạ.
! Người Mỹ nói "line", người Anh nói "queue". Cả hai đều là hàng người.

# t-recommend travel 1
? Khách nước ngoài hỏi bạn trong quán cà phê.
= Khách du lịch
> Excuse me, what should I try here? | Xin lỗi, mình nên thử gì ở đây?
- iced milk coffee, trust me | cà phê sữa đá, tin mình đi
- Try the iced milk coffee. It's strong but sweet. | Bạn thử cà phê sữa đá đi. Đậm mà ngọt.
- If you like coffee, I'd recommend the iced milk coffee. It's a local favorite. | Nếu bạn thích cà phê, mình gợi ý cà phê sữa đá. Người ở đây rất chuộng.
! Sau "recommend" là danh từ hoặc V-ing: "I recommend trying it", không phải "recommend you to try".

# g-invite game 1
? Bạn đang mệt mà bạn bè rủ chơi.
= Bạn chơi game
> we need one more, get on!! | thiếu một người, vô đi!!
- ok ONE game | ok MỘT trận thôi
- I'm a bit tired, but I can play one. | Mình hơi mệt, nhưng chơi một trận được.
- Not tonight, I need some sleep. Save me a spot tomorrow! | Tối nay không được, mình cần ngủ. Mai chừa mình một chỗ nha!
! "Get on" là vào game. "Save me a spot" là chừa cho mình một chỗ.

# g-lost game 1
? Bạn vừa đi sai một nước làm cả đội thua.
= Đồng đội
> what happened there lol | gì vậy trời haha
- my bad, I panicked | lỗi mình, mình hoảng quá
- Sorry, that was my mistake. I'll play safer next time. | Xin lỗi, đó là lỗi của mình. Lần sau mình chơi an toàn hơn.
- I misread the situation. Let's try a different plan. | Mình đọc sai tình huống. Mình thử cách khác nhé.
! "My bad" là nhận lỗi nhỏ với bạn bè. Lỗi công việc thì dùng "That was my mistake".

# g-newbie game 1
? Một người bạn mới bắt đầu chơi và xin lời khuyên.
= Bạn mới chơi
> I keep dying, any tips? | Mình chết hoài, có mẹo gì không?
- stay behind me lol | đứng sau lưng mình haha
- Don't rush. Watch the map and stay close to the team. | Đừng vội. Để ý bản đồ và đi sát đội.
- Everyone starts like that. Pick one character and learn it well first. | Ai cũng bắt đầu vậy. Chọn một nhân vật rồi tập cho quen trước đã.
! Đưa một hai mẹo thôi. Mười mẹo cùng lúc thì không ai nhớ.

# g-afk game 1
? Giữa trận, người nhà gọi bạn ra ăn cơm.
= Đồng đội
> why did you stop moving | sao đứng im vậy
- brb, dinner!! | quay lại liền, ăn cơm!!
- Sorry, I have to go for a minute. Family stuff. | Xin lỗi, mình phải đi một chút. Việc nhà.
- I'm really sorry, but I have to leave. Good luck with the rest of the game. | Mình xin lỗi, nhưng mình phải đi. Chúc mọi người chơi tốt phần còn lại.
! "afk" là rời bàn phím. "stuff" ghép sau danh từ để nói chung chung: work stuff, family stuff.

# g-compliment game 1
? Người lạ khen bạn sau trận đấu.
= Người chơi lạ
> you carried us, thank you! | bạn gánh cả đội, cảm ơn nha!
- haha team effort, gg | haha công cả đội, gg
- Thanks! You played really well too. | Cảm ơn! Bạn chơi cũng hay lắm.
- That's kind of you to say. It was a great team. | Bạn nói vậy tử tế quá. Cả đội chơi rất tốt.
! "Carry" trong game là gánh đội. "Team effort" là công sức cả nhóm, dùng ở chỗ làm cũng được.

# g-cheater game 2
? Có người bảo bạn gian lận vì bạn chơi hay.
= Đối thủ
> no way, you're cheating | không thể nào, bạn hack
- thanks, best compliment ever | cảm ơn, lời khen tuyệt nhất
- I'm not. I just practice a lot. | Không đâu. Mình tập nhiều thôi.
- I promise I'm not. We can play again if you like. | Mình cam đoan là không. Nếu bạn muốn, mình chơi lại.
! Đùa một câu rồi thôi thường tốt hơn cãi qua cãi lại.

# g-money game 2
? Bạn thân khoe vừa nạp rất nhiều tiền vào game.
= Bạn thân
> don't be mad but I spent my food money | đừng giận nha mà mình xài tiền ăn rồi
- bro. are you eating with me this week | trời ơi. tuần này qua ăn với mình hả
- Oh no. Do you have enough for this week? | Trời. Tuần này cậu có đủ tiền không?
- I'm not mad, just worried. Do you want help setting a limit? | Mình không giận, chỉ lo thôi. Cậu muốn mình giúp đặt giới hạn không?
! Hỏi thăm trước khi dạy bảo. Người ta đã tự biết lỗi rồi.

# g-spoil game 1
? Bạn bè sắp kể cái kết của game bạn đang chơi.
= Bạn cùng lớp cũ
> omg did you get to the part where she | trời cậu chơi tới đoạn cổ... chưa
- STOP no spoilers | DỪNG đừng tiết lộ
- Wait! I'm not there yet. Don't tell me! | Khoan! Mình chưa tới đó. Đừng nói!
- Please don't spoil it. I'm really enjoying the story. | Đừng tiết lộ nha. Mình đang rất mê cốt truyện.
! "Spoiler" là danh từ, "spoil" là động từ: "Don't spoil it for me!"

# g-reschedule game 1
? Bạn hẹn chơi 9 giờ tối nhưng còn việc.
= Bạn chơi game
> 9 pm right? I'm ready | 9 giờ đúng không? sẵn sàng rồi nè
- can we do 10? work stuff | 10 giờ được không? vướng việc
- I'm still working. Could we start at 10 instead? | Mình còn đang làm. Mình bắt đầu 10 giờ được không?
- I'm sorry, something came up at work. Is it okay if we play tomorrow? | Xin lỗi, công việc có chuyện đột xuất. Mai mình chơi được không?
! "Something came up" là "có việc đột xuất", nói được với cả bạn lẫn đồng nghiệp.

# g-review game 2
? Bạn hỏi mua game và người bán hỏi bạn thích gì.
= Nhân viên cửa hàng
> What kind of games do you like? | Bạn thích thể loại game nào?
- something chill, no zombies | cái gì chill, không zombie
- I like games with a good story and nice music. | Mình thích game cốt truyện hay và nhạc hay.
- I'm looking for something relaxing that I can play in short sessions. | Mình tìm game thư giãn, chơi được từng lúc ngắn.
! "Something + tính từ": something fun, something relaxing. Không nói "a something".

# p-sick-pet pet 2
? Bạn bè nhắn báo mèo của họ đang ốm.
= Bạn thân
> we're at the vet, I'm so scared | tụi mình đang ở bác sĩ thú y, mình sợ quá
- oh no, I'm here. what did they say? | ôi, mình đây. bác sĩ nói sao?
- I'm so sorry. Do you want me to come? | Thương quá. Cậu muốn mình tới không?
- I know how much she means to you. Keep me posted, and I'm here if you need anything. | Mình biết bé quan trọng với cậu thế nào. Có gì báo mình, cần gì mình ở đây.
! "Keep me posted" là "có tin gì báo mình nhé", ấm áp mà không thúc ép.

# p-walk pet 1
? Người lạ trong công viên khen chó của bạn.
= Người đi dạo
> Aw, so cute! Can I pet him? | Aw, cưng quá! Mình vuốt bé được không?
- sure, he loves people! | được chứ, bé thích người lắm!
- Yes, but let him smell your hand first. | Được, nhưng để bé ngửi tay bạn trước nhé.
- Thank you for asking. He's a little shy, so please go slowly. | Cảm ơn bạn đã hỏi. Bé hơi nhát, bạn từ từ nha.
! "Pet" vừa là thú cưng vừa là động từ "vuốt ve": "Can I pet your dog?"

# p-no pet 2
? Bạn được nhờ trông chó một tuần nhưng bạn không thể.
= Hàng xóm
> Could you watch my dog next week? | Tuần sau bạn trông chó giúp mình được không?
- ah I can't, I'm away! | à không được rồi, mình đi vắng!
- I'm sorry, I can't next week. Have you tried the pet hotel nearby? | Xin lỗi, tuần sau mình không được. Bạn thử khách sạn thú cưng gần đây chưa?
- I'd love to help, but I won't be able to give him enough time. | Mình muốn giúp lắm, nhưng mình không có đủ thời gian cho bé.
! "Watch my dog" là trông giúp, không phải ngồi nhìn.

# p-hair pet 1
? Bạn đi làm, áo đen dính đầy lông mèo.
= Đồng nghiệp
> Is that cat hair on your shirt? | Áo bạn dính lông mèo hả?
- it's part of my style | phong cách của mình đó
- Yes! It's impossible to stay clean with a cat. | Đúng rồi! Nuôi mèo thì không thể sạch được.
- Oh, thank you for telling me. Do you happen to have any tape? | Ồ, cảm ơn bạn đã báo. Bạn có sẵn băng keo không?
! "Do you happen to have...?" là hỏi "có tình cờ có... không", lịch sự hơn "Do you have".

# p-goodbye pet 3
? Thú cưng của một người bạn vừa mất.
= Bạn thân
> she's gone. it's so quiet here | bé đi rồi. nhà im ắng quá
- I'm so sorry. she was so loved | thương cậu quá. bé được yêu thương nhiều lắm
- I'm so sorry. Do you want some company tonight? | Mình rất tiếc. Tối nay cậu cần người ở cạnh không?
- I'm so sorry for your loss. She had a wonderful life with you. | Chia buồn với cậu. Bé đã có một cuộc đời tuyệt vời bên cậu.
! Đừng nói "You can get another one." Chỉ cần nhắc bé đã được yêu thương.

# p-allergy pet 1
? Bạn tới nhà người khác chơi, họ có mèo và bạn dị ứng.
= Chủ nhà
> Come in! I hope you like cats. | Vào đi! Mong là bạn thích mèo.
- love them, but they make me sneeze | thích lắm, mà mình hay hắt hơi
- I do, but I'm a little allergic. Can we sit outside? | Có, nhưng mình hơi dị ứng. Mình ngồi ngoài được không?
- She's lovely. I should mention that I'm allergic, so I might need some fresh air. | Bé dễ thương quá. Mình báo trước là mình dị ứng, chắc cần chút không khí thoáng.
! "I should mention that..." là cách báo trước một điều hơi ngại nói.

# p-noise pet 2
? Hàng xóm than chó nhà bạn sủa ban đêm.
= Hàng xóm
> Your dog was barking until midnight again. | Chó nhà bạn lại sủa tới nửa đêm.
- so sorry! I'll keep him inside | xin lỗi nha! mình sẽ cho bé vô nhà
- I'm really sorry. I'll keep him inside at night. | Mình rất xin lỗi. Ban đêm mình sẽ cho bé ở trong nhà.
- I apologize for the noise. We're training him, and please tell me if it happens again. | Xin lỗi vì ồn. Mình đang tập cho bé, nếu còn xảy ra bạn cứ báo mình nhé.
! Đưa ra việc sẽ làm thì hàng xóm yên tâm hơn là chỉ xin lỗi.

# p-photo pet 1
? Bạn thân gửi ảnh cún con mới nhận nuôi.
= Bạn thân
> meet my new baby 🐶 | giới thiệu em bé mới nè
- I'M CRYING look at that face | KHÓC MẤT nhìn cái mặt kìa
- She's adorable! What's her name? | Bé cưng quá! Tên gì vậy?
- Congratulations! She looks so happy with you. When can I meet her? | Chúc mừng! Bé trông hạnh phúc ghê. Khi nào mình gặp được?
! Nhiều người gọi thú cưng là "he" hoặc "she", ít khi gọi là "it".

# p-advice pet 2
? Bạn bè muốn mua mèo làm quà bất ngờ cho mẹ.
= Bạn cũ
> I'm getting my mom a kitten as a surprise! | Mình tính tặng mẹ một bé mèo con bất ngờ!
- cute, but does she want one? | cưng đó, mà mẹ có muốn không?
- Maybe ask her first. A cat is a big responsibility. | Chắc nên hỏi mẹ trước. Nuôi mèo là trách nhiệm lớn đó.
- It's a sweet idea, but it might be better to let her choose. | Ý tưởng dễ thương, nhưng để mẹ tự chọn chắc hay hơn.
! "It might be better to..." là góp ý nhẹ, không làm người ta thấy bị chê.

# p-lost pet 2
? Bạn thấy tờ thông báo tìm mèo, và bạn vừa gặp con mèo đó.
= Chủ của mèo
> Hello? Who is this? | A lô? Ai vậy ạ?
- hi! I think I saw your cat | chào bạn! hình như mình thấy mèo của bạn
- Hi, I saw your poster. I think your cat is near the bakery. | Chào bạn, mình thấy tờ thông báo. Hình như mèo của bạn ở gần tiệm bánh.
- Hello, I'm calling about your missing cat. I saw one just like him a few minutes ago. | Chào bạn, mình gọi về bé mèo đi lạc. Vài phút trước mình thấy một bé y hệt.
! "I'm calling about..." là cách mở đầu cuộc gọi gọn và rõ.

# l-first-date love 1
? Bạn vừa đi hẹn hò lần đầu về và rất vui.
= Người vừa gặp
> I had a really nice time tonight :) | Tối nay mình vui lắm :)
- me too! same time next week? | mình cũng vậy! tuần sau tiếp nha?
- Me too! I'd love to see you again. | Mình cũng vậy! Mình muốn gặp lại bạn.
- I really enjoyed talking with you. Did you get home safely? | Mình rất thích nói chuyện với bạn. Bạn về nhà an toàn chưa?
! "I had a nice time" là vui vẻ, dễ chịu. "Have fun" thì sôi nổi hơn.

# l-not-interested love 2
? Người bạn hẹn hôm qua muốn gặp lại, nhưng bạn không có cảm giác.
= Người vừa gặp
> So when can I see you again? | Vậy khi nào mình gặp lại nhau?
- you're really nice, but I didn't feel a spark | bạn dễ thương lắm, mà mình không thấy rung động
- It was nice to meet you, but I don't think we're a match. | Rất vui được gặp bạn, nhưng mình nghĩ tụi mình không hợp.
- I enjoyed meeting you, but I don't see this going further. I wish you all the best. | Mình vui vì được gặp bạn, nhưng mình không muốn đi xa hơn. Chúc bạn mọi điều tốt đẹp.
! "Spark" là cảm giác rung động. Nói rõ sớm tử tế hơn im lặng biến mất ("ghosting").

# l-jealous love 3
? Người yêu nhắn khi bạn đi chơi với đồng nghiệp và quên trả lời.
= Người yêu
> you've been quiet all night. are you ok? | cả tối em im lặng. em ổn không?
- sorry babe, just saw this! all good | xin lỗi nha, giờ mới thấy! ổn hết
- Sorry, I was out with my team and didn't check my phone. | Xin lỗi, em đi với nhóm nên không xem điện thoại.
- I'm sorry I worried you. Next time I'll let you know I'm out. | Xin lỗi vì làm anh/chị lo. Lần sau em sẽ báo là em ra ngoài.
! Người ta hỏi "are you ok?" vì lo. Đáp phần lo lắng trước, giải thích sau.

# l-miss love 1
? Người yêu đang đi công tác xa.
= Người yêu
> this hotel bed is too big without you | giường khách sạn rộng quá khi không có em
- come home alreadyyy | về lẹ điii
- I miss you too. Only two more days! | Em cũng nhớ anh/chị. Còn hai ngày nữa thôi!
- It's too quiet here as well. I can't wait to see you on Friday. | Ở đây cũng im ắng quá. Em mong tới thứ Sáu để gặp.
! "I can't wait to..." là rất mong, không phải "không thể chờ".

# l-friend-coming-out love 3
? Một người bạn kể với bạn điều quan trọng.
= Bạn thân
> I've never told anyone this, but I like girls. | Mình chưa từng kể ai, nhưng mình thích con gái.
- thank you for telling me. love you | cảm ơn cậu đã kể mình. thương cậu
- Thank you for trusting me. Nothing changes between us. | Cảm ơn cậu đã tin mình. Giữa tụi mình không có gì thay đổi.
- I'm honored that you told me. How are you feeling? I'm always on your side. | Mình trân trọng việc cậu kể. Cậu đang thấy thế nào? Mình luôn ở phía cậu.
! Đừng kể lại cho ai khác khi bạn mình chưa đồng ý.

# l-novel-rec love 1
? Trong nhóm đọc truyện, có người xin gợi ý.
= Nhóm đọc truyện
> looking for a sweet story with two female leads, any recs? | tìm truyện ngọt có hai nữ chính, ai gợi ý không?
- ooh do you like slow burn? | ồ bạn thích kiểu yêu chậm không?
- I know a few! Do you prefer school or office settings? | Mình biết vài truyện! Bạn thích bối cảnh trường học hay văn phòng?
- I'd be happy to share my list. Is there anything you'd like to avoid? | Mình sẵn lòng gửi danh sách. Có gì bạn muốn tránh không?
! "Recs" là viết gọn của "recommendations". "Female lead" là nữ chính.

# l-argue love 2
? Bạn vừa cãi nhau với người yêu và cần thời gian.
= Người yêu
> can we talk about it now? | mình nói chuyện bây giờ được không?
- give me an hour, ok? | cho em một tiếng nha?
- I need a little time to calm down. Can we talk tonight? | Em cần chút thời gian bình tĩnh lại. Tối nay mình nói được không?
- I do want to talk about this, just not while I'm upset. Let's talk after dinner. | Em muốn nói chuyện này, nhưng không phải lúc đang buồn. Ăn tối xong mình nói nhé.
! Hẹn giờ cụ thể để người kia không nghĩ bạn đang tránh né.

# l-wedding love 1
? Bạn thân báo tin sắp cưới.
= Bạn thân
> she said YES!!! | cổ ĐỒNG Ý rồi!!!
- AAAAA congrats!! tell me everything | AAAAA chúc mừng!! kể hết coi
- Congratulations! I'm so happy for you both! | Chúc mừng! Mừng cho hai cậu quá!
- What wonderful news. I wish you both a lifetime of happiness. | Tin tuyệt vời quá. Chúc hai cậu hạnh phúc trọn đời.
! "I'm happy for you" là mừng cho ai. Nhớ chữ "for".

# l-ex love 3
? Người yêu cũ nhắn sau một năm im lặng.
= Người yêu cũ
> hey stranger. how have you been? | chào người lạ. dạo này sao rồi?
- I'm good, hope you are too | mình ổn, mong là bạn cũng vậy
- I'm doing well, thanks. I hope things are good with you. | Mình ổn, cảm ơn. Mong mọi việc của bạn cũng tốt.
- I've been well, but I'd prefer not to keep in touch. Take care. | Mình ổn, nhưng mình không muốn giữ liên lạc. Giữ sức khoẻ nhé.
! Không hỏi ngược lại là cách khép cuộc trò chuyện một cách lịch sự.

# l-celeb love 2
? Bạn bè chê thể loại truyện bạn thích.
= Đồng nghiệp
> You still read romance novels? | Bạn vẫn đọc tiểu thuyết tình cảm hả?
- yep, and I'm happy lol | ừ, và mình thấy vui haha
- I do! They help me relax after work. | Có chứ! Đọc xong mình thư giãn sau giờ làm.
- Yes, and some of them are beautifully written. You should try one. | Vâng, và có nhiều truyện viết rất hay. Bạn thử một quyển xem.
! Không cần biện minh. Trả lời vui vẻ, tự tin thì câu chuyện nhẹ hẳn.

# j-real gem 2
? Bạn hỏi mua một viên đá ở cửa hàng và muốn chắc là thật.
= Người bán
> This one is a natural sapphire. | Viên này là sapphire tự nhiên ạ.
- nice, got a certificate? | đẹp đó, có giấy kiểm định không?
- It's beautiful. Does it come with a certificate? | Đẹp quá. Nó có kèm giấy kiểm định không?
- May I see the lab report, please? I'd also like to know if it has been treated. | Cho mình xem giấy kiểm định được không ạ? Mình cũng muốn biết đá đã qua xử lý chưa.
! "Treated" là đã xử lý, ví dụ nung nhiệt. Hỏi câu này cho thấy bạn hiểu về đá.

# j-resize gem 1
? Chiếc nhẫn bạn mua hơi rộng.
= Tiệm trang sức
> Hello! How does the ring fit? | Chào bạn! Nhẫn đeo vừa không ạ?
- it's a bit loose | hơi rộng ạ
- It's a little too big. Can you make it smaller? | Nó hơi rộng. Bên bạn thu nhỏ được không?
- It's slightly loose. How much would it cost to have it resized? | Nó hơi lỏng. Chỉnh lại cỡ thì hết bao nhiêu ạ?
! "Resize" là chỉnh cỡ nhẫn. "Loose" là rộng, "tight" là chật.

# j-gift-reveal gem 1
? Người bạn thương tặng bạn một chiếc hộp nhỏ.
= Người thương
> open it :) | mở ra đi :)
- omg it's so pretty, I love it | trời đẹp quá, mê luôn
- It's beautiful! You remembered I like blue. | Đẹp quá! Anh/chị nhớ em thích màu xanh.
- I don't know what to say. It's perfect, thank you. | Em không biết nói gì. Hoàn hảo lắm, cảm ơn.
! "You remembered..." chạm lòng hơn khen món quà, vì nó khen sự để tâm.

# j-price gem 2
? Người bán đưa giá cao hơn bạn dự tính.
= Người bán
> For you, a special price: 900. | Riêng bạn, giá đặc biệt: 900.
- oof, that's more than I planned | ui, hơn mức mình tính rồi
- That's over my budget. Could you do 750? | Vượt ngân sách của mình rồi. 750 được không?
- I appreciate the offer, but my limit is 750. Is there anything you can do? | Cảm ơn bạn, nhưng mức tối đa của mình là 750. Bạn giúp được gì không?
! "Is there anything you can do?" để người bán tự đề nghị, đỡ căng hơn đòi giảm.

# j-friend-ring gem 1
? Bạn thân khoe nhẫn mới.
= Bạn thân
> LOOK at my hand | NHÌN tay mình nè
- the SPARKLE omg | LẤP LÁNH quá trời ơi
- It's gorgeous! It really suits you. | Đẹp quá! Hợp với cậu lắm.
- What a beautiful ring. Is there a story behind it? | Nhẫn đẹp quá. Có câu chuyện gì phía sau không?
! "It suits you" là hợp với bạn (về phong cách). "It fits you" là vừa cỡ.

# j-lost gem 2
? Bạn mượn bông tai của bạn mình và làm mất một chiếc.
= Bạn thân
> hey, can I get my earrings back for Saturday? | ê, thứ Bảy cho mình xin lại bông tai nha?
- omg I lost one, I'm so sorry | trời mình làm mất một chiếc rồi, xin lỗi nha
- I'm so sorry. I lost one of them, and I want to replace it. | Mình rất xin lỗi. Mình làm mất một chiếc, và mình muốn đền.
- I have to be honest with you. I lost one, and I'd like to buy you a new pair. | Mình phải nói thật. Mình làm mất một chiếc, và mình muốn mua đôi mới cho cậu.
! Nói ngay, nhận lỗi, rồi đề nghị cách sửa. Để tới thứ Bảy mới nói thì tệ hơn nhiều.

# j-online gem 2
? Bạn hỏi thêm trước khi mua dây chuyền trên mạng.
= Shop online
> Hi! Yes, this necklace is still available. | Chào bạn! Sợi này vẫn còn ạ.
- cool, can you send a video? | hay quá, gửi video được không?
- Great. Could you send a video in natural light? | Tốt quá. Bạn gửi video dưới ánh sáng tự nhiên được không?
- Thank you. What is it made of, and what is your return policy? | Cảm ơn bạn. Nó làm bằng chất liệu gì, và chính sách đổi trả thế nào ạ?
! Xin video và hỏi "return policy" (chính sách đổi trả) trước khi chuyển tiền.

# j-repair gem 1
? Dây chuyền bị đứt, bạn mang ra tiệm.
= Thợ kim hoàn
> Hi, what can I do for you? | Chào bạn, mình giúp gì được?
- my necklace broke :( can you fix it? | dây chuyền mình đứt rồi :( sửa được không?
- The chain broke. Can you repair it, and how long will it take? | Dây bị đứt. Bạn sửa được không, và mất bao lâu?
- I'd like to have this necklace repaired. It has sentimental value, so please be careful. | Mình muốn sửa sợi dây này. Nó có giá trị kỷ niệm, bạn cẩn thận giúp mình nhé.
! "Sentimental value" là giá trị kỷ niệm. "Have something repaired" là nhờ người khác sửa.

# j-explain gem 2
? Bạn mình hỏi vì sao bạn mê đá quý.
= Bạn thân
> it's just a rock, no? | nó chỉ là cục đá thôi mà?
- a very pretty rock, excuse you | cục đá rất đẹp nha
- Yes, but it took millions of years to become that pretty. | Đúng, nhưng mất hàng triệu năm mới đẹp vậy đó.
- For me, it's about the colors and the stories people attach to them. | Với mình, đó là màu sắc và những câu chuyện người ta gắn vào.
! "Excuse you" nói đùa để phản đối. Nói với người lạ thì thành hỗn.

# j-borrow gem 2
? Em họ muốn mượn chiếc nhẫn của bà mà bạn rất quý.
= Em họ
> can I wear grandma's ring to the party? | cho em đeo nhẫn của bà đi tiệc nha?
- not that one, but you can pick any other! | chiếc đó thì không, còn lại chọn thoải mái!
- I'm sorry, that one stays with me. You can borrow my gold one. | Xin lỗi, chiếc đó chị/anh giữ. Em mượn chiếc vàng được đó.
- It means a lot to me, so I don't lend it out. I hope you understand. | Nó rất ý nghĩa với chị/anh nên không cho mượn. Mong em hiểu.
! Từ chối món này, mời món khác. Rõ ràng mà vẫn ấm.

# k-frozen tech 1
? Bạn đang họp trực tuyến thì hình bị đứng.
= Đồng nghiệp
> We can't hear you, I think you froze. | Tụi mình không nghe bạn, hình như bị đứng hình.
- oops, better now? | ối, giờ ổn hơn chưa?
- Sorry, my connection is bad. Can you hear me now? | Xin lỗi, mạng mình yếu. Giờ nghe được không?
- I apologize, my internet is unstable. I'll turn off my camera and try again. | Xin lỗi, mạng mình chập chờn. Mình tắt camera rồi thử lại nhé.
! "You froze" là bạn bị đứng hình. "You're breaking up" là tiếng bị ngắt quãng.

# k-muted tech 1
? Đồng nghiệp đang nói mà quên bật micro.
= Đồng nghiệp
> (talking, but there is no sound) | (đang nói, nhưng không có tiếng)
- you're on mute! | bạn đang tắt tiếng!
- Sorry, I think you're on mute. | Xin lỗi, hình như bạn đang tắt tiếng.
- Excuse me, we can't hear you. Could you check your microphone? | Xin lỗi, tụi mình không nghe được. Bạn kiểm tra micro giúp nhé?
! "On mute" là đang tắt tiếng. Câu này đi họp ngày nào cũng gặp.

# k-ai-work tech 3
? Sếp hỏi bạn có dùng AI để viết báo cáo không.
= Sếp
> Did you write this with AI? | Em viết cái này bằng AI hả?
- partly! I checked everything tho | một phần ạ! mà em kiểm tra hết rồi
- I used it for the first draft, and then I checked the numbers myself. | Em dùng để viết nháp đầu, rồi tự kiểm tra số liệu.
- I used AI to organize my notes, but the analysis is mine. I'm happy to walk you through it. | Em dùng AI để sắp xếp ghi chú, còn phân tích là của em. Em có thể trình bày lại ạ.
! Nói thật phần nào dùng AI, phần nào của mình. "Walk you through it" là giải thích từng bước.

# k-help-mom tech 1
? Mẹ của bạn mình (người nước ngoài) không gửi được ảnh.
= Mẹ của bạn
> The phone is broken. The photos won't go. | Điện thoại hư rồi. Hình không gửi được.
- try turning wifi off and on? | cô thử tắt wifi rồi bật lại xem ạ?
- It might be the internet. Can you check if the Wi-Fi is on? | Chắc do mạng ạ. Cô xem wifi có bật không ạ?
- Don't worry, it's probably not broken. Let's check the connection together. | Cô đừng lo, chắc không hư đâu ạ. Mình cùng xem mạng nha cô.
! Trấn an trước, hướng dẫn từng bước sau. Đừng nói "It's easy" vì với người ta nó không dễ.

# k-gym tech 1
? Nhân viên phòng gym mời bạn đăng ký một năm.
= Nhân viên phòng gym
> The yearly plan is the best deal! | Gói một năm là hời nhất ạ!
- can I just try one month? | mình thử một tháng thôi được không?
- I'd like to start with one month first. | Mình muốn bắt đầu một tháng trước.
- That sounds good, but I'd prefer a monthly plan. Can I cancel anytime? | Nghe hay đó, nhưng mình thích gói tháng hơn. Mình huỷ lúc nào cũng được chứ ạ?
! "Can I cancel anytime?" là câu nên hỏi trước khi đăng ký bất cứ gói nào.

# k-movie tech 1
? Bạn bè rủ xem phim kinh dị. Bạn sợ ma.
= Bạn thân
> horror movie tonight? 👻 | tối nay phim kinh dị nha?
- only if you walk me home | đi nếu cậu đưa mình về
- I'm not good with scary movies. How about a comedy? | Mình không xem được phim ma. Phim hài được không?
- Horror isn't really my thing, but I'd love to see something else with you. | Phim kinh dị không hợp gu mình, nhưng mình muốn xem phim khác với cậu.
! "I'm not good with..." là không chịu được, không quen với thứ gì đó.

# k-doctor tech 2
? Bạn đi khám ở phòng khám nói tiếng Anh.
= Bác sĩ
> So, what brings you in today? | Hôm nay bạn đến khám vì gì?
- my neck really hurts | cổ mình đau lắm
- I've had neck pain for about a week. | Mình bị đau cổ khoảng một tuần rồi.
- I've been having headaches and neck pain, especially after long hours at the computer. | Mình hay đau đầu và đau cổ, nhất là sau khi ngồi máy tính lâu.
! Dùng "I've had... for a week" cho chuyện kéo dài tới giờ. "I have pain since a week" là sai.

# k-scam tech 2
? Có người tự xưng ngân hàng xin mã OTP của bạn.
= Số lạ
> This is your bank. Please send us the code you just received. | Đây là ngân hàng. Vui lòng gửi mã bạn vừa nhận.
- nope, bye | không, chào
- I don't share codes. I'll call the bank myself. | Mình không đưa mã cho ai. Mình sẽ tự gọi ngân hàng.
- I'm not comfortable sharing that. I'll contact my bank directly. | Mình không tiện chia sẻ. Mình sẽ liên hệ trực tiếp với ngân hàng.
! Ngân hàng thật không xin mã OTP. Bạn không cần lịch sự với kẻ lừa đảo, cúp máy cũng được.

# k-screen tech 2
? Bạn thân cứ xem điện thoại khi đang ăn cùng bạn.
= Bạn thân
> sorry what did you say? | xin lỗi cậu nói gì?
- phone down, food up lol | bỏ điện thoại xuống, ăn đi haha
- Can we put our phones away while we eat? | Mình cất điện thoại lúc ăn nha?
- I miss talking to you. Could we have a phone-free dinner? | Mình nhớ những lúc nói chuyện với cậu. Tối nay ăn không điện thoại nha?
! Dùng "we" thay cho "you" thì nghe như rủ nhau, không phải trách.

# k-quit-habit tech 2
? Bạn đang giảm đường, đồng nghiệp mời bánh.
= Đồng nghiệp
> I made cookies! Take two! | Mình làm bánh quy nè! Lấy hai cái đi!
- one. ONE. thank you | một. MỘT thôi. cảm ơn
- They look amazing! I'll just have one, thanks. | Nhìn ngon quá! Mình ăn một cái thôi, cảm ơn nha.
- They smell wonderful, but I'm cutting down on sugar. Could I take one for later? | Thơm quá, nhưng mình đang bớt đường. Mình lấy một cái để dành được không?
! "Cut down on" là bớt, giảm. "Cut out" là bỏ hẳn.
`);
