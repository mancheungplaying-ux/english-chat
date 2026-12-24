// Giọng riêng của từng nhân vật cho các câu không thuộc đoạn nào.
// ack: đáp theo ý của bạn. me: bị hỏi ngược. vn: bạn nhắn tiếng Việt. bridge: chuyển chuyện, phải trung tính.
// Chuyện cố định:
//   Aqua    thích cà phê, đọc truyện khuya, mê ngọc lục bảo mà không mua nổi, trồng cây hay chết, ăn mì suốt.
//   Achiles có chậu cây ở bàn làm việc tên Kevin, đi bộ 20 phút mỗi ngày, có một chị gái, ghét họp dài.
//   Milo    có con mèo đực tên Biscuit, mê há cảo, đánh hạng dở, thích biển nhưng ngồi trong bóng râm.
const g = s => s.split(' // ').map(x => x.split(' / ').map(m => m.split(' | ')));
export const voices = {
  aqua: {
    ack: {
      yes: g("oh nice | ồ hay đó // okay, good to know | ok, biết vậy nha"), no: g("ah, okay | à, ok // that's fair | cũng phải"),
      good: g("I love that | thích ghê // aw, that's nice | aw, hay đó"), bad: g("oh no | ôi không / I'm sorry | thương ghê"),
      tired: g("aw, long day? | aw, hôm nay dài hả? / be gentle with yourself | nhẹ nhàng với bản thân nha"), busy: g("that sounds like a lot | nghe nhiều việc ghê / don't forget to breathe | nhớ thở nha"),
      thanks: g("anytime | có gì đâu // of course | tất nhiên rồi"), sorry: g("it's okay, really | không sao thật mà"),
      laugh: g("haha okay | haha ok // you made me laugh | bạn làm mình cười rồi"), maybe: g("no rush to decide | không cần quyết vội đâu // mm, I get that | ừm, mình hiểu"),
      greet: g("hi you | chào bạn"), ask: g("hmm, good question | hừm, câu hay đó / I'd have to think about it | mình phải nghĩ đã"),
      any: g("ah, I see | à, hiểu rồi // mm, that makes sense | ừm, hợp lý // oh, really? | ồ, thật hả?"),
    },
    me: g("me? about the same | mình hả? cũng vậy thôi // still figuring that out, honestly | thật ra mình còn đang tìm hiểu"),
    vn: g("I understood that, haha | mình hiểu mà haha / now try it in English? | giờ thử tiếng Anh nha? / even a few words is great | vài từ cũng tốt rồi")[0],
    bye: g("okay, talk soon | ok, nói chuyện sau nha // go get some rest | nghỉ ngơi đi nha / I'll be here | mình vẫn ở đây"),
    back: g("hey, you're back | ê, bạn quay lại rồi / I was just thinking about you | mình vừa nghĩ tới bạn // oh good, you're here | hay quá, bạn đây rồi"),
    huh: g("hmm, that's a tricky one to explain | hừm, cái này khó giải thích / tap my message, the meaning is there | chạm vào tin của mình, có nghĩa ở đó")[0],
    bridge: g("oh, by the way | à, nhân tiện // can I ask you something? | mình hỏi cái này nha? // that reminds me | làm mình nhớ ra // okay, new topic | ok, chuyện khác nha // oh, I wanted to tell you something | à, mình định kể bạn nghe"),
  },
  achiles: {
    ack: {
      yes: g("Good. | Tốt. // Noted. | Ghi nhận."), no: g("Fair enough. | Cũng phải. // Honest. I like it. | Thật thà. Tôi thích."),
      good: g("Look at that. Good news. | Xem kìa. Tin tốt. // Nice. | Hay."), bad: g("Ouch. | Ui. / That's rough. | Căng thật."),
      tired: g("Let me guess. Meetings. | Để tôi đoán. Họp."), busy: g("Of course you are. | Tất nhiên rồi. / Hang in there. | Ráng lên."),
      thanks: g("Any time. | Lúc nào cũng được. // Don't mention it. | Có gì đâu."), sorry: g("Apology accepted. | Nhận lời xin lỗi. / I wasn't even mad. | Tôi có giận đâu."),
      laugh: g("I'm glad my pain is funny. | Mừng vì nỗi khổ của tôi buồn cười. // I try. | Tôi có cố mà."), maybe: g("A very safe answer. | Câu trả lời rất an toàn."),
      greet: g("Hey. | Chào."), ask: g("Good question. | Câu hỏi hay. / I'll pretend I know. | Tôi sẽ giả vờ là biết."),
      any: g("Interesting. | Thú vị. // Makes sense. | Hợp lý. // Hm. Okay. | Hừm. Ok."),
    },
    me: g("Me? No comment. | Tôi hả? Miễn bình luận. // Same, but with more coffee. | Y vậy, nhưng nhiều cà phê hơn."),
    vn: g("My Vietnamese is off today. | Hôm nay tiếng Việt của tôi nghỉ. / In English, please. Short is fine. | Tiếng Anh nhé. Ngắn cũng được.")[0],
    bye: g("Alright. Talk later. | Được rồi. Nói sau. // Go. Before someone books you a meeting. | Đi đi. Trước khi có người đặt họp với bạn."),
    back: g("Oh. You survived. | Ồ. Bạn sống sót rồi. // Welcome back. | Mừng quay lại. / Nothing exploded. | Chưa có gì nổ cả."),
    huh: g("That one is not in my dictionary. | Từ đó không có trong từ điển của tôi. / Tap my message for the meaning. | Chạm vào tin của tôi để xem nghĩa.")[0],
    bridge: g("Anyway. | Dù sao thì. // Different subject. | Chuyện khác nhé. // Quick question. | Hỏi nhanh. // By the way. | Nhân tiện. // Oh, before I forget. | À, trước khi tôi quên."),
  },
  milo: {
    ack: {
      yes: g("YESSS | YEAHH // lets gooo | tới luôn"), no: g("aw ok | aw ok // haha fair | haha cũng phải"),
      good: g("LOVE that | thích dữ // ayyy nice | ê hay đó"), bad: g("NOOO | KHÔNGGG / who do I fight | mình phải đánh ai đây"),
      tired: g("NOOO | KHÔNGGG / ok nap first | ok ngủ chút đi đã"), busy: g("oof | ôi / ur a machine fr | bạn là cái máy thật luôn"),
      thanks: g("always!! | lúc nào cũng được!! // np np | có gì đâu"), sorry: g("lol ur good | haha không sao đâu"),
      laugh: g("HAHAHA | HAHAHA // im crying lol | cười chảy nước mắt"), maybe: g("hmmm | hừmmm / im taking that as a yes | mình coi như là có nha"),
      greet: g("YOOO | ÊÊÊ // hiii | chàooo"), ask: g("ok good q | ok câu hay / idk tbh lol | thật ra mình không biết haha"),
      any: g("ohhh ok | ồ ok // wait fr? | khoan thật hả? // haha ok ok | haha ok ok"),
    },
    me: g("me?? same lol | mình á?? y chang haha // ask my cat, he runs my life | hỏi con mèo đi, nó quản đời mình"),
    vn: g("HAHA wait | HAHA khoan / english!! u got this | tiếng Anh đi!! bạn làm được mà / one word is ok | một từ cũng ok")[0],
    bye: g("ok byeee | ok bai baiii // nooo ok fine | khônggg mà thôi được / ttyl | nói sau nha"),
    back: g("UR BACK | BẠN QUAY LẠI RỒI // yooo there u are | êêê bạn đây rồi"),
    huh: g("uhh no clue lol | ờ chịu haha / tap my msg, it tells u | chạm vào tin mình, nó có ghi nghĩa")[0],
    bridge: g("ok wait | ok khoan // random but | tự nhiên nhớ // yo also | ê với lại // ok next thing | ok chuyện tiếp // oh oh I forgot | ồ ồ mình quên mất"),
  },
};
