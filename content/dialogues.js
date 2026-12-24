// Đoạn Xem A & B. Cách viết: xem parseDialogues trong beats/parse.js
import { parseDialogues } from './beats/parse.js';
export const dialogues = parseDialogues(`
# ab-sick-day work 1 Xin nghỉ bệnh
? A thức dậy thấy không khoẻ, nhắn cho sếp B.
= Nhân viên | Sếp
A Good morning! I'm not feeling well today. | Chào buổi sáng! Hôm nay em không khoẻ.
B Oh no. What's going on? | Ôi. Em bị sao vậy?
A I have a fever and a bad headache. | Em bị sốt và đau đầu lắm.
B Sorry to hear that. Take the day off and rest. | Nghe thương quá. Em nghỉ hôm nay đi.
A Thank you. Lan can take my 10 am call. | Cảm ơn anh/chị. Lan có thể thay em cuộc gọi 10 giờ.
B Perfect. Don't check your email today, okay? | Tốt quá. Hôm nay đừng xem email nha?
A Haha okay, I promise. | Haha dạ, em hứa.
B Feel better soon! | Mau khoẻ nha!

# ab-move-deadline work 2 Xin dời hạn
? A quản lý dự án. B phụ trách phần thiết kế.
= Quản lý | Thiết kế
A Hey, how's the design coming along? | Chào, thiết kế tới đâu rồi?
B Honestly, I'm a bit behind. | Thật ra mình hơi trễ.
A Okay, thanks for telling me. How far behind? | Ok, cảm ơn đã báo. Trễ cỡ nào?
B About two days. The client changed the logo again. | Khoảng hai ngày. Khách lại đổi logo.
A Ugh, again? What can you give me by Friday? | Haizz, lại nữa hả? Tới thứ Sáu bạn đưa mình được gì?
B The home page and the menu. The rest by Tuesday. | Trang chủ và menu. Phần còn lại thứ Ba.
A That works. I'll let the client know. | Vậy được. Mình sẽ báo khách.
B Thank you. I owe you one. | Cảm ơn nha. Mình nợ bạn một lần.
A Just keep me posted if anything changes. | Có gì thay đổi cứ báo mình nhé.
B Will do! | Mình sẽ báo!

# ab-feedback work 3 Góp ý nhẹ nhàng
? A là trưởng nhóm, B là nhân viên hay gửi bài vội.
= Trưởng nhóm | Nhân viên
A Do you have a minute? It's nothing scary. | Em rảnh chút không? Không có gì đáng sợ đâu.
B Sure, what's up? | Dạ, có gì vậy ạ?
A First, your last report was really clear. | Trước hết, báo cáo vừa rồi của em rất rõ.
B Oh, thank you! | Ồ, em cảm ơn!
A I also noticed a few wrong numbers in the table. | Mình cũng thấy vài số sai trong bảng.
B Oh no, I'm sorry. I was in a hurry. | Ôi, em xin lỗi. Lúc đó em vội quá.
A It happens. Would an extra day help? | Chuyện thường mà. Thêm một ngày có giúp được em không?
B Yes, a lot. I'd have time to check it. | Dạ có, nhiều lắm. Em sẽ có giờ kiểm tra.
A Then let's do that from now on. | Vậy từ giờ mình làm vậy nhé.
B Thank you for understanding. | Cảm ơn anh/chị đã thông cảm.

# ab-new-coworker work 1 Ngày đầu đi làm
? B là người mới. A ngồi bàn bên cạnh.
= Đồng nghiệp cũ | Người mới
A Hi! You must be the new designer. | Chào! Chắc bạn là thiết kế mới.
B Yes, hi! It's my first day. | Đúng rồi, chào bạn! Hôm nay là ngày đầu của mình.
A Welcome! How's it going so far? | Chào mừng! Tới giờ sao rồi?
B Good, but I can't find the printer. | Ổn, mà mình không tìm thấy máy in.
A Haha, nobody can. It's behind the kitchen. | Haha, ai cũng vậy. Nó ở sau bếp.
B Behind the kitchen? Why? | Sau bếp hả? Sao vậy?
A Great question. Do you want to grab lunch later? | Câu hỏi hay. Lát đi ăn trưa không?
B I'd love that. Thank you! | Mình thích lắm. Cảm ơn bạn!
A Cool. I'll come get you at 12. | Ok. 12 giờ mình qua gọi.

# ab-cancel daily 2 Huỷ hẹn mà không áy náy
? A và B hẹn ăn tối, nhưng A mệt quá.
= Người huỷ hẹn | Bạn thân
A hey, are you already on your way? | ê, cậu đi chưa?
B not yet, why? | chưa, sao vậy?
A I'm so tired I can't move | mình mệt tới mức không nhúc nhích nổi
B haha honestly, same | haha thật ra mình cũng vậy
A wait, really? | khoan, thật hả?
B yes, I was hoping you'd cancel | ừ, mình đang mong cậu huỷ
A omg I love you. next Friday? | trời thương cậu ghê. thứ Sáu tuần sau nha?
B deal. now go lie down | chốt. giờ đi nằm đi
A already in bed lol | nằm trên giường rồi haha

# ab-small-talk daily 1 Bắt chuyện trong thang máy
? A và B ở cùng toà nhà nhưng chưa từng nói chuyện.
= Hàng xóm tầng 5 | Hàng xóm tầng 8
A Hi! Which floor? | Chào bạn! Tầng mấy?
B Eight, please. Thanks! | Tầng tám ạ. Cảm ơn nha!
A Sure. Crazy rain today, right? | Được chứ. Hôm nay mưa ghê ha?
B I know! My shoes are completely wet. | Đúng luôn! Giày mình ướt hết rồi.
A Mine too. Did you just move in? | Mình cũng vậy. Bạn mới chuyển tới hả?
B Yes, last week. I'm Mai, by the way. | Ừ, tuần trước. À mình là Mai.
A Nice to meet you! I'm Huy, from the fifth floor. | Rất vui được gặp bạn! Mình là Huy, tầng năm.
B Nice to meet you too. See you around! | Mình cũng vậy. Hẹn gặp lại nha!

# ab-lend-money daily 3 Nhắc nợ bạn thân
? Hai tháng trước B mượn tiền A và quên trả.
= Người cho mượn | Người mượn
A Hey, this is a bit awkward to ask. | Này, hỏi cái này hơi ngại.
B Uh oh. What is it? | Ủa. Chuyện gì vậy?
A Do you remember the money from two months ago? | Cậu nhớ khoản tiền hai tháng trước không?
B Oh my god. I totally forgot! | Trời ơi. Mình quên sạch luôn!
A It's okay. I figured you did. | Không sao. Mình cũng đoán là cậu quên.
B I'm so embarrassed. Can I send it tonight? | Ngại quá đi. Tối nay mình chuyển được không?
A Tonight is great. Thank you. | Tối nay thì tốt quá. Cảm ơn cậu.
B Please just tell me next time, okay? | Lần sau cứ nói mình liền nha?
A Deal. And coffee's still on you. | Chốt. Mà cà phê vẫn là cậu mời đó.
B Haha, fair enough. | Haha, cũng phải.

# ab-hotel-checkin travel 1 Nhận phòng khách sạn
? A vừa tới khách sạn. B là lễ tân.
= Khách | Lễ tân
A Hi, I'd like to check in, please. | Chào bạn, mình muốn nhận phòng.
B Welcome! Can I have your name and passport? | Chào mừng quý khách! Cho mình xin tên và hộ chiếu ạ?
A Sure. The booking is under Tran. | Đây ạ. Đặt phòng theo họ Trần.
B Thank you. Two nights, one double bed, right? | Cảm ơn bạn. Hai đêm, một giường đôi, đúng không ạ?
A Yes. Is breakfast included? | Đúng rồi. Có bao gồm bữa sáng không?
B It is, from 6:30 to 10 on the second floor. | Dạ có, từ 6 giờ 30 đến 10 giờ ở tầng hai.
A Great. Could I have a quiet room? | Tốt quá. Cho mình phòng yên tĩnh được không?
B Of course. Here's your key, room 712. | Dạ được. Chìa khoá của bạn đây, phòng 712.
A Thank you so much. | Cảm ơn bạn nhiều.
B Enjoy your stay! | Chúc bạn có kỳ nghỉ vui vẻ!

# ab-restaurant travel 1 Gọi món
? A là khách, B là phục vụ.
= Khách | Phục vụ
B Hi, are you ready to order? | Chào bạn, bạn gọi món chưa ạ?
A Almost. What's good here? | Gần xong rồi. Ở đây món gì ngon?
B The grilled fish is very popular. | Cá nướng được nhiều người gọi lắm ạ.
A Is it spicy? | Có cay không?
B A little, but we can make it mild. | Hơi cay, nhưng bên mình làm ít cay được.
A Then I'll have that, not too spicy, please. | Vậy cho mình món đó, đừng cay quá nha.
B Sure. Anything to drink? | Dạ. Bạn uống gì không ạ?
A Just water, thanks. And no peanuts, please. | Nước lọc thôi, cảm ơn. Và không đậu phộng nhé.
B Got it. No peanuts at all. | Dạ rồi. Hoàn toàn không đậu phộng.

# ab-trip-plan travel 2 Lên kế hoạch đi chơi
? A thích kế hoạch rõ ràng, B thích tới đâu hay tới đó.
= Người lên kế hoạch | Người thoải mái
A ok I made a spreadsheet for the trip | ok mình làm bảng tính cho chuyến đi rồi
B of course you did lol | biết ngay mà haha
A day 1: beach at 9, museum at 11 | ngày 1: biển lúc 9 giờ, bảo tàng lúc 11 giờ
B NINE? on holiday? | CHÍN GIỜ? đang đi chơi mà?
A fine, 10. but we need to book the boat | thôi được, 10 giờ. nhưng phải đặt thuyền
B ok you do boats, I do food | ok cậu lo thuyền, mình lo đồ ăn
A what does "do food" mean | "lo đồ ăn" nghĩa là sao
B I walk around until something smells good | mình đi loanh quanh tới khi thấy mùi thơm
A that's not a plan | đó đâu phải kế hoạch
B it's never failed me | chưa bao giờ sai nha
A ok deal. evenings are yours | ok chốt. buổi tối là của cậu

# ab-ranked game 1 Một trận nữa thôi
? 11 giờ đêm, A và B vừa thua ba trận.
= Người muốn chơi tiếp | Người buồn ngủ
A one more?? | thêm trận nữa??
B you said that an hour ago | cậu nói câu đó cách đây một tiếng rồi
A but we were SO close | mà suýt thắng RỒI
B I have a meeting at 8 | 8 giờ mình có họp
A ok ok. just one, 20 minutes | ok ok. một trận thôi, 20 phút
B if we lose, we sleep | thua là đi ngủ
A and if we win? | còn thắng thì sao?
B we also sleep lol | cũng đi ngủ haha
A you're no fun. let's go | cậu chán ghê. vô thôi

# ab-new-player game 2 Dạy bạn chơi game
? A rủ B chơi game lần đầu.
= Người chơi lâu | Người mới
A ok, so your job is to keep us alive | ok, việc của cậu là giữ cho tụi mình sống
B that sounds like a lot of pressure | nghe áp lực ghê
A don't worry, just press the green button | đừng lo, cứ bấm nút xanh lá
B like this? | như vầy hả?
A yes! you just healed a tree | đúng! cậu vừa hồi máu cho cái cây
B is that good? | vậy tốt không?
A the tree is very happy | cái cây vui lắm
B I'm so bad at this | mình dở quá
A you're learning. try standing closer to me | cậu đang học mà. đứng gần mình hơn thử xem
B oh! I got it! | ồ! được rồi!
A see? you're a natural | thấy chưa? có năng khiếu đó

# ab-vet pet 2 Đưa mèo đi khám
? A là chủ mèo, B là bác sĩ thú y.
= Chủ mèo | Bác sĩ thú y
B Hi! What brings Momo in today? | Chào bạn! Hôm nay Momo bị sao ạ?
A She hasn't eaten much since yesterday. | Từ hôm qua tới giờ bé ăn ít lắm.
B Is she drinking water? | Bé có uống nước không?
A A little. She also sleeps all day. | Một chút. Bé còn ngủ cả ngày nữa.
B Did she eat anything unusual? | Bé có ăn gì lạ không?
A Maybe a piece of ribbon. I'm not sure. | Có thể là một mẩu ruy băng. Mình không chắc.
B Good to know. Let's take an X-ray. | May mà bạn nói. Mình chụp X-quang nhé.
A Is it serious? | Có nghiêm trọng không ạ?
B We'll know soon. You did the right thing by coming. | Sắp biết rồi. Bạn đưa bé tới là đúng lắm.
A Thank you. Please take good care of her. | Cảm ơn bác sĩ. Nhờ bác sĩ chăm bé giúp mình.

# ab-pet-sit pet 1 Nhờ trông mèo
? A sắp đi xa ba ngày và nhờ B trông mèo.
= Chủ mèo | Người trông mèo
A are you free this weekend? | cuối tuần này cậu rảnh không?
B depends. what do you need? haha | tuỳ. cậu cần gì? haha
A could you watch my cat for three days? | cậu trông mèo giúp mình ba ngày được không?
B YES. easiest yes of my life | ĐƯỢC. câu đồng ý dễ nhất đời mình
A he eats twice a day, and he will lie about it | nó ăn ngày hai bữa, và nó sẽ nói dối vụ đó
B lie how? | nói dối sao?
A he acts like he's never been fed | nó diễn như chưa từng được ăn
B haha noted. anything else? | haha ghi nhận. còn gì nữa không?
A keep the bathroom door closed. trust me | nhớ đóng cửa nhà tắm. tin mình đi
B ok now I'm curious | ok giờ mình tò mò rồi

# ab-first-text love 1 Tin nhắn đầu tiên
? A và B (hai cô gái) gặp nhau ở nhóm đọc sách. A nhắn trước.
= Linh | Vy
A hi, it's Linh from book club :) | chào, mình là Linh ở nhóm đọc sách :)
B hi Linh! I was hoping you'd text | chào Linh! mình cứ mong bạn nhắn
A really? I almost didn't | thật hả? suýt nữa mình không nhắn
B why not? | sao vậy?
A I wrote five versions of "hi" | mình viết năm kiểu "chào" lận
B haha which one is this? | haha đây là kiểu số mấy?
A number six. the simple one | số sáu. kiểu đơn giản
B I like the simple one | mình thích kiểu đơn giản
A so, coffee this weekend? | vậy cuối tuần đi cà phê không?
B only if you tell me what you thought of the ending | đi nếu bạn kể mình nghe bạn nghĩ gì về cái kết

# ab-make-up love 2 Làm lành sau khi cãi nhau
? A và B là một đôi, vừa cãi nhau vì chuyện nhỏ.
= Người nhắn trước | Người còn buồn
A are you still upset? | em còn buồn không?
B a little | một chút
A I shouldn't have said that. I'm sorry | chị không nên nói vậy. chị xin lỗi
B it's not what you said, it's how you said it | không phải điều chị nói, mà là cách chị nói
A you're right. I was stressed, but that's no excuse | em nói đúng. chị đang căng thẳng, nhưng đó không phải lý do
B thank you for saying that | cảm ơn chị đã nói vậy
A can I make it up to you? | cho chị bù lại nha?
B maybe. does it involve noodles? | có thể. trong đó có mì không?
A two bowls, extra egg | hai tô, thêm trứng
B okay, come home | được rồi, về nhà đi

# ab-buy-ring gem 2 Mua nhẫn
? A tìm nhẫn tặng bản thân. B là người bán.
= Khách | Người bán
B Hi, are you looking for something special? | Chào bạn, bạn tìm mẫu nào đặc biệt không ạ?
A Yes, a ring for myself. I just got promoted. | Có, một chiếc nhẫn cho mình. Mình vừa được thăng chức.
B Congratulations! Do you have a stone in mind? | Chúc mừng bạn! Bạn đã nghĩ tới loại đá nào chưa ạ?
A Sapphire, maybe. Something simple. | Chắc là sapphire. Kiểu đơn giản thôi.
B This one is half a carat, with a gold band. | Chiếc này nửa carat, vòng vàng ạ.
A Oh, it's lovely. Can I try it on? | Ồ, đẹp quá. Mình đeo thử được không?
B Of course. How does it feel? | Dạ được. Bạn thấy sao ạ?
A Perfect. Does it come with a certificate? | Vừa đẹp. Có kèm giấy kiểm định không?
B Yes, and free cleaning for one year. | Dạ có, và được làm sạch miễn phí một năm.
A Then I'll take it. I've earned this. | Vậy mình lấy. Mình xứng đáng mà.

# ab-lab-diamond gem 3 Kim cương tự nhiên hay nuôi?
? A và B là bạn thân, đang bàn về kim cương.
= Thích loại nuôi | Thích loại tự nhiên
A would you buy a lab-grown diamond? | cậu có mua kim cương nuôi không?
B hmm, I don't think so. you? | hừm, chắc không. còn cậu?
A totally. it's still a real diamond | có chứ. nó vẫn là kim cương thật mà
B true, but the natural one has a story | đúng, nhưng loại tự nhiên có câu chuyện
A the story costs a lot extra lol | câu chuyện đó tốn thêm nhiều lắm haha
B haha fair point | haha nói đúng
A for the same money I'd get a bigger one | cùng số tiền mình mua được viên to hơn
B I guess it depends on what you care about | chắc tuỳ mình quan tâm điều gì
A exactly. there's no wrong answer | chính xác. không có đáp án sai
B except buying one without a certificate | trừ mua viên không có giấy kiểm định
A okay, that one is wrong | ok, vụ đó thì sai thật

# ab-help-desk tech 2 Gọi hỗ trợ kỹ thuật
? Laptop của A không vào được mạng. B là nhân viên kỹ thuật.
= Nhân viên | Kỹ thuật
A Hi, my laptop won't connect to the internet. | Chào bạn, laptop mình không vào mạng được.
B Okay. When did it start? | Ok. Bị từ khi nào vậy?
A This morning, right after an update. | Sáng nay, ngay sau khi cập nhật.
B Have you tried restarting it? | Bạn khởi động lại chưa?
A Yes, twice. | Rồi, hai lần.
B Do you see the Wi-Fi symbol at the top? | Bạn có thấy biểu tượng wifi ở phía trên không?
A Yes, but it has a line through it. | Có, mà nó có một gạch chéo.
B That means it's turned off. Try clicking on it. | Vậy là nó đang tắt. Bạn thử bấm vào xem.
A Oh. It works now. I feel silly. | Ồ. Chạy rồi. Thấy mình ngốc ghê.
B Don't worry, it happens every day. | Đừng lo, ngày nào cũng có người bị.

# ab-healthy tech 1 Rủ nhau đi bộ
? A muốn vận động nhiều hơn, rủ đồng nghiệp B.
= Người rủ | Người lười
A Do you want to walk with me after lunch? | Ăn trưa xong đi bộ với mình không?
B Walk where? | Đi đâu?
A Nowhere. Just walk. | Không đâu cả. Đi thôi.
B That sounds suspicious. | Nghe đáng ngờ ghê.
A It's only 15 minutes. It helps me think. | Có 15 phút thôi. Nó giúp mình suy nghĩ.
B Is there coffee at the end? | Cuối đường có cà phê không?
A There can be. | Có thể có.
B Okay, I'm in. | Ok, mình đi.
A Great. Every day this week? | Tuyệt. Tuần này ngày nào cũng đi nha?
B Let's start with today. | Bắt đầu từ hôm nay đã.
`);
