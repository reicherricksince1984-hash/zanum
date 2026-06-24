
// ===================================================
//  DATA: Questions embedded in code
// ===================================================
const QUESTIONS = [
  // ── レンタカー / Rental Car ──
    // ── レンタカー / 日本語 ──
{id:'rc-ja-1',industry:'rentalcar',language:'ja',
   question:'最初に、簡単に自己紹介をお願いします。',
   answer:'本日はお時間いただきありがとうございます。〇〇と申します。〇〇（国名）から参りました。専門学生で、主に〇〇を勉強しています。私の強みは『明るい笑顔でのコミュニケーション』です。日本に来てからは、学校の勉強だけでなく、日本の文化やマナーを積極的に学ぶようにしています。本日はよろしくお願いいたします。'},
  
{id:'rc-ja-2',industry:'rentalcar',language:'ja',
   question:'なぜ数ある会社の中で、日本のレンタカー業界で働きたいと思ったのですか？',
   answer:'日本でレンタカーを利用した際、車が非常に清潔で、スタッフの丁寧な接客に深く感動したからです。私もその素晴らしいサービスの一員となり、お客様の快適な旅や移動をサポートしたいと思い志望いたしました。'},
  
{id:'rc-ja-3',industry:'rentalcar',language:'ja',
   question:'多くのレンタカー会社（店舗）がある中で、なぜ当社を選んだのですか？',
   answer:'御社は外国人観光客へのサポートが手厚いと知り、私の語学力や明るい接客への熱意を一番活かせる場所だと感じたからです。また、この店舗の活気ある雰囲気に魅力を感じました。'},

{id:'rc-ja-4',industry:'rentalcar',language:'ja',
   question:'日本語での接客や、電話の対応に不安はありませんか？',
   answer:'最初は緊張すると思いますが、不安はありません。学校や日常会話で日本語のコミュニケーションには慣れています。もし聞き取れない言葉があっても、曖昧にせず、丁寧に聞き返したり社員の方に確認したりして、正確に対応します。'},

{id:'rc-ja-5',industry:'rentalcar',language:'ja',
   question:'日本で運転ができる免許は持っていますか？',
   answer:'はい、日本の普通自動車運転免許を持っています。普段から運転をしているので、店舗での洗車後の移動や、車の回送などの業務も安全第一で行うことができます。'},

{id:'rc-ja-6',industry:'rentalcar',language:'ja',
   question:'あなたの母国語や、その他の語学スキルを店舗でどのように活かせますか？',
   answer:'海外からのお客様が来られた際、母国語で日本の交通ルールやカーナビの使い方を丁寧にご説明できます。言葉の壁による不安を取り除き、安心して出発していただけるようサポートします。'},

{id:'rc-ja-7',industry:'rentalcar',language:'ja',
   question:'日本の交通ルールや運転マナーについて、何か知っていることはありますか？',
   answer:'はい。車は左側通行であることや、一時停止の標識では必ず完全に止まることなどを理解しています。お客様へ注意を促すためにも、さらに勉強を重ねます。'},

{id:'rc-ja-8',industry:'rentalcar',language:'ja',
   question:'お客様と言葉が通じず、トラブルになりそうな時はどうしますか？',
   answer:'まずは焦らずに笑顔で対応し、翻訳アプリやジェスチャーを使ってお客様の言いたいことを理解しようと努めます。それでも解決が難しい場合は、すぐに周りの社員の方に報告して指示を仰ぎます。'},

{id:'rc-ja-9',industry:'rentalcar',language:'ja',
   question:'土日や祝日、GWや夏休みなどの忙しい時期にもシフトに入ることはできますか？',
   answer:'はい、土日や大型連休も喜んで出勤いたします。レンタカー業界にとって非常に忙しい時期だと伺っておりますので、店舗の力になれるよう、できる限りシフトに貢献したいと考えています。'},

{id:'rc-ja-10',industry:'rentalcar',language:'ja',
   question:'最後に、あなたから何か質問はありますか？',
   answer:'ありがとうございます。もし採用していただける場合、働く当日までに事前に勉強しておくべき「車の知識」や「よく使う業界用語」などはありますでしょうか？'},
   // ── レンタカー / 英語 ──
{id:'rc-en-1',industry:'rentalcar',language:'en',
   question:'First, could you please briefly introduce yourself?',
   answer:'Thank you for taking the time to meet with me today. My name is [Your Name]. I am from [Country Name]. I am a vocational school student, mainly studying [Subject]. My strength is "communicating with a bright smile." Since coming to Japan, I have been actively learning not only about my schoolwork but also about Japanese culture and manners. Thank you for your time today.'},
  
{id:'rc-en-2',industry:'rentalcar',language:'en',
   question:'Out of many companies, why did you want to work in the Japanese car rental industry?',
   answer:'I was deeply impressed by the exceptional cleanliness of the cars and the courteous service I received when I rented a car in Japan. I aspire to become a part of this wonderful service and support customers in having a comfortable journey and travel experience.'},

{id:'rc-en-3',industry:'rentalcar',language:'en',
   question:'Why did you choose our company out of many car rental companies?',
   answer:'I learned that your company provides excellent support for foreign tourists, and I felt it is the best place to utilize my language skills and passion for cheerful customer service. I was also attracted to the lively atmosphere of this store.'},

{id:'rc-en-4',industry:'rentalcar',language:'en',
   question:'Do you have any anxiety about serving customers or answering phones in Japanese?',
   answer:'I think I will be nervous at first, but I am not anxious. I am used to Japanese communication through school and daily conversations. If there is a word I cannot catch, I will not leave it ambiguous; I will politely ask again or confirm with the staff to respond accurately.'},

{id:'rc-en-5',industry:'rentalcar',language:'en',
   question:'Do you have a driver license that allows you to drive in Japan?',
   answer:'Yes, I have a Japanese ordinary motor vehicle driver license. Since I drive regularly, I can perform tasks such as moving cars after washing and relocating cars with safety as the top priority.'},

{id:'rc-en-6',industry:'rentalcar',language:'en',
   question:'How can you utilize your native language or other language skills at the store?',
   answer:'When customers from overseas visit, I can carefully explain Japanese traffic rules and how to use the car navigation system in my native language. I will remove anxieties caused by language barriers and support them so they can depart with peace of mind.'},

{id:'rc-en-7',industry:'rentalcar',language:'en',
   question:'Is there anything you know about Japanese traffic rules or driving manners?',
   answer:'Yes. I understand that cars drive on the left side of the road and that cars must come to a complete stop at "Stop" signs. I will study more so that I can properly advise customers to stay safe.'},

{id:'rc-en-8',industry:'rentalcar',language:'en',
   question:'What would you do if you cannot communicate with a customer and it seems to become a trouble?',
   answer:'First, I will not panic and respond with a smile, trying to understand what the customer wants to say using translation apps or gestures. If it is still difficult to resolve, I will immediately report to nearby staff and ask for instructions.'},

{id:'rc-en-9',industry:'rentalcar',language:'en',
   question:'Can you work during busy periods such as weekends, holidays, Golden Week, or summer vacation?',
   answer:'Yes, I would be happy to work on weekends and long holidays. I understand that these are very busy times for the car rental industry, so I want to contribute to the store by working as much as possible.'},

{id:'rc-en-10',industry:'rentalcar',language:'en',
   question:'Finally, do you have any questions for me?',
   answer:'Thank you. If I am hired, is there any "car knowledge" or "frequently used industry terms" that I should study in advance before my first day of work?'},
   // ── レンタカー / ネパール語 ──
{id:'rc-ne-1',industry:'rentalcar',language:'ne',
   question:'पहिले, कृपया आफ्नो परिचय छोटोमा दिन सक्नुहुन्छ?',
   answer:'आज मलाई भेट्न समय निकाल्नु भएकोमा धन्यवाद। मेरो नाम [तपाईंको नाम] हो। म [देशको नाम] बाट हुँ। म एक व्यावसायिक विद्यालयको विद्यार्थी हुँ, मुख्यतया [विषय] पढ्छु। मेरो शक्ति "चम्किलो मुस्कानका साथ कुराकानी गर्नु" हो। जापान आएदेखि, म मेरो स्कूलको कामको बारेमा मात्र होइन तर जापानी संस्कृति र शिष्टाचारको बारेमा पनि सक्रिय रूपमा सिकिरहेको छु। आज तपाईंको समयको लागि धन्यवाद।'},

{id:'rc-ne-2',industry:'rentalcar',language:'ne',
   question:'धेरै कम्पनीहरू मध्ये, तपाईं किन जापानको रेन्टाकार (कार भाडा) उद्योगमा काम गर्न चाहनुहुन्छ?',
   answer:'मैले जापानमा रेन्टाकार प्रयोग गर्दा, कार धेरै सफा भएको र स्टाफको विनम्र सेवा देखेर म धेरै प्रभावित भएँ। म पनि त्यस्तो उत्कृष्ट सेवाको एक हिस्सा बनेर ग्राहकहरूको आरामदायी यात्रा र आवतजावतमा सहयोग गर्न चाहन्छु, त्यसैले मैले यो कामको लागि आवेदन दिएको हुँ।'},
  
{id:'rc-ne-3',industry:'rentalcar',language:'ne',
   question:'धेरै रेन्टाकार कम्पनीहरू मध्ये, तपाईंले हाम्रो कम्पनी किन रोज्नुभयो?',
   answer:'यहाँको कम्पनीले विदेशी पर्यटकहरूलाई राम्रो सहयोग प्रदान गर्दछ भन्ने थाहा पाएँ, र मलाई लाग्यो कि यो मेरो भाषाको सीप र हँसिलो सेवाको उत्साह प्रयोग गर्ने सबैभन्दा राम्रो ठाउँ हो। साथै, यस स्टोरको जीवन्त वातावरणले मलाई आकर्षित गर्‍यो।'},

{id:'rc-ne-4',industry:'rentalcar',language:'ne',
   question:'जापानी भाषामा ग्राहक सेवा वा फोनमा कुरा गर्न कुनै डर वा चिन्ता छ?',
   answer:'सुरुमा अलि डर लाग्न सक्छ, तर म चिन्तित छैन। म कलेज र दैनिक कुराकानी मार्फत जापानी भाषामा कुराकानी गर्न बानी परेको छु। यदि मैले कुनै शब्द बुझिनँ भने, म त्यसै छोड्ने छैन; म नम्रतापूर्वक फेरि सोध्नेछु वा सही रूपमा जवाफ दिन स्टाफसँग पुष्टि गर्नेछु।'},

{id:'rc-ne-5',industry:'rentalcar',language:'ne',
   question:'के तपाईंसँग जापानमा गाडी चलाउन मिल्ने लाइसेन्स (जापानी वा अन्तर्राष्ट्रिय) छ?',
   answer:'हजुर, मसंग जापानी साधारण सवारी चालक अनुमति पत्र (लाइसेन्स) छ। म नियमित रूपमा गाडी चलाउने भएकाले कार धोएपछि सार्ने र कारहरू अन्य ठाउँमा लैजाने (Relocation) जस्ता कार्यहरू सुरक्षालाई पहिलो प्राथमिकता दिएर गर्न सक्छु।'},

{id:'rc-ne-6',industry:'rentalcar',language:'ne',
   question:'तपाईं आफ्नो मातृभाषा वा अन्य भाषाको सीपलाई यस स्टोरमा कसरी प्रयोग गर्न सक्नुहुन्छ?',
   answer:'विदेशबाट ग्राहकहरू आउँदा, म मेरो मातृभाषामा जापानी ट्राफिक नियमहरू र कार नेभिगेसन (GPS) कसरी प्रयोग गर्ने भनेर ध्यानपूर्वक बुझाउन सक्छु। म भाषाको कठिनाइले हुने चिन्तालाई हटाउनेछु र उनीहरू ढुक्क भएर यात्रा सुरु गर्न सकून् भनेर सहयोग गर्नेछु।'},

{id:'rc-ne-7',industry:'rentalcar',language:'ne',
   question:'के तपाईंलाई जापानी ट्राफिक नियम वा ड्राइभिङ शिष्टाचारको बारेमा केहि थाहा छ?',
   answer:'हजुर, थाहा छ। जापानमा गाडीहरू सडकको बायाँ तर्फबाट चल्छन् र "Stop" (इचीजी तेइशी) को साइन बोर्ड भएको ठाउँमा गाडी पूर्ण रूपमा रोक्नुपर्छ भन्ने म बुझ्दछु। ग्राहकहरूलाई सचेत गराउनका लागि म अझै धेरै अध्ययन गर्नेछु।'},

{id:'rc-ne-8',industry:'rentalcar',language:'ne',
   question:'यदि ग्राहकसँग भाषा नमिलेर समस्या (Trouble) हुन लाग्यो भने तपाईं के गर्नुहुन्छ?',
   answer:'पहिले त म नआत्तिएर हँसिलो अनुहारका साथ कुरा गर्नेछु र अनुवाद एप (Translation app) वा इसाराको प्रयोग गरेर ग्राहकले भन्न खोजेको कुरा बुझ्न प्रयास गर्नेछु। यदि अझै पनि समाधान गर्न गाह्रो भयो भने, म तुरुन्तै स्टाफलाई जानकारी गराएर उहाँहरूको निर्देशन अनुसार गर्नेछु।'},

{id:'rc-ne-9',industry:'rentalcar',language:'ne',
   question:'के तपाईं हप्ताको अन्त्य (शनिबार/आइतबार), बिदाका दिनहरू, गोल्डेन वीक वा गर्मी बिदा जस्ता व्यस्त समयमा पनि काम गर्न सक्नुहुन्छ?',
   answer:'हजुर, म शनिबार/आइतबार र लामा बिदाहरूमा पनि खुसीसाथ काम गर्न सक्छु। कार भाडा उद्योगका लागि यो धेरै व्यस्त समय हो भन्ने मलाई थाहा छ, त्यसैले स्टोरलाई सहयोग गर्न म सकेसम्म धेरै सिफ्टहरूमा काम गर्न चाहन्छु।'},

{id:'rc-ne-10',industry:'rentalcar',language:'ne',
question:'अन्त्यमा, तपाईंको तर्फबाट केहि सोध्नु छ?',
answer:'धन्यवाद। यदि म कामको लागि छानिएँ भने, काम सुरु गर्ने दिनभन्दा अगाडि मैले पूर्व-तयारीका रूपमा अध्ययन गर्नुपर्ने "कार सम्बन्धी ज्ञान" वा "धेरै प्रयोग हुने उद्योगका शब्दहरू" केहि छन् कि?'},


    // ── レンタカー / ベトナム語 ──
{id:'rc-vi-1',industry:'rentalcar',language:'vi',
   question:'Trước tiên, bạn có thể giới thiệu đôi chút về bản thân được không?',
   answer:'Cảm ơn bạn đã dành thời gian gặp gỡ tôi hôm nay. Tôi tên là [Tên của bạn]. Tôi đến từ [Tên quốc gia]. Tôi là sinh viên trường dạy nghề, chủ yếu học chuyên ngành [Môn học]. Điểm mạnh của tôi là "giao tiếp bằng nụ cười tươi tắn". Từ khi đến Nhật Bản, tôi đã tích cực học hỏi không chỉ về chương trình học mà còn về văn hóa và phong tục Nhật Bản. Cảm ơn bạn đã dành thời gian hôm nay.'},
  
{id:'rc-vi-2',industry:'rentalcar',language:'vi',
   question:'Trong số rất nhiều công ty, tại sao bạn lại muốn làm việc trong ngành cho thuê xe ô tô (rent-a-car) tại Nhật Bản?',
   answer:'Khi sử dụng dịch vụ thuê xe ở Nhật, tôi đã vô cùng ấn tượng bởi xe rất sạch sẽ và thái độ phục vụ tận tình của nhân viên. Tôi muốn trở thành một phần của dịch vụ tuyệt vời đó, hỗ trợ khách hàng có những chuyến đi và sự di chuyển thoải mái, nên đã quyết định ứng tuyển.'},

{id:'rc-vi-3',industry:'rentalcar',language:'vi',
   question:'Trong số nhiều công ty cho thuê xe, tại sao bạn lại chọn công ty (cửa hàng) của chúng tôi?',
   answer:'Tôi biết quý công ty có sự hỗ trợ rất chu đáo dành cho khách du lịch nước ngoài, và tôi cảm thấy đây là nơi tôi có thể phát huy tốt nhất khả năng ngôn ngữ cũng như sự nhiệt huyết trong việc phục vụ khách hàng. Ngoài ra, tôi cũng rất ấn tượng với bầu không khí năng động của cửa hàng này.'},

{id:'rc-vi-4',industry:'rentalcar',language:'vi',
   question:'Bạn có cảm thấy lo lắng khi phục vụ khách hàng hoặc nghe điện thoại bằng tiếng Nhật không?',
   answer:'Lúc đầu tôi nghĩ mình sẽ hơi lo lắng, nhưng không có vấn đề gì ạ. Tôi đã quen với việc giao tiếp tiếng Nhật ở trường và trong cuộc sống hàng ngày. Nếu có từ nào chưa nghe rõ, tôi sẽ không đoán mò mà sẽ lịch sự hỏi lại hoặc xác nhận với nhân viên chính thức để xử lý một cách chính xác.'},

{id:'rc-vi-5',industry:'rentalcar',language:'vi',
   question:'Bạn có bằng lái xe có thể lái ở Nhật (bằng của Nhật hoặc bằng quốc tế) không?',
   answer:'Vâng, tôi có bằng lái xe ô tô thông thường của Nhật Bản. Vì tôi vẫn lái xe thường xuyên nên tôi có thể thực hiện các công việc như di chuyển xe pēc khi rửa hoặc vận chuyển giao xe giữa các chi nhánh một cách an toàn nhất.'},

{id:'rc-vi-6',industry:'rentalcar',language:'vi',
   question:'Bạn có thể phát huy tiếng mẹ đẻ hoặc các kỹ năng ngôn ngữ khác như thế nào tại cửa hàng?',
   answer:'Khi có khách hàng nước ngoài đến, tôi có thể giải thích cặn kẽ bằng tiếng mẹ đẻ của mình về luật giao thông Nhật Bản cũng như cách sử dụng định vị (car navi). Tôi sẽ giúp họ xóa tan nỗi lo về rào cản ngôn ngữ để có thể yên tâm khởi hành.'},

{id:'rc-vi-7',industry:'rentalcar',language:'vi',
   question:'Bạn có biết gì về luật giao thông hoặc văn hóa lái xe ở Nhật Bản không?',
   answer:'Vâng, tôi hiểu rõ rằng xe cộ di chuyển bên làn đường phía bên trái, và tại các biển báo "Dừng lại tạm thời" (Tomare) thì bắt buộc phải dừng hẳn xe lại. Để có thể nhắc nhở khách hàng một cách chính xác, tôi sẽ tiếp tục học hỏi thêm nhiều hơn nữa.'},

{id:'rc-vi-8',industry:'rentalcar',language:'vi',
   question:'Nếu không thể giao tiếp được với khách hàng và có nguy cơ xảy ra rắc rối, bạn sẽ làm gì?',
   answer:'Trước hết, tôi sẽ giữ bình tĩnh, mỉm cười và cố gắng hiểu điều khách hàng muốn nói bằng cách sử dụng ứng dụng dịch thuật hoặc cử chỉ tay chân. Nếu vẫn khó giải quyết, tôi sẽ lập tức báo cáo với các nhân viên chính thức xung quanh để nhận chỉ thị.'},

{id:'rc-vi-9',industry:'rentalcar',language:'vi',
   question:'Bạn có thể vào ca làm việc vào những thời điểm bận rộn như thứ Bảy, Chủ Nhật, ngày lễ, Tuần lễ Vàng (GW) hoặc nghỉ hè không?',
   answer:'Vâng, tôi rất sẵn lòng đi làm vào cuối tuần và các kỳ nghỉ lớn. Tôi biết đây là thời điểm vô cùng bận rộn của ngành cho thuê xe, vì vậy tôi muốn cống hiến hết sức mình vào lịch làm việc để hỗ trợ cho cửa hàng.'},

{id:'rc-vi-10',industry:'rentalcar',language:'vi',
   question:'Cuối cùng, bạn có câu hỏi nào dành cho tôi không?',
   answer:'Tôi xin cảm ơn ạ. Nếu được nhận vào làm, có "kiến thức về xe" hay "thuật ngữ chuyên ngành hay dùng" nào mà tôi nên tự tìm hiểu trước cho đến ngày bắt đầu làm việc không ạ?'},


    // ── レンタカー / ミャンマー語 ──
{id:'rc-my-1',industry:'rentalcar',language:'my',
   question:'ပထမဦးစွာ ကျေးဇူးပြု၍ သင့်ကိုယ်သင် အတိုချုံးမိတ်ဆက်ပေးနိုင်မလား။',
   answer:'ဒီနေ့ အချိန်ပေးပြီး တွေ့ဆုံပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။ ငါ့နာမည်က [Your Name] ပါ။ ကျွန်ုပ်သည် [နိုင်ငံအမည်] မှဖြစ်သည်။ ကျွန်တော်သည် အသက်မွေးဝမ်းကျောင်းကျောင်း ကျောင်းသားတစ်ဦးဖြစ်ပြီး အဓိကအားဖြင့် [ဘာသာရပ်] ကို လေ့လာပါသည်။ ကျွန်တော့်ရဲ့ ခွန်အားက "တောက်ပတဲ့ အပြုံးနဲ့ ဆက်သွယ်ခြင်း" ပါ။ ဂျပန်ကိုရောက်ကတည်းက ကျောင်းစာတင်မကဘဲ ဂျပန်ယဉ်ကျေးမှုနဲ့ အမူအကျင့်တွေကိုပါ တက်ကြွစွာ သင်ယူခဲ့ပါတယ်။ ဒီနေ့ မင်းရဲ့အချိန်တွေအတွက် ကျေးဇူးတင်ပါတယ်။'},

{id:'rc-my-2',industry:'rentalcar',language:'my',
   question:'ကုမ္ပဏီတွေ အများကြီးထဲကမှ ဘာကြောင့် ဂျပန်ရဲ့ ကားအငှားလုပ်ငန်း (Rent-a-car) မှာ အလုပ်လုပ်ချင်ရတာလဲ။',
   answer:'ဂျပန်မှာ ကားငှားပြီး သုံးဖူးတုန်းက ကားက အရမ်းသန့်ရှင်းပြီး ဝန်ထမ်းတွေရဲ့ ယဉ်ကျေးပျူငှာတဲ့ ဝန်ဆောင်မှုအပေါ် အလွန်သဘောကျခဲ့လို့ပါ။ ကျွန်တော်/ကျွန်မလည်း အဲဒီလိုကောင်းမွန်တဲ့ ဝန်ဆောင်မှုရဲ့ အစိတ်အပိုင်းတစ်ခုအဖြစ် ပါဝင်ပြီး ဝယ်သူတွေ စိတ်ချမ်းသာကိုယ်လုပ်စရာမလိုဘဲ ခရီးသွားလာနိုင်ဖို့ ကူညီပေးချင်တဲ့အတွက် လျှောက်ထားရခြင်း ဖြစ်ပါတယ်။'},

{id:'rc-my-3',industry:'rentalcar',language:'my',
   question:'ကားအငှားကုမ္ပဏီတွေ အများကြီးထဲကမှ ဘာကြောင့် ကျွန်တော်တို့ ကုမ္ပဏီ (ဒီဆိုင်) ကို ရွေးချယ်ခဲ့တာလဲ။',
   answer:'လူကြီးမင်းတို့ ကုမ္ပဏီက နိုင်ငံခြားသား ကမ္ဘာလှည့်ခရီးသည်တွေကို ထောက်ပံ့မှုကောင်းကောင်း ပေးတယ်လို့ သိရလို့ပါ။ ဒါကြောင့် ကျွန်တော်/ကျွန်မရဲ့ ဘာသာစကားကျွမ်းကျင်မှုနဲ့ တက်ကြွတဲ့ ဝန်ဆောင်မှုပေးချင်တဲ့ စိတ်ဓာတ်ကို အကောင်းဆုံး အသုံးချနိုင်မယ့်နေရာလို့ ခံစားရလို့ပါ။ ပြီးတော့ ဒီဆိုင်ရဲ့ တက်ကြွတဲ့ အငွေ့အသက်ကိုလည်း သဘောကျမိပါတယ်။'},

{id:'rc-my-4',industry:'rentalcar',language:'my',
   question:'ဂျပန်လို ဝယ်သူတွေကို ဝန်ဆောင်မှုပေးရတာ ဒါမှမဟုတ် ဖုန်းပြောရမှာ စိုးရိမ်စိတ် ရှိပါသလား။',
   answer:'အစပိုင်းမှာတော့ စိတ်လှုပ်ရှားနိုင်ပေမယ့် စိုးရိမ်စိတ်တော့ မရှိပါဘူး။ ကျောင်းနဲ့ နေ့စဉ်လူနေမှုဘဝ စကားပြောတွေကနေတစ်ဆင့် ဂျပန်လို ပြောဆိုဆက်ဆံရတာ အသားကျနေပါပြီ။ တကယ်လို့ နားမလည်တဲ့စကားလုံး ရှိခဲ့ရင်လည်း ဝေဝါးဝါးမလုပ်ဘဲ ယဉ်ကျေးပျူငှာစွာ ပြန်မေးတာ ဒါမှမဟုတ် တာဝန်ခံဝန်ထမ်းကို အတည်ပြုပြီး တိတိကျကျ ဆောင်ရွက်သွားမှာ ဖြစ်ပါတယ်။'},

{id:'rc-my-5',industry:'rentalcar',language:'my',
   question:'ဂျပန်မှာ မောင်းလို့ရတဲ့ ယာဉ်မောင်းလိုင်စင် (ဂျပန်လိုင်စင် သို့မဟုတ် အပြည်ပြည်ဆိုင်ရာလိုင်စင်) ရှိပါသလား။',
   answer:'ဟုတ်ကဲ့၊ ဂျပန်နိုင်ငံရဲ့ ရိုးရိုးမော်တော်ယာဉ် မောင်းနှင်ခွင့်လိုင်စင် ရှိပါတယ်။ ပုံမှန်လည်း မောင်းနှင်နေကျဖြစ်တဲ့အတွက် ဆိုင်မှာ ကားဆေးပြီးနောက် နေရာရွှေ့တာ၊ ကားအသွားအပြန်လုပ်တဲ့ အလုပ်တွေကို ဘေးအန္တရာယ်ကင်းရှင်းရေးကို ပထမဦးစားပေးအနေနဲ့ လုပ်ဆောင်နိုင်ပါတယ်။'},

{id:'rc-my-6',industry:'rentalcar',language:'my',
   question:'မိမိရဲ့ မိခင်ဘာသာစကားနဲ့ အခြားဘာသာစကား ကျွမ်းကျင်မှုကို ဆိုင်မှာ ဘယ်လိုမျိုး အသုံးချနိုင်မလဲ။',
   answer:'ပြည်ပကနေ ဝယ်သူတွေလာတဲ့အခါ ဂျပန်နိုင်ငံရဲ့ ယာဉ်စည်းကမ်းလမ်းစည်းကမ်းတွေနဲ့ ကားလမ်းညွှန် (Car Navigation) အသုံးပြုပုံကို မိခင်ဘာသာစကားနဲ့ သေချာရှင်းပြပေးနိုင်ပါတယ်။ ဘာသာစကားအခက်အခဲကြောင့် ဖြစ်ရတဲ့ စိုးရိမ်စိတ်တွေကို ဖယ်ရှားပေးပြီး စိတ်အေးချမ်းသာစွာနဲ့ ထွက်ခွာနိုင်ဖို့ ကူညီပေးသွားမှာပါ။'},

{id:'rc-my-7',industry:'rentalcar',language:'my',
   question:'ဂျပန်ရဲ့ ယာဉ်စည်းကမ်းလမ်းစည်းကမ်းတွေနဲ့ မောင်းနှင်မှု စည်းစနစ်တွေအကြောင်း သိထားတာ ရှိပါသလား။',
   answer:'ဟုတ်ကဲ့။ ကားတွေက ဘယ်ဘက်ကပ်မောင်းရမယ်ဆိုတာရယ်၊ "ခေတ္တရပ်တန့်ရန်" (一時停止) အမှတ်အသားမှာ မဖြစ်မနေ လုံးဝရပ်ရမယ်ဆိုတာတွေကို နားလည်ထားပါတယ်။ ဝယ်သူတွေကို သတိပေးနှိုးဆော်နိုင်ဖို့အတွက် နောက်ထပ်လည်း ပိုပြီး လေ့လာသွားပါမယ်။'},

{id:'rc-my-8',industry:'rentalcar',language:'my',
   question:'ဝယ်သူနဲ့ စကားပြောလို့မပေါက်ဘဲ ပြဿနာဖြစ်လုနီးပါး ဖြစ်လာရင် ဘယ်လိုလုပ်မလဲ။',
   answer:'ပထမဦးဆုံးအနေနဲ့ မပြာယာဘဲ ပြုံးပြုံးလေး တုံ့ပြန်ပြီး ဘာသာပြန် App တွေ ဒါမှမဟုတ် လက်ဟန်ခြေဟန်တွေသုံးပြီး ဝယ်သူပြောချင်တာကို နားလည်အောင် ကြိုးစားပါမယ်။ ဒါနဲ့တင် ဖြေရှင်းရခက်ခဲနေသေးရင်တော့ အနားမှာရှိတဲ့ ဝန်ထမ်းတွေကို ချက်ချင်းအကြောင်းကြားပြီး လမ်းညွှန်ချက်တောင်းခံသွားပါမယ်။'},

{id:'rc-my-9',industry:'rentalcar',language:'my',
   question:'စနေ၊ တနင်္ဂနွေနဲ့ ရုံးပိတ်ရက်တွေ၊ Golden Week နဲ့ နွေရာသီကျောင်းပိတ်ရက်လိုမျိုး အလုပ်ရှုပ်တဲ့ အချိန်တွေမှာ အလုပ်ဆင်းပေးနိုင်မလား။',
   answer:'ဟုတ်ကဲ့၊ စနေ၊ တနင်္ဂနွေနဲ့ အားလပ်ရက်ရှည်တွေမှာလည်း ဝမ်းမြောက်ဝမ်းသာ အလုပ်ဆင်းပေးနိုင်ပါတယ်။ ကားအငှားလုပ်ငန်းအတွက် အလွန်အလုပ်ရှုပ်တဲ့အချိန်လို့ ကြားသိရတဲ့အတွက် ဆိုင်အတွက် အားတစ်ခုဖြစ်စေဖို့ တတ်နိုင်သမျှ အလှည့်ကျအလုပ်ချိန် (Shift) မှာ ပါဝင်ကူညီပေးချင်ပါတယ်။'},

{id:'rc-my-10',industry:'rentalcar',language:'my',
   question:'နောက်ဆုံးအနေနဲ့ မေးချင်တာ ရှိပါသလား။',
   answer:'ကျေးဇူးတင်ပါတယ်။ တကယ်လို့ အလုပ်ခန့်အပ်ခြင်းခံရမယ်ဆိုရင် အလုပ်မဆင်းခင် ကြိုတင်လေ့လာထားသင့်တဲ့ "ကားနဲ့ပတ်သက်တဲ့ ဗဟုသုတ" ဒါမှမဟုတ် "ဒီလုပ်ငန်းခွင်မှာ ခဏခဏသုံးတဲ့ စကားလုံးတွေ" ရှိပါသလား ခင်ဗျာ/ရှင့်။'},






  // ── ホテル / Hotel ──
  {id:'rc-ja-1',industry:'hotel',language:'ja',
   question:'最初に、簡単に自己紹介をお願いします。',
   answer:'本日はお時間いただきありがとうございます。〇〇と申します。〇〇（国名）から参りました。専門学生で、主に〇〇を勉強しています。私の強みは『明るい笑顔でのコミュニケーション』です。日本に来てからは、学校の勉強だけでなく、日本の文化やマナーを積極的に学ぶようにしています。本日はよろしくお願いいたします。'},

   {id:'ht-ja-2',industry:'hotel',language:'ja',
   question:'なぜ数ある会社の中で、日本のホテル業界で働きたいと思ったのですか？',
   answer:'日本のホテルが持つ「おもてなしの心」に深く感銘を受け、私もその一員として世界中のお客様に素晴らしい滞在を提供したいと考えたからです。細やかな気配りや丁寧な言葉遣いを学び、お客様を笑顔にしたいと思い志望いたしました。'},
  {id:'ht-ja-3',industry:'hotel',language:'ja',
   question:'多くのホテルがある中で、なぜ当社（当ホテル）を選んだのですか？',
   answer:'御社は（※例：ビジネスから観光まで幅広いお客様に愛されている / 外国人観光客への対応に力を入れている）と知ったからです。私の強みである語学力や明るい接客を活かし、御社の上質なサービスに貢献できると感じました。'},

  {id:'ht-ja-4',industry:'hotel',language:'ja',
   question:'今回はフロント職をご希望とのことですが、なぜ数ある部署の中でフロント業務をやりたいと思ったのですか？',
   answer:'フロントはホテルの「顔」であり、お客様の旅の印象を左右する最も重要な場所だからです。私がこれまでに培った日本語力や語学スキル、そして「明るい笑顔」を最大限に活かして、国内外すべてのお客様に「このホテルを選んで良かった」と思っていただける最初の感動を提供したいと考え、フロントを強く希望いたしました。'},
  {id:'ht-ja-5',industry:'hotel',language:'ja',
   question:'ホテルでは丁寧な敬語（敬語や接客用語）が必要ですが、大丈夫ですか？',
   answer:'正しい敬語を使いこなすのはまだ難しい部分もありますが、現在一生懸命勉強しています。まずは「笑顔」と「はっきりした発声」を意識し、先輩方から接客用語を積極的に吸収して、早く正しい言葉遣いを身に付けます。'},
  {id:'ht-ja-6',industry:'hotel',language:'ja',
   question:'ホテルでは清潔感のある身だしなみが厳しく求められますが、意識していることはありますか？',
   answer:'はい。お客様に不快感を与えないよう、髪型や服装の乱れがないか、毎日鏡を見て入念にチェックしています。ホテルのスタッフとして、常に清潔でプロフェッショナルな印象を持っていただけるよう意識します。'},
  {id:'ht-ja-7',industry:'hotel',language:'ja',
   question:'文化や習慣の違う海外からのお客様を対応するとき、何が大切だと思いますか？',
   answer:'「相手の文化を尊重し、否定しないこと」です。言葉が通じない場合でも、まずは笑顔で耳を傾け、何を求めているかを理解しようとする姿勢が大切だと思います。私の異文化理解の経験を活かして対応します。'},
  {id:'ht-ja-8',industry:'hotel',language:'ja',
   question:'ホテルは24時間交代制です。夜勤（ナイトシフト）や土日の勤務は可能ですか？',
   answer:'はい、夜勤も土日の勤務も全く問題ありません。体調管理には日頃から気を配っており、体力にも自信があります。ホテルのスケジュールに合わせて柔軟にシフトに入ることができます。'},
  {id:'ht-ja-9',industry:'hotel',language:'ja',
   question:'もしお客様から部屋の汚れやサービスの不満について怒られたら、どうしますか？',
   answer:'まずは言い訳をせず、不快な思いをさせたことを誠実に謝罪します。そしてお客様のお話をしっかりとお聞きし、自分で判断できない場合は、すぐに状況を先輩や社員の方に報告して指示を仰ぎます。'},
  {id:'ht-ja-10',industry:'hotel',language:'ja',
   question:'最後に、あなたから何か質問はありますか？',
   answer:'ありがとうございます。御社で素晴らしい接客を行うために、外国人としての視点や私の語学力をどのように活かすのが一番良いか、アドバイスをいただけますでしょうか？'},
   // ── ホテル / Hotel  ─英語──
{id:'rc-en-1',industry:'hotel',language:'en',
   question:'First, could you please briefly introduce yourself?',
   answer:'Thank you for taking the time to meet with me today. My name is [Your Name]. I am from [Country Name]. I am a vocational school student, mainly studying [Subject]. My strength is "communicating with a bright smile." Since coming to Japan, I have been actively learning not only about my schoolwork but also about Japanese culture and manners. Thank you for your time today.'},

{id:'ht-en-2',industry:'hotel',language:'en',
   question:'Out of many companies, why did you want to work in the Japanese hotel industry?',
   answer:'I was deeply impressed by the spirit of Japanese "Omotenashi" (hospitality), and I wanted to be a part of it to provide a wonderful stay for guests from all over the world. I applied because I want to learn attentive care and polite language to make guests smile.'},
{id:'ht-en-3',industry:'hotel',language:'en',
   question:'Why did you choose our hotel out of many hotels available?',
   answer:'Because I learned that your hotel is loved by a wide range of guests and is focusing on welcoming international tourists. I felt that I could contribute to your high-quality service by utilizing my language skills and cheerful customer service.'},
{id:'ht-en-4',industry:'hotel',language:'en',
   question:'Since you are applying for the front desk position, why do you want to work at the front desk out of many departments?',
   answer:'Because the front desk is the "face" of the hotel and the most important place that influences guests impressions of their journey. I strongly desire to work at the front desk because I want to utilize my Japanese, language skills, and [bright smile] to provide the very first positive impression that makes both domestic and international guests feel glad they chose this hotel.'},
{id:'ht-en-5',industry:'hotel',language:'en',
   question:'Polite honorifics (Keigo) are required in a hotel. Will you be okay with that?',
   answer:'Using correct honorifics is still challenging for me, but I am studying very hard right now. First, I will focus on a "smile" and "clear speaking," and actively learn phrases from my senior staff to acquire correct language skills quickly.'},
{id:'ht-en-6',industry:'hotel',language:'en',
   question:'A clean and neat appearance is strictly required in hotels. Is there anything you keep in mind?',
   answer:'Yes. To ensure I do not make guests uncomfortable, I carefully look in the mirror every day to check my hair and attire. As a hotel staff, I will always aim to give a clean and professional impression.'},
{id:'ht-en-7',industry:'hotel',language:'en',
   question:'What do you think is important when dealing with overseas guests with different cultures and customs?',
   answer:'It is "to respect their culture and not to deny it." Even if we cannot communicate well through words, I think it is important to listen with a smile first and try to understand what they need. I will handle it using my experience in cross-cultural understanding.'},
{id:'ht-en-8',industry:'hotel',language:'en',
   question:'Hotels operate on a 24-hour shift system. Are you able to work night shifts and weekends?',
   answer:'Yes, I have absolutely no problem working night shifts or weekends. I take good care of my health daily and am confident in my physical stamina. I can work flexibly according to the hotels schedule.'},
{id:'ht-en-9',industry:'hotel',language:'en',
   question:'What would you do if a guest gets angry about a dirty room or dissatisfaction with service?',
   answer:'First, I will make no excuses and sincerely apologize for making them uncomfortable. Then, I will listen carefully to the guest, and if I cannot handle it myself, I will immediately report to seniors or staff for instructions.'},
{id:'ht-en-10',industry:'hotel',language:'en',
   question:'Finally, do you have any questions for me?',
   answer:'Thank you. In order to provide excellent customer service at your hotel, could you please give me advice on how I can best utilize my perspective as a foreigner and my language skills?'},

// ── ホテル / Hotel  ─ネパール語──
{id:'rc-ne-1',industry:'hotel',language:'ne',
   question:'पहिले, कृपया आफ्नो परिचय छोटोमा दिन सक्नुहुन्छ?',
   answer:'आज मलाई भेट्न समय निकाल्नु भएकोमा धन्यवाद। मेरो नाम [तपाईंको नाम] हो। म [देशको नाम] बाट हुँ। म एक व्यावसायिक विद्यालयको विद्यार्थी हुँ, मुख्यतया [विषय] पढ्छु। मेरो शक्ति "चम्किलो मुस्कानका साथ कुराकानी गर्नु" हो। जापान आएदेखि, म मेरो स्कूलको कामको बारेमा मात्र होइन तर जापानी संस्कृति र शिष्टाचारको बारेमा पनि सक्रिय रूपमा सिकिरहेको छु। आज तपाईंको समयको लागि धन्यवाद।'},

{id:'ht-ne-2',industry:'hotel',language:'ne',
   question:'धेरै कम्पनीहरू मध्ये, तपाईं किन जापानको होटल उद्योगमा काम गर्न चाहनुहुन्छ?',
   answer:'म जापानको होटलहरूमा हुने "ओमोतेनाशी" (अतिथि सत्कारको भावना) बाट धेरै प्रभावित भएँ, र म पनि त्यसको एक हिस्सा बनेर संसारभरका पाहुनाहरूलाई उत्कृष्ट बसाइको अनुभव प्रदान गर्न चाहन्छु। म साना साना कुराहरूमा ध्यान दिन र विनम्र भाषाको प्रयोग सिक्न चाहन्छु ताकि ग्राहकहरूको अनुहारमा मुस्कान ल्याउन सकूँ।'},
{id:'ht-ne-3',industry:'hotel',language:'ne',
   question:'धेरै होटलहरू मध्ये, तपाईंले हाम्रो होटल किन रोज्नुभयो?',
   answer:'यहाँको होटल विभिन्न प्रकारका पाहुनाहरूद्वारा रुचाइएको छ र विदेशी पर्यटकहरूको स्वागतमा विशेष ध्यान दिइरहेको छ भन्ने थाहा पाएँ। मलाई लाग्यो कि म मेरो भाषाको सीप र हँसिलो सेवाको माध्यमबाट यहाँको उच्च-स्तरीय सेवामा योगदान दिन सक्छु।'},
{id:'ht-ne-4',industry:'hotel',language:'ne',
   question:'यस पटक तपाईंले फ्रन्ट डेस्कको काम रोज्नुभएको छ, धेरै विभागहरू मध्ये तपाईं किन फ्रन्ट डेस्कमै काम गर्न चाहनुहुन्छ?',
   answer:'किनभने फ्रन्ट डेस्क होटलको "मुख्य अनुहार" हो र यो पाहुनाहरूको यात्राको अनुभवलाई प्रभाव पार्ने सबैभन्दा महत्त्वपूर्ण ठाउँ हो। मैले अहिलेसम्म सिकेको जापानी भाषा, अन्य भाषाहरूको सीप र मेरो "हँसिलो अनुहार" को पूर्ण रूपमा प्रयोग गरेर, स्वदेशी तथा विदेशी सबै पाहुनाहरूलाई "यो होटल रोजेर राम्रो गरिएछ" भन्ने पहिलो राम्रो छाप (Impression) दिन चाहन्छु। त्यसैले म फ्रन्ट डेस्कमा काम गर्न दृढताका साथ चाहन्छु।'},
{id:'ht-ne-5',industry:'hotel',language:'ne',
   question:'होटलमा विनम्र जापानी भाषा (केइगो) को आवश्यकता पर्दछ, के तपाईं सक्नुहुन्छ?',
   answer:'सही केइगो प्रयोग गर्न अझै केहि गाह्रो भए तापनि, म अहिले कडा मिहिनेतका साथ पढिरहेको छु। सुरुमा म "मुस्कान" र "स्पष्ट आवाज" मा ध्यान दिनेछु, र सिनियरहरूबाट ग्राहक सेवाका शब्दहरू सक्रिय रूपमा सिकेर चाँडै नै सही भाषा शैली अपनाउनेछु।'},
{id:'ht-ne-6',industry:'hotel',language:'ne',
   question:'होटलमा सफा र व्यवस्थित हुलिया (身だしなみ) को कडा आवश्यकता हुन्छ, तपाईं यसमा के ध्यान दिनुहुन्छ?',
   answer:'हजुर, ध्यान दिन्छु। पाहुनाहरूलाई असहज महसुस नहोस् भन्नका लागि म हरेक दिन ऐना हेरेर मेरो कपाल र लुगाहरू ठीक छन् कि छैनन् भनी राम्ररी जाँच गर्छु। होटलको स्टाफको रूपमा, म सधैं सफा र व्यावसायिक (Professional) छाप छोड्न सचेत रहनेछु।'},
{id:'ht-ne-7',industry:'hotel',language:'ne',
   question:'फरक संस्कृति र बानी भएका विदेशी पाहुनाहरूलाई सेवा दिँदा के कुरा महत्त्वपूर्ण हुन्छ जस्तो लाग्छ?',
   answer:'"अर्काको संस्कृतिलाई सम्मान गर्नु र त्यसलाई अस्वीकार नगर्नु" हो। भाषा नमिले पनि, सुरुमा हँसिलो अनुहारका साथ कुरा सुन्ने र उहाँहरूले के चाहनुभएको छ भनी बुझ्ने प्रयास गर्नु महत्त्वपूर्ण हुन्छ। म मेरो अन्तर-सांस्कृतिक समझको अनुभव प्रयोग गरेर सेवा दिनेछु।'},
{id:'ht-ne-8',industry:'hotel',language:'ne',
   question:'होटल २४ सै घण्टा सिफ्ट प्रणालीमा चल्छ। के तपाईं रात्रिकालीन सिफ्ट (Night shift) र शनिबार/आइतबार काम गर्न सक्नुहुन्छ?',
   answer:'हजुर, रात्रिकालीन सिफ्ट र शनिबार/आइतबार काम गर्न मलाई कुनै समस्या छैन। म सधैं आफ्नो स्वास्थ्यको ख्याल राख्छु र ममा शारीरिक क्षमता (Stamina) पनि छ। होटलको तालिका अनुसार म लचिलो भएर सिफ्टमा काम गर्न सक्छु।'},
{id:'ht-ne-9',industry:'hotel',language:'ne',
   question:'यदि कुनै पाहुनाले कोठा फोहोर भएको वा सेवाप्रति असन्तुष्टि जनाउँदै रिसाउनुभयो भने के गर्नुहुन्छ?',
   answer:'पहिले त म कुनै बहाना नबनाई उहाँहरूलाई असुविधा भएकोमा निष्कपटताका साथ माफी माग्नेछु। त्यसपछि पाहुनाको कुरा ध्यानपूर्वक सुन्नेछु, र यदि मैले आफैं निर्णय गर्न सकिनँ भने, तुरुन्तै सिनियर वा स्टाफलाई जानकारी गराएर निर्देशन माग्नेछु।'},
{id:'ht-ne-10',industry:'hotel',language:'ne',
   question:'अन्त्यमा, तपाईंको तर्फबाट केहि सोध्नु छ?',
   answer:'धन्यवाद। यहाँको होटलमा उत्कृष्ट सेवा प्रदान गर्नका लागि, एक विदेशीको दृष्टिकोण र मेरो भाषाको सीपलाई कसरी उत्तम रूपमा प्रयोग गर्न सकिन्छ, कृपया मलाई केहि सल्लाह दिन सक्नुहुन्छ?'},
// ── ホテル / Hotel  ─ベトナム──
{id:'ht-vi-1',industry:'hotel',language:'vi',
   question:'Bạn coi trọng điều gì nhất trong dịch vụ khách sạn?',
   answer:'Tôi coi trọng việc khiến khách thực sự cảm thấy được chào đón qua lời chào nồng nhiệt, phản hồi nhanh và dịch vụ cá nhân hóa.'},
{id:'ht-vi-2',industry:'hotel',language:'vi',
   question:'Trong số rất nhiều công ty, tại sao bạn lại muốn làm việc trong ngành khách sạn tại Nhật Bản?',
   answer:'Tôi đã vô cùng ấn tượng bởi tinh thần "Omotenashi" (lòng hiếu khách) của các khách sạn Nhật Bản, và tôi muốn trở thành một phần của điều đó để mang lại kỳ nghỉ tuyệt vời cho du khách từ khắp nơi trên thế giới. Tôi muốn học hỏi sự quan tâm chu đáo và cách sử dụng ngôn từ lịch sự để mang lại nụ cười cho khách hàng.'},
{id:'ht-vi-3',industry:'hotel',language:'vi',
   question:'Trong số nhiều khách sạn, tại sao bạn lại chọn khách sạn của chúng tôi?',
   answer:'Bởi vì tôi biết quý khách sạn rất được lòng nhiều đối tượng khách hàng và đang chú trọng vào việc đón tiếp khách du lịch quốc tế. Tôi cảm thấy mình có thể đóng góp vào dịch vụ chất lượng cao của quý khách sạn bằng cách phát huy khả năng ngôn ngữ cũng như sự nhiệt huyết trong việc phục vụ khách hàng.'},
{id:'ht-vi-4',industry:'hotel',language:'vi',
   question:'Được biết lần này bạn có nguyện vọng ứng tuyển vào vị trí lễ tân, tại sao trong số nhiều bộ phận bạn lại muốn làm công việc lễ tân?',
   answer:'Bởi vì lễ tân chính là "gương mặt" của khách sạn, là nơi quan trọng nhất quyết định ấn tượng về chuyến đi của khách hàng. Tôi vô cùng mong muốn được làm việc ở bộ phận lễ tân vì tôi muốn phát huy tối đa khả năng tiếng Nhật, kỹ năng ngôn ngữ cũng như "nụ cười rạng rỡ" của mình để mang lại ấn tượng tuyệt vời đầu tiên, khiến cho cả khách trong nước lẫn quốc tế đều cảm thấy "thật đúng đắn khi lựa chọn khách sạn này".'},
{id:'ht-vi-5',industry:'hotel',language:'vi',
   question:'Ở khách sạn đòi hỏi phải sử dụng kính ngữ (Keigo) và các thuật ngữ lịch sự, bạn có tự tin không?',
   answer:'Việc sử dụng thành thạo kính ngữ chính xác vẫn còn là một phần khó khăn đối với tôi, nhưng hiện tại tôi đang nỗ lực học hỏi mỗi ngày. Trước tiên, tôi sẽ chú ý "mỉm cười" và "phát âm rõ ràng", đồng thời tích cực tiếp thu các thuật ngữ từ các anh chị đi trước để nhanh chóng sử dụng ngôn từ một cách chuẩn xác.'},
{id:'ht-vi-6',industry:'hotel',language:'vi',
   question:'Ngành khách sạn có yêu cầu rất nghiêm ngặt về diện mạo sạch sẽ, chỉnh tề, bạn có lưu ý điều gì không?',
   answer:'Vâng. Để không làm khách hàng cảm thấy khó chịu, mỗi ngày tôi đều soi gương kiểm tra kỹ lưỡng xem đầu tóc hay trang phục có bị luộm thuộm không. Với tư cách là nhân viên khách sạn, tôi luôn ý thức để mang lại ấn tượng sạch sẽ và chuyên nghiệp cho khách hàng.'},
{id:'ht-vi-7',industry:'hotel',language:'vi',
   question:'Khi đón tiếp những khách hàng nước ngoài có văn hóa và tập quán khác biệt, bạn nghĩ điều gì là quan trọng nhất?',
   answer:'Đó là "tôn trọng văn hóa của họ và không phủ nhận nó". Ngay cả khi rào cản ngôn ngữ xảy ra, tôi nghĩ điều quan trọng trước tiên là mỉm cười lắng nghe và cố gắng hiểu họ đang mong muốn điều gì. Tôi sẽ ứng xử bằng cách phát huy kinh nghiệm hiểu biết đa văn hóa của mình.'},
{id:'ht-vi-8',industry:'hotel',language:'vi',
   question:'Khách sạn hoạt động theo ca 24 giờ. Bạn có thể làm ca đêm (night shift) hoặc làm vào thứ Bảy, Chủ Nhật không?',
   answer:'Vâng, tôi hoàn toàn không có vấn đề gì với việc làm ca đêm hay ngày cuối tuần. Tôi luôn chú ý chăm sóc sức khỏe hàng ngày và tự tin vào thể lực của mình. Tôi có thể vào ca một cách linh hoạt theo lịch trình của khách sạn.'},
{id:'ht-vi-9',industry:'hotel',language:'vi',
   question:'Nếu khách hàng tức giận phản ánh về phòng bẩn hoặc không hài lòng về dịch vụ, bạn sẽ làm gì?',
   answer:'Trước hết, tôi sẽ không bao biện mà sẽ chân thành xin lỗi vì đã làm họ cảm thấy không thoải mái. Sau đó, tôi sẽ lắng nghe thật kỹ ý kiến của khách hàng, và nếu bản thân không thể tự giải quyết, tôi sẽ lập tức báo cáo tình hình với các anh chị đi trước hoặc quản lý để xin chỉ thị.'},
{id:'ht-vi-10',industry:'hotel',language:'vi',
   question:'Cuối cùng, bạn có câu hỏi nào dành cho tôi không?',
   answer:'Tôi xin cảm ơn ạ. Để có thể thực hiện việc phục vụ khách hàng một cách tuyệt vời nhất tại quý khách sạn, tôi có thể nhận lời khuyên về việc làm thế nào để phát huy tốt nhất góc nhìn của một người nước ngoài cũng như khả năng ngôn ngữ của mình không ạ?'},
   // ── ホテル / Hotel  ─ミャンマー──
{id:'rc-my-1',industry:'hotel',language:'my',
   question:'ပထမဦးစွာ ကျေးဇူးပြု၍ သင့်ကိုယ်သင် အတိုချုံးမိတ်ဆက်ပေးနိုင်မလား။',
   answer:'ဒီနေ့ အချိန်ပေးပြီး တွေ့ဆုံပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။ ငါ့နာမည်က [Your Name] ပါ။ ကျွန်ုပ်သည် [နိုင်ငံအမည်] မှဖြစ်သည်။ ကျွန်တော်သည် အသက်မွေးဝမ်းကျောင်းကျောင်း ကျောင်းသားတစ်ဦးဖြစ်ပြီး အဓိကအားဖြင့် [ဘာသာရပ်] ကို လေ့လာပါသည်။ ကျွန်တော့်ရဲ့ ခွန်အားက "တောက်ပတဲ့ အပြုံးနဲ့ ဆက်သွယ်ခြင်း" ပါ။ ဂျပန်ကိုရောက်ကတည်းက ကျောင်းစာတင်မကဘဲ ဂျပန်ယဉ်ကျေးမှုနဲ့ အမူအကျင့်တွေကိုပါ တက်ကြွစွာ သင်ယူခဲ့ပါတယ်။ ဒီနေ့ မင်းရဲ့အချိန်တွေအတွက် ကျေးဇူးတင်ပါတယ်။'},

{id:'ht-my-2',industry:'hotel',language:'my',
   question:'ကုမ္ပဏီတွေ အများကြီးထဲကမှ ဘာကြောင့် ဂျပန်ရဲ့ ဟိုတယ်လုပ်ငန်းမှာ အလုပ်လုပ်ချင်ရတာလဲ။',
   answer:'ဂျပန်ဟိုတယ်တွေရဲ့ "ဧည့်ဝတ်ကျေပွန်မှုစိတ်ဓာတ်" (Omotenashi) ကို အလွန်သဘောကျမိပြီး ကျွန်တော်/ကျွန်မလည်း အဲဒီအထဲက တစ်ယောက်အနေနဲ့ ကမ္ဘာတစ်ဝှမ်းက ဝယ်သူတွေကို ကောင်းမွန်တဲ့ တည်းခိုမှုမျိုး ပေးချင်လို့ပါ။ အသေးစိတ် ဂရုစိုက်မှုနဲ့ ယဉ်ကျေးတဲ့ စကားပြောဆိုပုံတွေကို လေ့လာပြီး ဝယ်သူတွေကို ပြုံးပျော်စေချင်တဲ့အတွက် လျှောက်ထားရခြင်း ဖြစ်ပါတယ်။'},

{id:'ht-my-3',industry:'hotel',language:'my',
   question:'ဟိုတယ်တွေ အများကြီးထဲကမှ ဘာကြောင့် ကျွန်တော်တို့ ဟိုတယ်ကို ရွေးချယ်ခဲ့တာလဲ။',
   answer:'လူကြီးမင်းတို့ ဟိုတယ်က ဝယ်သူအလွှာစုံရဲ့ အားပေးမှုကို ရရှိထားပြီး နိုင်ငံခြားသား ကမ္ဘာလှည့်ခရီးသည်တွေကို ကြိုဆိုဖို့အတွက် အထူးအလေးထားဆောင်ရွက်နေတယ်လို့ သိရလို့ပါ။ ကျွန်တော်/ကျွန်မရဲ့ ဘာသာစကားကျွမ်းကျင်မှုနဲ့ တက်ကြွတဲ့ ဝန်ဆောင်မှုပေးချင်တဲ့ စိတ်ဓာတ်ကို သုံးပြီး လူကြီးမင်းတို့ရဲ့ အဆင့်မြင့်ဝန်ဆောင်မှုမှာ ပါဝင်ကူညီနိုင်မယ်လို့ ခံစားရလို့ပါ။'},
{id:'ht-my-4',industry:'hotel',language:'my',
   question:'အခုတစ်ခေါက်မှာ Front desk (ဧည့်ကြို) အလုပ်ကို လျှောက်ထားတယ်လို့ သိရပါတယ်။ ဌာနတွေအများကြီးထဲကမှ ဘာလို့ Front desk အလုပ်ကို လုပ်ချင်ရတာလဲ။',
   answer:'Front desk ဆိုတာ ဟိုတယ်ရဲ့ "မျက်နှာစာ" ဖြစ်ပြီး ဝယ်သူတွေရဲ့ ခရီးစဉ်အမှတ်တရကို အဆုံးအဖြတ်ပေးမယ့် အရေးကြီးဆုံးနေရာဖြစ်လို့ပါ။ ကျွန်တော်/ကျွန်မ လက်ရှိအချိန်ထိ လေ့လာထားတဲ့ ဂျပန်စာ၊ ဘာသာစကားကျွမ်းကျင်မှုနဲ့ "တက်ကြွတဲ့အပြုံး" ကို အကောင်းဆုံးအသုံးချပြီး ပြည်တွင်းပြည်ပက ဝယ်သူအားလုံးကို "ဒီဟိုတယ်ကို ရွေးချယ်ခဲ့တာ တကယ်မှန်ကန်တယ်" လို့ ခံစားရစေမယ့် ပထမဦးဆုံးသော အထူးအထင်ကြီးလေးစားမှုကို ပေးစွမ်းချင်တဲ့အတွက် Front desk အလုပ်ကို ပြင်းပြင်းပြပြ လိုလားရခြင်း ဖြစ်ပါတယ်။'},
{id:'ht-my-5',industry:'hotel',language:'my',
   question:'ဟိုတယ်မှာ ယဉ်ကျေးတဲ့ ယဉ်ကျေးမှုစကား (Keigo) တွေ သုံးဖို့လိုပါတယ်။ အဆင်ပြေပါ့မလား။',
   answer:'မှန်ကန်တဲ့ ယဉ်ကျေးမှုစကားတွေကို ကျွမ်းကျင်စွာသုံးဖို့ ခက်ခဲတဲ့အပိုင်း ရှိနေသေးပေမယ့် လက်ရှိမှာတော့ အစွမ်းကုန် ကြိုးစားလေ့လာနေပါတယ်။ ပထမဦးဆုံးအနေနဲ့ "အပြုံး" နဲ့ "သံပြတ်ပြောဆိုခြင်း" ကို ဂရုစိုက်ပြီး စီနီယာတွေဆီကနေ ဝန်ဆောင်မှုစကားလုံးတွေကို တက်ကြွစွာ သင်ယူပြီး မှန်ကန်တဲ့ စကားပြောဆိုပုံကို မြန်မြန်ဆန်ဆန် တတ်မြောက်အောင် လုပ်သွားပါမယ်။'},
{id:'ht-my-6',industry:'hotel',language:'my',
   question:'ဟိုတယ်မှာ သန့်ရှင်းသပ်ရပ်တဲ့ သွင်ပြင်လက္ခဏာကို တင်းကျပ်စွာ တောင်းဆိုထားပါတယ်။ ဂရုစိုက်ထားတာမျိုး ရှိပါသလား။',
   answer:'ဟုတ်ကဲ့။ ဝယ်သူတွေကို စိတ်အနှောင့်အယှက်မဖြစ်စေဖို့ ဆံပင်ပုံစံနဲ့ အဝတ်အစားတွေ ဖရိုဖရဲဖြစ်နေတာမျိုး ရှိမရှိကို နေ့တိုင်း မှန်ကြည့်ပြီး သေချာစစ်ဆေးပါတယ်။ ဟိုတယ်ဝန်ထမ်းတစ်ယောက်အနေနဲ့ အမြဲတမ်း သန့်ရှင်းပြီး ကျွမ်းကျင်တဲ့ပုံစံမျိုး မြင်တွေ့စေရအောင် ဂရုစိုက်သွားပါမယ်။'},
{id:'ht-my-7',industry:'hotel',language:'my',
   question:'ယဉ်ကျေးမှုနဲ့ ဓလေ့ထုံးတမ်း မတူညီတဲ့ ပြည်ပက ဝယ်သူတွေကို ဝန်ဆောင်မှုပေးတဲ့အခါ ဘာက အရေးကြီးဆုံးလို့ ထင်ပါသလဲ။',
   answer:'"တစ်ဖက်လူရဲ့ ယဉ်ကျေးမှုကို လေးစားပြီး ငြင်းပယ်ခြင်းမပြုဖို့" ဖြစ်ပါတယ်။ စကားမပေါက်ရင်တောင် ပထမဦးဆုံး ပြုံးပြုံးလေးနဲ့ နားထောင်ပေးပြီး ဘာကို လိုချင်နေလဲဆိုတာကို နားလည်အောင် ကြိုးစားတဲ့ စိတ်ထားက အရေးကြီးတယ်လို့ ထင်ပါတယ်။ ကျွန်တော်/ကျွန်မရဲ့ ယဉ်ကျေးမှုကွဲပြားခြားနားမှု နားလည်တဲ့ အတွေ့အကြုံကို သုံးပြီး ဆောင်ရွက်သွားပါမယ်။'},
{id:'ht-my-8',industry:'hotel',language:'my',
   question:'ဟိုတယ်က ၂၄ နာရီ အလှည့်ကျစနစ် ဖြစ်ပါတယ်။ ညဂျူတီ (Night shift) နဲ့ စနေ၊ တနင်္ဂနွေ အလုပ်ဆင်းဖို့ အဆင်ပြေပါသလား။',
   answer:'ဟုတ်ကဲ့၊ ညဂျူတီရော စနေ၊ တနင်္ဂနွေ ဆင်းဖို့ပါ လုံးဝ ပြဿနာမရှိပါဘူး။ နေ့တိုင်း ကျန်းမာရေးကို ဂရုစိုက်နေပြီး ကြံ့ခိုင်မှုလည်း ယုံကြည်ချက်ရှိပါတယ်။ ဟိုတယ်ရဲ့ အချိန်ဇယားအတိုင်း အလိုက်သင့် အလုပ်ဆင်းပေးနိုင်ပါတယ်။'},
{id:'ht-my-9',industry:'hotel',language:'my',
   question:'တကယ်လို့ အခန်းညစ်ပတ်တာ ဒါမှမဟုတ် ဝန်ဆောင်မှုအပေါ် မကျေနပ်လို့ ဝယ်သူက စိတ်ဆိုးမာန်ဆိုး ပြောလာရင် ဘယ်လိုလုပ်မလဲ။',
   answer:'ပထမဦးဆုံးအနေနဲ့ ဆင်ခြေမပေးဘဲ စိတ်အနှောင့်အယှက်ဖြစ်စေခဲ့တဲ့အတွက် စိတ်ရင်းမှန်နဲ့ တောင်းပန်ပါမယ်။ ပြီးတော့ ဝယ်သူပြောတာကို သေချာနားထောင်ပြီး ကိုယ်တိုင် မဆုံးဖြတ်နိုင်တဲ့ အခြေအနေမျိုးဆိုရင် စီနီယာ ဒါမှမဟုတ် တာဝန်ခံဝန်ထမ်းဆီ ချက်ချင်းအကြောင်းကြားပြီး လမ်းညွှန်ချက်တောင်းခံသွားပါမယ်။'},
{id:'ht-my-10',industry:'hotel',language:'my',
   question:'နောက်ဆုံးအနေနဲ့ မေးချင်တာ ရှိပါသလား။',
   answer:'ကျေးဇူးတင်ပါတယ်။ လူကြီးမင်းတို့ဟိုတယ်မှာ ကောင်းမွန်တဲ့ ဝန်ဆောင်မှုပေးနိုင်ဖို့အတွက် နိုင်ငံခြားသားတစ်ယောက်အနေနဲ့ အမြင်နဲ့ ကျွန်တော်/ကျွန်မရဲ့ ဘာသာစကားကျွမ်းကျင်မှုကို ဘယ်လိုမျိုး အကောင်းဆုံး အသုံးချရမလဲဆိုတာ အကြံဉာဏ်ပေးနိုင်မလား ခင်ဗျာ/ရှင့်။'},








  // ── 飲食 / Restaurant 日本語──
{id:'rs-ja-1',industry:'restaurant',language:'ja',
question:'最初に、簡単に自己紹介をお願いします。',
answer:'〇〇と申します。〇〇（国名）から参りました。私の強みは「いつでも元気に、明るい笑顔で人と接することができること」です。アルバイトを通じて日本の接客マナーを学び、お店の力になりたいです。本日はよろしくお願いいたします。'},
{id:'rs-ja-2',industry:'restaurant',language:'ja',
question:'なぜ数ある会社（お店）の中で、日本の飲食業界（当店）で働きたいと思ったのですか？',
answer:'以前、日本の飲食店を利用した際、料理の美味しさはもちろん、店員さんの元気な挨拶とスピード感のある素晴らしい対応に元気をもらったからです。私もお店の一員として、美味しい料理と一緒に、お客様が笑顔になれるような最高の時間を提供したいと思い志望いたしました。'},
{id:'rs-ja-3',industry:'restaurant',language:'ja',
question:'これまでにアルバイトの経験はありますか？（日本または母国での経験）',
answer:'はい、母国（または日本）で〇〇のアルバイトを〇年間したことがあります。そこでは（※例：レジや接客 / 洗い場や調理補助）を担当していました。その経験を活かして、こちらのお店でも早く仕事を覚えて皆さんと協力して働きたいです。(※未経験の場合は「アルバイトは初めてですが、先輩の指示をよく聞いて一生懸命頑張ります」と答えます。)'},
{id:'rs-ja-4',industry:'restaurant',language:'ja',
question:'忙しい時に店長や先輩の指示が聞き取れなかったり、意味がわからなかったりした時はどうしますか？',
answer:'わからないまま自分で判断して動くとミスに繋がってしまうので、曖昧にせず、その場ですぐに「もう一度教えてください」と確認します。正しく指示を理解してから、正確に仕事をこなすように気をつけます。'},
{id:'rs-ja-5',industry:'restaurant',language:'ja',
question:'ランチタイムや週末は非常に忙しく、立ち仕事でスピードも求められますが、体力はありますか？',
answer:'はい、体力にはとても自信があります。普段から健康管理に気をつけており、学校の通学や日常生活でもよく動いています。忙しい時間帯でも焦らず、きびきびと元気に動いて、お店を盛り上げたいと思います。'},
{id:'rs-ja-6',industry:'restaurant',language:'ja',
question:'飲食業では衛生管理がとても重要です。髪型、爪、手洗いなどについて意識していることはありますか？',
answer:'はい、常に清潔に保つよう強く意識しています。爪は短く切り、勤務前や調理・接客の前には必ず念入りに手洗いを消毒を行います。また、異物混入を防ぐため、髪の毛が落ちないよう帽子やネットを正しく着用します。'},
{id:'rs-ja-7',industry:'restaurant',language:'ja',
question:'飲食店ではチームワークが重要です。他のスタッフと協力して働くために、何が大切だと思いますか？',
answer:'「大きな声での返事」と「思いやりのある声かけ」です。忙しい時こそ全員が連携できるよう、指示には大きな声で返事をし、状況を周りに伝えるための「声かけ」を大切にします。皆と仲良く、協力して働きます。'},
{id:'rs-ja-8',industry:'restaurant',language:'ja',
question:'もし料理を間違えて出してしまったり、お客様から注文と違うと言われたりしたら、どうしますか？',
answer:'まずはその場ですぐにお客様にお詫びをし、間違えた料理を一度下げます。自分で勝手に判断せず、すぐに店長や社員の方に状況を報告して、新しい料理の作り直しや対応の指示を仰ぎ、迅速に対応します。'},
{id:'rs-ja-9',industry:'restaurant',language:'ja',
question:'採用された場合、日本で、そして当社でどのくらい長く働きたいと考えていますか？',
answer:'はい、キャリアを積みながら、長く御社で貢献し続けたいと考えております。まずは数年間現場を極めて店長になり、その後は経営に近い役職や海外事業の展開などにも関わりたいです。御社とともに自分自身も成長し、長く会社を支える存在になりたいです。'},
{id:'rs-ja-10',industry:'restaurant',language:'ja',
question:'最後に、あなたから何か質問はありますか？',
answer:'ありがとうございます。お店のメニューを早く覚えたいのですが、おすすめの覚え方や、働く日までに事前に準備しておいたほうが良いことがあれば教えていただけますでしょうか。'},
  // ── 飲食 / Restaurant 英語──
{id:'rs-en-1',industry:'restaurant',language:'en',
question:'First, please introduce yourself briefly.',
answer:'My name is 〇〇. I come from 〇〇 (country). My strength is "being able to interact with people energetically and with a bright smile at all times." I want to learn Japanese customer service manners through this part-time job and contribute to the restaurant. Thank you for your time today.'},

{id:'rs-en-2',industry:'restaurant',language:'en',
question:'Out of many companies (restaurants), why did you want to work in the Japanese food service industry (our restaurant)?',
answer:'When I visited a restaurant in Japan before, not only was the food delicious, but the energetic greetings and speedy service of the staff really cheered me up. I applied because I want to be a part of the team and provide the best experience that makes customers smile along with delicious food.'},
{id:'rs-en-3',industry:'restaurant',language:'en',
question:'Do you have any past part-time job experience? (In Japan or your home country)',
answer:'Yes, I worked as a part-time 〇〇 for 〇 years in my home country (or Japan). There, I was in charge of (e.g., cashier and customer service / dishwashing and kitchen help). Utilizing that experience, I want to learn the job quickly here and work cooperatively with everyone.'},
{id:'rs-en-4',industry:'restaurant',language:'en',
question:'What would you do if you could not hear or understand the instructions from the manager or seniors when it is busy?',
answer:'If I act on my own judgment without understanding, it will lead to mistakes. Therefore, I will not leave it ambiguous and will immediately ask on the spot, "Could you please tell me one more time?" I will make sure to understand the instructions correctly before performing the job accurately.'},
{id:'rs-en-5',industry:'restaurant',language:'en',
question:'Lunch hours and weekends are very busy, requiring standing work and speed. Do you have enough stamina?',
answer:'Yes, I am very confident in my physical stamina. I take good care of my health daily and stay active. Even during busy hours, I will not panic, and I will move quickly and energetically to support the restaurant.'},
{id:'rs-en-6',industry:'restaurant',language:'en',
question:'Hygiene management is very important in the food industry. What do you keep in mind regarding hair, nails, and handwashing?',
answer:'Yes, I am highly aware of keeping clean at all times. I keep my nails short and always wash and sanitize my hands thoroughly before shifts and handling food. To prevent foreign object contamination, I will wear hats or hairnets correctly.'},
{id:'rs-en-7',industry:'restaurant',language:'en',
question:'Teamwork is essential in a restaurant. What do you think is important to cooperate with other staff?',
answer:'It is "answering with a loud voice" and "considerate communication." To ensure everyone works together during busy times, I will respond loudly to instructions and value sharing the situation with others. I will get along and work cooperatively with everyone.'},
{id:'rs-en-8',industry:'restaurant',language:'en',
question:'What would you do if you served the wrong dish or if a customer tells you it is different from what they ordered?',
answer:'First, I will apologize to the customer on the spot and take back the wrong dish. I will not make assumptions on my own; I will immediately report to the manager or staff, ask for instructions on remaking the dish, and handle it quickly.'},
{id:'rs-en-9',industry:'restaurant',language:'en',
question:'If hired as a full-time employee, how long do you plan to work in Japan and at our company?',
answer:'I would like to continue contributing to your company for a long time while building my career. First, I want to master the floor operations for a few years to become a store manager, and later get involved in management-level positions or overseas business expansion. I want to support the company for the long term.'},
{id:'rs-en-10',industry:'restaurant',language:'en',
question:'Finally, do you have any questions for me?',
answer:'Thank you. I want to memorize the restaurants menu quickly. Could you please tell me if there is a recommended way to learn it, or anything I should prepare before my first day?'},
  // ── 飲食 / Restaurant ネパール語──
{id:'rs-ne-1',industry:'restaurant',language:'ne',
question:'सुरुमा, कृपया आफ्नो संक्षिप्त परिचय दिनुहोस्।',
answer:'मेरो नाम 〇〇 हो। म 〇〇 (देश) बाट आएको हुँ। मेरो बलियो पक्ष भनेको "सधैं जोसका साथ र हँसिलो अनुहारले मानिसहरूसँग कुराकानी गर्नु" हो। यस पार्ट-टाइम काम मार्फत जापानी ग्राहक सेवाको तरिका सिकेर स्टोरलाई सहयोग गर्न चाहन्छु। आजको लागि धेरै धन्यवाद।'},
{id:'rs-ne-2',industry:'restaurant',language:'ne',
question:'धेरै कम्पनी (रेस्टुरेन्टहरू) मध्ये, तपाईं किन जापानको रेस्टुरेन्ट उद्योग (हाम्रो पसल) मा काम गर्न चाहनुहुन्छ?',
answer:'पहिले मैले जापानको एउटा रेस्टुरेन्टमा जाँदा, खाना स्वादिष्ट हुनुका साथै स्टाफको जोसिलो अभिवादन र छिटोछरितो सेवा देखेर मलाई धेरै ऊर्जा मिल्यो। म पनि यस पसलको एक हिस्सा बनेर स्वादिष्ट खानाका साथै ग्राहकहरूलाई खुसी बनाउने उत्कृष्ट समय प्रदान गर्न चाहन्छु, त्यसैले आवेदन दिएको हुँ।'},
{id:'rs-ne-3',industry:'restaurant',language:'ne',
question:'के तपाईंसँग पहिले पार्ट-टाइम काम (Arubaito) गरेको अनुभव छ? (जापानमा वा आफ्नो देशमा)',
answer:'हजुर, मैले आफ्नो देशमा (वा जापानमा) 〇〇 को काम 〇 वर्षजति गरेको छु। त्यहाँ मैले (उदाहरणका लागि: क्यासियर र ग्राहक सेवा / भाँडा माझ्ने र भान्साको सहयोग) को जिम्मेवारी सम्हालेको थिएँ। त्यो अनुभवलाई प्रयोग गरेर, यहाँ पनि चाँडै काम सिकेर सबैसँग मिलेर काम गर्न चाहन्छु।'},
{id:'rs-ne-4',industry:'restaurant',language:'ne',
question:'व्यस्त भएको बेला स्टोर म्यानेजर वा सिनियरको निर्देशन सुन्नु भएन वा बुझ्नु भएन भने के गर्नुहुन्छ?',
answer:'नबुझिकन आफ्नै निर्णयमा काम गर्दा गल्ती हुन सक्छ। त्यसैले, म त्यसै छोड्ने छैन र तुरुन्तै "कृपया मलाई फेरि एक पटक भनिदिनुहोस्" भनी सोध्नेछु। निर्देशन सही रूपमा बुझेर मात्र काम सही तरिकाले गर्न ध्यान दिनेछु।'},
{id:'rs-ne-5',industry:'restaurant',language:'ne',
question:'लन्चको समय र हप्ताको अन्त्यमा धेरै व्यस्त हुन्छ, उभिएर काम गर्नुपर्छ र छिटोछरितो हुनुपर्छ, के तपाईंसँग शारीरिक क्षमता छ?',
answer:'हजुर, मेरो शारीरिक क्षमतामा मलाई धेरै विश्वास छ। म सधैं आफ्नो स्वास्थ्यको ख्याल राख्छु र दैनिक जीवनमा पनि सक्रिय रहन्छु। व्यस्त समयमा पनि नआत्तिएर, छिटोछरितो र जोसका साथ काम गरेर पसललाई सहयोग गर्नेछु।'},
{id:'rs-ne-6',industry:'restaurant',language:'ne',
question:'रेस्टुरेन्ट उद्योगमा सरसफाइ व्यवस्थापन धेरै महत्त्वपूर्ण छ। कपाल, नङ र हात धुने बारे के ध्यान दिनुहुन्छ?',
answer:'हजुर, म सधैं सफा राख्न धेरै ध्यान दिन्छु। नङहरू छोटो काट्छु र काम सुरु गर्नु अघि सधैं राम्ररी हात धोएर स्यानिटाइज गर्छु। साथै, खानामा कपाल खस्न नदिनका लागि टोपी वा हेयरनेट सही तरिकाले लगाउनेछु।'},
{id:'rs-ne-7',industry:'restaurant',language:'ne',
question:'रेस्टुरेन्टमा टिमवर्क (Teamwork) महत्त्वपूर्ण हुन्छ। अन्य स्टाफहरूसँग मिलेर काम गर्न के कुरा आवश्यक छ जस्तो लाग्छ?',
answer:'"ठूलो स्वरमा जवाफ दिनु" र "एकअर्कालाई जानकारी गराउनु" हो। व्यस्त समयमा सबैजना मिलेर काम गर्न सकून् भन्नका लागि, म निर्देशनहरूको ठूलो स्वरमा जवाफ दिनेछु र अवस्थाबारे वरपरका साथीहरूलाई जानकारी गराउनेछु। म सबैसँग मिलेर काम गर्नेछु।'},
{id:'rs-ne-8',industry:'restaurant',language:'ne',
question:'यदि तपाईंले गल्तीले गलत खाना दिनुभयो वा ग्राहकले अर्डर गरेको भन्दा फरक भयो भन्नुभयो भने के गर्नुहुन्छ?',
answer:'पहिले म तुरुन्तै ग्राहकसँग माफी माग्नेछु र गलत खाना फिर्ता ल्याउनेछु। आफैं कुनै निर्णय नगरी, तुरुन्तै स्टोर म्यानेजर वा स्टाफलाई जानकारी गराउनेछु, र नयाँ खाना बनाउने वा उहाँहरूको निर्देशन अनुसार छिटो समाधान गर्नेछु।'},
{id:'rs-ne-9',industry:'restaurant',language:'ne',
question:'यदि पूर्ण-समय कर्मचारीको रूपमा नियुक्त हुनुभयो भने, जापानमा र यस कम्पनीमा कति समयसम्म काम गर्ने सोच्नुभएको छ?',
answer:'हजुर, म आफ्नो करियर बनाउँदै यस कम्पनीमा लामो समयसम्म योगदान दिन चाहन्छु। पहिले म केही वर्ष कार्यस्थलको काममा निपुण भएर स्टोर म्यानेजर बन्नेछु, र त्यसपछि व्यवस्थापन स्तरको पद वा वैदेशिक व्यवसाय विस्तार जस्ता कामहरूमा संलग्न हुन चाहन्छु। कम्पनीसँगै आफ्नो पनि विकास गर्दै लामो समयसम्म कम्पनीलाई बलियो बनाउने व्यक्ति बन्न चाहन्छु।'},
{id:'rs-ne-10',industry:'restaurant',language:'ne',
question:'अन्त्यमा, तपाईंको तائفबाट केहि सोध्नु छ?',
answer:'धन्यवाद। म पसलको मेनु चाँडै सम्झन चाहन्छु। यसलाई सम्झने कुनै राम्रो तरिका छ कि, वा काम सुरु गर्नु अघि मैले तयारी गर्नुपर्ने केहि कुरा छ भने कृपया बताइदिनुहुन्छ कि?'},
  // ── 飲食 / Restaurant ベトナム語──
{id:'rs-vi-1',industry:'restaurant',language:'vi',
question:'Trước tiên, xin vui lòng tự giới thiệu ngắn gọn về bản thân.',
answer:'Tôi tên là 〇〇, đến từ 〇〇 (tên quốc gia). Điểm mạnh của tôi là "luôn có thể tiếp xúc với mọi người một cách tràn đầy năng lượng và với nụ cười rạng rỡ". Tôi muốn thông qua công việc làm thêm này để học hỏi cung cách phục vụ của Nhật Bản và đóng góp cho quán. Rất mong nhận được sự giúp đỡ.'},
{id:'rs-vi-2',industry:'restaurant',language:'vi',
question:'Trong số nhiều công ty (quán ăn), tại sao bạn lại muốn làm việc trong ngành ẩm thực Nhật Bản (quán của chúng tôi)?',
answer:'Trước đây khi đến một quán ăn ở Nhật, tôi không chỉ thấy món ăn ngon mà còn nhận được nguồn năng lượng tích cực từ lời chào hỏi nồng nhiệt và sự phục vụ nhanh nhẹn của nhân viên. Tôi muốn trở thành một thành viên của quán, mang lại cho khách hàng khoảng thời gian tuyệt vời nhất để họ có thể mỉm cười bên cạnh những món ăn ngon.'},
{id:'rs-vi-3',industry:'restaurant',language:'vi',
question:'Từ trước đến nay bạn đã từng có kinh nghiệm làm công việc làm thêm nào chưa? (Ở Nhật hoặc ở nước của bạn)',
answer:'Vâng, tôi đã từng làm công việc làm thêm về 〇〇 trong 〇 năm ở nước tôi (hoặc ở Nhật). Ở đó, tôi đã đảm nhận vị trí (Ví dụ: thu ngân và tiếp khách / rửa bát và phụ bếp). Phát huy kinh nghiệm đó, tôi muốn nhanh chóng học hỏi công việc tại quán và hợp tác làm việc cùng mọi người.'},
{id:'rs-vi-4',industry:'restaurant',language:'vi',
question:'Khi quán bận rộn, nếu bạn không nghe rõ hoặc không hiểu chỉ thị của cửa hàng trưởng hay các anh chị đi trước thì bạn sẽ làm gì?',
answer:'Nếu không hiểu mà tự ý phán đoán rồi hành động thì sẽ dẫn đến sai sót. Do đó, tôi sẽ không đoán mò mà lập tức hỏi lại ngay tại chỗ là: "Xin vui lòng chỉ lại cho tôi một lần nữa ạ". Tôi sẽ chú ý để hiểu đúng chỉ thị rồi mới thực hiện công việc một cách chính xác.'},
{id:'rs-vi-5',industry:'restaurant',language:'vi',
question:'Giờ ăn trưa và cuối tuần rất bận rộn, công việc đòi hỏi phải đứng suốt và làm việc nhanh nhẹn, bạn có thể lực không?',
answer:'Vâng, tôi rất tự tin vào thể lực của mình. Hàng ngày tôi đều chú ý quản lý sức khỏe và vận động nhiều trong cuộc sống. Ngay cả vào những khung giờ bận rộn, tôi cũng sẽ không cuống mà di chuyển nhanh nhẹn, đầy năng lượng để giúp quán hoạt động tốt hơn.'},
{id:'rs-vi-6',industry:'restaurant',language:'vi',
question:'Trong ngành ẩm thực, việc quản lý vệ sinh là cực kỳ quan trọng. Bạn có lưu ý gì về đầu tóc, móng tay và việc rửa tay không?',
answer:'Vâng, tôi luôn ý thức cao về việc giữ gìn vệ sinh sạch sẽ. Tôi luôn cắt ngắn móng tay, thực hiện rửa tay và sát khuẩn kỹ lưỡng trước ca làm việc cũng như trước khi chế biến/phục vụ. Để tránh dị vật lẫn vào thức ăn, tôi sẽ đội mũ hoặc lưới bao tóc đúng quy định.'},
{id:'rs-vi-7',industry:'restaurant',language:'vi',
question:'Tại quán ăn, tinh thần làm việc nhóm là rất quan trọng. Bạn nghĩ điều gì là cần thiết để hợp tác tốt với các nhân viên khác?',
answer:'Đó là "thưa gửi, phản hồi rõ ràng bằng giọng lớn" và "chủ động nói chuyện, nhắc nhở nhau". Nhất là lúc bận rộn, để mọi người phối hợp nhịp nhàng, tôi sẽ trả lời to khi nhận chỉ thị và chú trọng việc thông báo tình hình xung quanh. Tôi sẽ hòa đồng và hợp tác với mọi người.'},
{id:'rs-vi-8',industry:'restaurant',language:'vi',
question:'Nếu bạn lỡ mang nhầm món hoặc bị khách hàng phàn nàn rằng món ăn khác với món đã gọi, bạn sẽ làm gì?',
answer:'Trước hết, tôi sẽ lập tức xin lỗi khách hàng ngay tại chỗ và xin phép thu lại món bị nhầm. Tôi sẽ không tự ý quyết định mà báo cáo ngay tình hình với cửa hàng trưởng hoặc nhân viên chính thức để xin chỉ thị làm lại món mới hoặc hướng xử lý, sau đó giải quyết nhanh chóng.'},
{id:'rs-vi-9',industry:'restaurant',language:'vi',
question:'Nếu được tuyển dụng làm nhân viên chính thức, bạn dự định sẽ làm việc ở Nhật Bản và tại công ty chúng tôi trong bao lâu?',
answer:'Vâng, tôi mong muốn được cống hiến lâu dài cho công ty song song với việc phát triển sự nghiệp của bản thân. Trước hết, tôi muốn làm thật tốt công việc tại quán trong vài năm để trở thành cửa hàng trưởng, sau đó muốn tham gia vào các vị trí quản lý cấp cao hoặc phát triển mảng kinh doanh nước ngoài. Tôi muốn bản thân mình cùng phát triển với công ty và trở thành chỗ dựa lâu dài cho công ty.'},
{id:'rs-vi-10',industry:'restaurant',language:'vi',
question:'Cuối cùng, bạn có câu hỏi nào dành cho tôi không?',
answer:'Tôi xin cảm ơn ạ. Tôi muốn nhanh chóng học thuộc thực đơn của quán, không biết anh/chị có thể chia sẻ cách nào dễ nhớ nhất, hoặc có điều gì tôi nên chuẩn bị trước cho đến ngày đi làm không ạ?'},
  // ── 飲食 / Restaurant ミャンマー語──
{id:'rs-my-1',industry:'restaurant',language:'my',
question:'ပထမဦးဆုံး အနေနဲ့ မိမိကိုယ်ကို အကျဉ်းချုပ် မိတ်ဆက်ပေးပါ။',
answer:'ကျွန်တော်/ကျွန်မနာမည် 〇〇 ဖြစ်ပါတယ်။ 〇〇 (နိုင်ငံ) ကနေ လာခဲ့တာပါ။ ကျွန်တော်/ကျွန်မရဲ့ အားသာချက်ကတော့ "ဘယ်အချိန်မဆို တက်တက်ကြွကြွနဲ့ အပြုံးချိုချိုနဲ့ လူတွေကို ဆက်ဆံနိုင်ခြင်း" ဖြစ်ပါတယ်။ အချိန်ပိုင်းအလုပ်ကနေတစ်ဆင့် ဂျပန်ရဲ့ ဝန်ဆောင်မှုပုံစံတွေကို လေ့လာပြီး ဆိုင်အတွက် အားတစ်ခုဖြစ်ချင်ပါတယ်။ ဒီနေ့အတွက် ကျေးဇူးတင်ပါတယ်။'},
{id:'rs-my-2',industry:'restaurant',language:'my',
question:'ကုမ္ပဏီတွေ (ဆိုင်တွေ) အများကြီးထဲကမှ ဘာကြောင့် ဂျပန်ရဲ့ စားသောက်ကုန်လုပ်ငန်း (ကျွန်တော်တို့ဆိုင်) မှာ အလုပ်လုပ်ချင်ရတာလဲ။',
answer:'အရင်က ဂျပန်က စားသောက်ဆိုင်တစ်ဆိုင်ကို သွားခဲ့တုန်းက အစားအသောက် ကောင်းမွန်ရုံတင်မကဘဲ ဝန်ထမ်းတွေရဲ့ တက်ကြွတဲ့ နှုတ်ဆက်သံနဲ့ မြန်ဆန်သွက်လက်တဲ့ ဝန်ဆောင်မှုတွေကြောင့် စိတ်ခွန်အားရရှိခဲ့လို့ပါ။ ကျွန်တော်/ကျွန်မလည်း ဆိုင်ရဲ့ ဝန်ထမ်းတစ်ယောက်အနေနဲ့ အရသာရှိတဲ့ အစားအသောက်တွေနဲ့အတူ ဝယ်သူတွေ ပြုံးပျော်နိုင်မယ့် အကောင်းဆုံးအချိန်တွေကို ပေးစွမ်းချင်တဲ့အတွက် လျှောက်ထားရခြင်း ဖြစ်ပါတယ်။'},
{id:'rs-my-3',industry:'restaurant',language:'my',
question:'အခုအချိန်ထိ အချိန်ပိုင်းအလုပ် (အာဘိုက်) လုပ်ဖူးတဲ့ အတွေ့အကြုံ ရှိပါသလား။ (ဂျပန်မှာ ဒါမှမဟုတ် မိခင်နိုင်ငံမှာ)',
answer:'ဟုတ်ကဲ့၊ မိခင်နိုင်ငံ (သို့မဟုတ် ဂျပန်) မှာ 〇〇 အလုပ်ကို 〇 နှစ်လောက် လုပ်ခဲ့ဖူးပါတယ်။ အဲဒီမှာ (ဥပမာ- ငွေကိုင်နဲ့ ဧည့်ကြို / ပန်းကန်ဆေးနဲ့ မီးဖိုချောင်ကူညီသူ) အဖြစ် တာဝန်ယူခဲ့ပါတယ်။ အဲဒီအတွေ့အကြုံကို သုံးပြီး ဒီဆိုင်မှာလည်း အလုပ်ကို မြန်မြန်သင်ယူကာ အားလုံးနဲ့ ပူးပေါင်းလုပ်ဆောင်သွားချင်ပါတယ်။'},
{id:'rs-my-4',industry:'restaurant',language:'my',
question:'အလုပ်ရှုပ်နေတဲ့အချိန်မှာ ဆိုင်မန်နေဂျာ ဒါမှမဟုတ် စီနီယာတွေရဲ့ လမ်းညွှန်ချက်ကို သေချာမကြားရတာမျိုး၊ အဓိပ္ပာယ်နားမလည်တာမျိုး ဖြစ်လာရင် ဘယ်လိုလုပ်မလဲ။',
answer:'နားမလည်ဘဲ ကိုယ့်သဘောနဲ့ကိုယ် ဆုံးဖြတ်လုပ်ကိုင်ရင် အမှားအယွင်း ဖြစ်နိုင်လို့ပါ။ ဒါကြောင့် ဝေဝါးဝါးမထားဘဲ အဲဒီနေရာမှာတင် "နောက်တစ်ခေါက်လောက် ပြန်ပြောပြပေးပါ" လို့ ချက်ချင်း မေးမြန်းပါမယ်။ လမ်းညွှန်ချက်ကို သေချာနားလည်ပြီးမှ အလုပ်ကို တိတိကျကျ လုပ်ဆောင်နိုင်အောင် ဂရုစိုက်သွားပါမယ်။'},
{id:'rs-my-5',industry:'restaurant',language:'my',
question:'နေ့လယ်စာအချိန်နဲ့ စနေ၊ တနင်္ဂနွေတွေက အရမ်းအလုပ်ရှုပ်ပြီး မတ်တပ်ရပ်လုပ်ရတဲ့အပြင် မြန်ဆန်မှုလည်း လိုအပ်ပါတယ်။ လူကော ခံနိုင်ရည်ရှိပါသလား။',
answer:'ဟုတ်ကဲ့၊ ကျန်းမာရေး ကြံ့ခိုင်မှုပိုင်းမှာ အရမ်းယုံကြည်ချက်ရှိပါတယ်။ ပုံမှန်လည်း ကျန်းမာရေးကို ဂရုစိုက်နေပြီး နေ့စဉ်ဘဝမှာလည်း တက်ကြွလှုပ်ရှားပါတယ်။ အလုပ်ရှုပ်တဲ့အချိန်တွေမှာတောင် မပြာယာဘဲ သွက်သွက်လက်လက်နဲ့ တက်တက်ကြွကြွ လှုပ်ရှားပြီး ဆိုင်ကို ကူညီပေးသွားပါမယ်။'},
{id:'rs-my-6',industry:'restaurant',language:'my',
question:'စားသောက်ကုန်လုပ်ငန်းမှာ သန့်ရှင်းရေးက အရမ်းအရေးကြီးပါတယ်။ ဆံပင်၊ လက်သည်း၊ လက်ဆေးတာတွေနဲ့ ပတ်သက်ပြီး ဂရုစိုက်တာမျိုး ရှိပါသလား။',
answer:'ဟုတ်ကဲ့၊ အမြဲတမ်း သန့်သန့်ရှင်းရှင်းရှိနေဖို့ အထူးဂရုစိုက်ပါတယ်။ လက်သည်းကို တိုတိုညှပ်ပြီး အလုပ်မဆင်းခင်နဲ့ အစားအသောက်မကိုင်တွယ်ခင်မှာ မဖြစ်မနေ လက်ကို သေချာဆေးပြီး ပိုးသတ်ပါတယ်။ ပြီးတော့ အစားအသောက်ထဲ မလိုလားအပ်တဲ့အရာတွေ မပါသွားအောင် ဆံပင်မကျစေဖို့ ဦးထုပ် သို့မဟုတ် ဆံပင်ကွန်ရက်ကို စနစ်တကျ ဝတ်ဆင်ပါမယ်။'},
{id:'rs-my-7',industry:'restaurant',language:'my',
question:'စားသောက်ဆိုင်မှာ Teamwork က အရမ်းအရေးကြီးပါတယ်။ အခြားဝန်ထမ်းတွေနဲ့ ပူးပေါင်းလုပ်ဆောင်ဖို့ ဘာက အရေးကြီးဆုံးလို့ ထင်ပါသလဲ။',
answer:'"အသံကျယ်ကျယ်နဲ့ ပြန်ထူးတာ" နဲ့ "အချင်းချင်း အသိပေးစကားပြောတာ" ဖြစ်ပါတယ်။ အလုပ်ရှုပ်နေတဲ့အချိန်မျိုးမှာ အားလုံး ဟန်ချက်ညီညီ လုပ်ဆောင်နိုင်ဖို့ လမ်းညွှန်ချက်တွေကို အသံကျယ်ကျယ်နဲ့ ပြန်ထူးပြီး အခြေအနေတွေကို ဘေးလူသိအောင် အော်ပြောပေးဖို့ကို အလေးထားပါမယ်။ အားလုံးနဲ့ သဟဇာတဖြစ်အောင် ပူးပေါင်းလုပ်ဆောင်သွားပါမယ်။'},
{id:'rs-my-8',industry:'restaurant',language:'my',
question:'တကယ်လို့ ဟင်းအော်ဒါမှားချမိတာမျိုး ဒါမှမဟုတ် ဝယ်သူက မှာထားတာနဲ့မတူဘူးလို့ ပြောလာရင် ဘယ်လိုလုပ်မလဲ။',
answer:'ပထမဦးဆုံးအနေနဲ့ အဲဒီနေရာမှာတင် ဝယ်သူကို ချက်ချင်းတောင်းပန်ပြီး မှားသွားတဲ့ဟင်းကို ပြန်သိမ်းပါမယ်။ ကိုယ့်သဘောနဲ့ကိုယ် မဆုံးဖြတ်ဘဲ ဆိုင်မန်နေဂျာ သို့မဟုတ် တာဝန်ခံဝန်ထမ်းဆီ ချက်ချင်းအကြောင်းကြားပြီး ဟင်းအသစ်ပြန်လုပ်ဖို့နဲ့ လမ်းညွှန်ချက်အတိုင်း အမြန်ဆုံး ဖြေရှင်းဆောင်ရွက်သွားပါမယ်။'},
{id:'rs-my-9',industry:'restaurant',language:'my',
question:'အမြဲတမ်းဝန်ထမ်းအဖြစ် ခန့်အပ်ခံရရင် ဂျပန်မှာရော၊ ကျွန်တော်တို့ကုမ္ပဏီမှာရော ဘယ်လောက်အထိ ရေရှည်လုပ်ကိုင်သွားဖို့ စဉ်းစားထားပါသလဲ။',
answer:'ဟုတ်ကဲ့၊ မိမိရဲ့ Career ကို တည်ဆောက်ရင်း လူကြီးမင်းတို့ကုမ္ပဏီမှာ ရေရှည်အကျိုးပြုသွားချင်ပါတယ်။ ပုံမှန်အားဖြင့် ပထမနှစ်အနည်းငယ်မှာ လုပ်ငန်းခွင်ကို အပိုင်နိုင်ဆုံးဖြစ်အောင်လုပ်ပြီး ဆိုင်မန်နေဂျာဖြစ်လာအောင် ကြိုးစားပါမယ်၊ အဲဒီနောက်ပိုင်းမှာတော့ စီမံခန့်ခွဲမှုပိုင်းဆိုင်ရာ ရာထူးတွေ ဒါမှမဟုတ် ပြည်ပလုပ်ငန်းချဲ့ထွင်မှုတွေမှာ ပါဝင်ဆောင်ရွက်သွားချင်ပါတယ်။ ကုမ္ပဏီနဲ့အတူ ကိုယ်တိုင်လည်း တိုးတက်လာပြီး ကုမ္ပဏီကို ရေရှည်ထောက်ပံ့ပေးနိုင်တဲ့သူ ဖြစ်လာချင်ပါတယ်။'},
{id:'rs-my-10',industry:'restaurant',language:'my',
question:'နောက်ဆုံးအနေနဲ့ မေးချင်တာ ရှိပါသလား။',
answer:'ကျေးဇူးတင်ပါတယ်။ ဆိုင်ရဲ့ Menu တွေကို မြန်မြန်မှတ်မိချင်လို့ပါ၊ အကြံပြုချင်တဲ့ မှတ်သားနည်းမျိုး ရှိရင်ဖြစ်ဖြစ်၊ အလုပ်မဆင်းခင် ကြိုတင်ပြင်ဆင်ထားသင့်တာမျိုး ရှိရင်ဖြစ်ဖြစ် ပြောပြပေးနိုင်မလား ခင်ဗျာ/ရှင့်။'},



  // ── ドライバー / Driver 日本語──
{id:'dr-ja-1',industry:'driver',language:'ja',
question:'最初に、簡単に自己紹介をお願いします。',
answer:'〇〇と申します。〇〇（国名）から参りました。私の強みは「時間を守り、責任を持って物事に取り組めること」です。配送の仕事を通じて、確実にお客様へお荷物をお届けし、会社の信頼に貢献したいと考えています。本日はよろしくお願いいたします。'},
{id:'dr-ja-2',industry:'driver',language:'ja',
question:'なぜ数ある会社の中で、日本の配送・ドライバー業界（当社）で働きたいと思ったのですか？',
answer:'日本の配送サービスは、時間が正確で荷物の扱いがとても丁寧であることに感動したからです。私もドライバーの一員として「安全第一」で荷物を届け、人々の生活を支えるインフラの一部として社会に貢献したいと思い志望いたしました。'},
{id:'dr-ja-3',industry:'driver',language:'ja',
question:'現在、日本で運転できる有効な免許証を持っていますか？また、運転の経験はどのくらいありますか？',
answer:'はい、日本の普通自動車運転免許を持っています。取得してから〇年が経ち、普段から（または母国でも）日常的に運転をしています。これまで無事故・無違反ですので、業務でも安全運転を徹底します。'},
{id:'dr-ja-4',industry:'driver',language:'ja',
question:'母国と日本での交通ルールの違いや、運転するときに特に気をつけていることはありますか？',
answer:'母国とは（※例：通行帯が逆 / バイクが非常に多い）という違いがあります。日本では「車は左側通行」であることや、歩行者優先を徹底し、狭い道や見通しの悪い交差点では必ず一時停止して安全を確認することを意識しています。'},
{id:'dr-ja-5',industry:'driver',language:'ja',
question:'この地域の地理（道）には詳しいですか？また、ナビアプリや地図を使いこなせますか？',
answer:'まだ完全にすべての道を覚えているわけではありませんが、スマホのナビアプリや地図を正確に使うことができます。ルートを事前に確認し、効率よく安全に配送できるよう工夫します。毎日走ることで、地域の道も早く覚えます。'},
{id:'dr-ja-6',industry:'driver',language:'ja',
question:'ドライバーの仕事では、勤務前のアルコールチェックや規則を守ることが義務づけられていますが、意識していることはありますか？',
answer:'はい、プロのドライバーとしてルールを遵守することは当然の義務だと考えています。勤務前日の夜は飲酒を絶対に控え、十分な睡眠をとります。毎日のアルコールチェックや車両点検も怠らずに行い、会社とお客様の信頼を守るために責任を持って行動します。'},
{id:'dr-ja-7',industry:'driver',language:'ja',
question:'渋滞で配達が遅れそうになったり、配送先への道に迷ってしまったりした時はどうしますか？',
answer:'自分で解決しようと焦ってスピードを出したりせず、まずは安全な場所に車を停めます。そして、すぐに会社（運行管理者）に連絡して状況を報告し、お客様への連絡やルートの指示を仰いで、冷静に対応します。'},
{id:'dr-ja-8',industry:'driver',language:'ja',
question:'荷物の積み下ろしは体力を使い、夏の暑さや冬の寒さの中での運転もありますが、体調管理は大丈夫ですか？',
answer:'はい、大丈夫です。普段から十分な睡眠と食事を摂るよう心がけており、体力には自信があります。業務前には必ず自分の体調をチェックし、万全の状態で安全運転と配送業務を行えるよう、自己管理を徹底します。'},
{id:'dr-ja-9',industry:'driver',language:'ja',
question:'ドライバーはお客様と直接会うため「会社の顔」になりますが、接客時に意識することはありますか？',
answer:'はい、私の印象がそのまま会社の信頼に繋がると考えています。そのため、お届け先では必ず相手の目を見て明るく挨拶をし、丁寧な言葉遣いと言葉のキャッチボールを大切にします。また、身だしなみを清潔に保ち、お客様に「この会社に頼んで良かった」と思っていただけるよう意識して対応します。'},
{id:'dr-ja-10',industry:'driver',language:'ja',
question:'最後に、あなたから何か質問はありますか？',
answer:'ありがとうございます。配送ドライバーとして御社で早く一人前になりたいのですが、今のうちに確認しておくべき地域の主要な道路や、安全運転のために特に注意すべき点があれば教えていただけますでしょうか。'},

  // ── ドライバー / Driver 英語──
{id:'dr-en-1',industry:'driver',language:'en',
question:'First, please introduce yourself briefly.',
answer:'My name is 〇〇. I come from 〇〇 (country). My strength is "being punctual and taking responsibility in everything I do." Through this delivery job, I want to deliver packages reliably to customers and contribute to the companys trust. Thank you for your time today.'},
{id:'dr-en-2',industry:'driver',language:'en',
question:'Out of many companies, why did you want to work in the Japanese delivery/driver industry (our company)?',
answer:'I was impressed by how Japanese delivery services are punctual and handle packages very carefully. I applied because I want to deliver packages as a driver with a "safety-first" mindset and contribute to society as part of the infrastructure supporting peoples lives.'},
{id:'dr-en-3',industry:'driver',language:'en',
question:'Do you currently hold a valid drivers license to drive in Japan? Also, how much driving experience do you have?',
answer:'Yes, I have a Japanese ordinary motor vehicle drivers license. It has been 〇 years since I got it, and I drive on a daily basis (or did so in my home country). I have a clean driving record with no accidents or violations, so I will ensure safe driving at work.'},
{id:'dr-en-4',industry:'driver',language:'en',
question:'Are there any differences in traffic rules between your country and Japan, and what do you pay special attention to when driving?',
answer:'The difference is that (e.g., driving lanes are opposite / there are many motorbikes) compared to my country. In Japan, I strictly follow "keep left" and pedestrian priority, making sure to come to a complete stop and check for safety at narrow roads or intersections with poor visibility.'},
{id:'dr-en-5',industry:'driver',language:'en',
question:'Are you familiar with the geography (roads) of this area? Also, can you use navigation apps or maps proficiently?',
answer:'I havenot memorized all the roads completely yet, but I can use smartphone navigation apps and maps accurately. I will check the route in advance to deliver efficiently and safely. By driving every day, I will learn the local roads quickly.'},
{id:'dr-en-6',industry:'driver',language:'en',
question:'In a drivers job, alcohol checks before shifts and following rules are mandatory. What do you keep in mind regarding this?',
answer:'Yes, I believe that complying with rules is a natural duty as a professional driver. I strictly avoid drinking alcohol the night before a shift and make sure to get enough sleep. I will never neglect daily alcohol checks and vehicle inspections, and I will act responsibly to protect the trust of the company and customers.'},
{id:'dr-en-7',industry:'driver',language:'en',
question:'What would you do if a delivery is likely to be delayed due to a traffic jam, or if you get lost on the way?',
answer:'I will not panic and speed up to solve it myself; first, I will park the car in a safe place. Then, I will immediately contact the company (supervisor) to report the situation and ask for instructions on contacting the customer or routes.'},
{id:'dr-en-8',industry:'driver',language:'en',
question:'Loading and unloading packages takes physical strength, and you have to drive in summer heat and winter cold. Are you okay with health management?',
answer:'Yes, I will be fine. I always make sure to get enough sleep and proper meals, and I am confident in my stamina. I check my health before shifts and manage myself strictly to perform safe driving and delivery tasks in perfect condition.'},
{id:'dr-en-9',industry:'driver',language:'en',
question:'Drivers meet customers directly, so you will be the "face of the company." What will you keep in mind when interacting with customers?',
answer:'Yes, I believe that my impression directly directly reflects the companys credibility. Therefore, at the delivery destination, I will always look into the customers eyes, greet them brightly, and value polite language and clear communication. I will also keep my appearance clean and interact with them so that customers will feel, "I am glad I chose this company."'},
{id:'dr-en-10',industry:'driver',language:'en',
question:'Finally, do you have any questions for me?',
answer:'Thank you. I want to become a full-fledged delivery driver at your company quickly. Could you please tell me if there are major local roads I should check now, or specific points I should be particularly careful about for safe driving?'},
  // ── ドライバー / Driver ネパール語──
{id:'dr-ne-1',industry:'driver',language:'ne',
question:'सुरुमा, कृपया आफ्नो संक्षिप्त परिचय दिनुहोस्।',
answer:'मेरो नाम 〇〇 हो। म 〇〇 (देश) बाट आएको हुँ। मेरो बलियो पक्ष भनेको "समयको पालना गर्नु र जिम्मेवारीका साथ काम गर्नु" हो। डेलिभरीको काम मार्फत ग्राहकहरूलाई सुरक्षित रूपमा सामान पुर्‍याएर कम्पनीको विश्वास बढाउन योगदान दिन चाहन्छु। आजको लागि धेरै धन्यवाद।'},
{id:'dr-ne-2',industry:'driver',language:'ne',
question:'धेरै कम्पनीहरू मध्ये, तपाईं किन जापानको डेलिभरी/ड्राइभर उद्योग (हाम्रो कम्पनी) मा काम गर्न चाहनुहुन्छ?',
answer:'जापानको डेलिभरी सेवामा समयको पक्का हुनु र सामानहरू धेरै होसियारीपूर्वक ओसारपसार गर्ने तरिका देखेर म प्रभावित भएँ। म पनि एक ड्राइभरको रूपमा "सुरक्षा पहिलो" भन्ने भावनाका साथ सामान पुर्‍याउन र मानिसहरूको जीवनलाई सहज बनाउने पूर्वाधारको हिस्सा बनेर समाजमा योगदान दिन चाहन्छु, त्यसैले आवेदन दिएको हुँ।'},
{id:'dr-ne-3',industry:'driver',language:'ne',
question:'के तपाईंसँग हाल जापानमा गाडी चलाउन मिल्ने वैध लाइसेन्स छ? साथै, गाडी चलाएको अनुभव कति छ?',
answer:'हजुर, मसंग जापानी साधारण सवारी चालक अनुमति पत्र (लाइसेन्स) छ। लाइसेन्स लिएको 〇 वर्ष भयो र म नियमित रूपमा (वा आफ्नो देशमा पनि) गाडी चलाउँछु। अहिलेसम्म कुनै दुर्घटना वा नियम उल्लंघन गरेको छैन, त्यसैले काममा पनि सुरक्षालाई पूर्ण रूपमा ध्यान दिनेछु।'},
{id:'dr-ne-4',industry:'driver',language:'ne',
question:'तपाईंको देश र जापानको ट्राफिक नियममा के फरक छ, र गाडी चलाउँदा विशेष गरी के कुरामा ध्यान दिनुहुन्छ?',
answer:'मेरो देशको तुलनामा यहाँ (उदाहरणका लागि: बाटोको उल्टो तर्फबाट गाडी चल्ने / मोटरसाइकल धेरै हुने) फरक छ। जापानमा "गाडी बायाँ तर्फबाट चलाउने" र पैदल यात्रीलाई प्राथमिकता दिने नियमलाई पालना गर्दै, साँघुरो बाटो वा नदेखिने चोकहरूमा अनिवार्य रूपमा गाडी रोकेर सुरक्षा जाँच गर्ने गरेको छु।'},
{id:'dr-ne-5',industry:'driver',language:'ne',
question:'के तपाईंलाई यस क्षेत्रको भूगोल (बाटो) को बारेमा थाहा छ? साथै, नेभिगेसन एप (GPS) वा नक्सा राम्ररी चलाउन सक्नुहुन्छ?',
answer:'मैले अझै सबै बाटाहरू पूर्ण रूपमा सम्झिसकेको त छैन, तर म मोबाइलको नेभिगेसन एप र नक्सा सही तरिकाले चलाउन सक्छु। बाटो पहिले नै जाँच गरेर छिटो र सुरक्षित रूपमा सामान पुर्‍याउने प्रयास गर्नेछु। हरेक दिन गाडी चलाउँदा यहाँका बाटाहरू पनि चाँडै सिक्नेछु।'},
{id:'dr-ne-6',industry:'driver',language:'ne',
question:'ड्राइभरको काममा, सिफ्ट सुरु हुनु अघि अल्कोहल चेकिङ (रक्सी खाएको नखाएको जाँच) र नियमहरूको पालना गर्नु अनिवार्य हुन्छ, यस बारे के ध्यान दिनुहुन्छ?',
answer:'हजुर, एक व्यावसायिक ड्राइभरको रूपमा नियमहरूको पालना गर्नु मेरो स्वाभाविक कर्तव्य हो भन्ने ठान्छु। कामको अघिल्लो रात म रक्सी कत्ति पनि पिउने छैन र पर्याप्त सुत्नेछु। दैनिक अल्कोहल चेकिङ र गाडीको जाँच गर्न कहिल्यै अल्छी गर्ने छैन, र कम्पनी र ग्राहकहरूको विश्वास जोगाउन जिम्मेवारीका साथ काम गर्नेछु।'},
{id:'dr-ne-7',industry:'driver',language:'ne',
question:'ट्राफिक जामका कारण डेलिभरी ढिलो हुन लागेमा वा बाटो बिर्सिएमा तपाईं के गर्नुहुन्छ?',
answer:'आफैं समाधान गर्न हतारिएर गाडीको गति बढाउने छैन, पहिले सुरक्षित ठाउँमा गाडी रोक्नेछु। त्यसपछि तुरुन्तै कम्पनी (सुपरभाइजर) मा फोन गरेर अवस्थाबारे जानकारी गराउनेछु, र ग्राहकलाई जानकारी गराउने वा बाटोको निर्देशन मागेर शान्त भई समाधान गर्नेछु।'},
{id:'dr-ne-8',industry:'driver',language:'ne',
question:'सामान लोड-अनलोड गर्दा शारीरिक श्रम पर्छ, र गर्मी वा जाडो मौसममा पनि गाडी चलाउनुपर्छ, के स्वास्थ्य व्यवस्थापन गर्न सक्नुहुन्छ?',
answer:'हजुर, सक्छु। म सधैं पर्याप्त सुत्ने र राम्रो खाना खाने कुरामा ध्यान दिन्छु, त्यसैले शारीरिक क्षमतामा विश्वास छ। काम सुरु गर्नु अघि म सधैं आफ्नो स्वास्थ्य जाँच गर्नेछु र पूर्ण रूपमा स्वस्थ अवस्थामा सुरक्षित ड्राइभिङ र डेलिभरी गर्न आत्म-व्यवस्थापन गर्नेछु।'},
{id:'dr-ne-9',industry:'driver',language:'ne',
question:'ड्राइभरले ग्राहकहरूलाई प्रत्यक्ष भेट्ने भएकाले तपाईं "कम्पनीको अनुहार" हुनुहुनेछ, ग्राहकसँग कुरा गर्दा के कुरामा ध्यान दिनुहुन्छ?',
answer:'हजुर, मेरो छविले नै कम्पनीको विश्वास निर्धारण गर्छ भन्ने मलाई थाहा छ। त्यसैले, सामान पुर्‍याउने ठाउँमा म सधैं ग्राहकको आँखामा हेरेर हँसिलो अभिवादन गर्नेछु, र विनम्र भाषा तथा स्पष्ट कुराकानीलाई महत्त्व दिनेछु। साथै, आफ्नो हुलिया सफा राख्नेछु र ग्राहकहरूले "यो कम्पनीलाई काम दिएर राम्रो भयो" भन्ने महसुस गरुन् भन्ने सोचेर व्यवहार गर्नेछु।'},
{id:'dr-ne-10',industry:'driver',language:'ne',
question:'अन्त्यमा, तपाईंको तर्फबाट केहि सोध्नु छ?',
answer:'धन्यवाद। म यहाँको कम्पनीमा एक असल डेलिभरी ड्राइभरको रूपमा चाँडै स्थापित हुन चाहन्छु। मैले अहिल्यै हेरिरख्नुपर्ने यस क्षेत्रका मुख्य सडकहरू वा सुरक्षित ड्राइभिङका लागि विशेष ध्यान दिनुपर्ने कुराहरू केहि छन् भने कृपया बताइदिनुहुन्छ कि?'},
  // ── ドライバー / Driver ベトナム語──
{id:'dr-vi-1',industry:'driver',language:'vi',
question:'Trước tiên, xin vui lòng tự giới thiệu ngắn gọn về bản thân.',
answer:'Tôi tên là 〇〇, đến từ 〇〇 (tên quốc gia). Điểm mạnh của tôi là "luôn đúng giờ và làm việc có trách nhiệm". Thông qua công việc giao hàng này, tôi muốn giao hàng đến tay khách hàng một cách chuẩn xác và đóng góp vào uy tín của công ty. Rất mong nhận được sự giúp đỡ.'},
{id:'dr-vi-2',industry:'driver',language:'vi',
question:'Trong số nhiều công ty, tại sao bạn lại muốn làm việc trong ngành giao hàng/tài xế tại Nhật Bản (công ty chúng tôi)?',
answer:'Bởi vì tôi rất ấn tượng khi dịch vụ giao hàng ở Nhật luôn đúng giờ và hàng hóa được nâng niu rất cẩn thận. Tôi muốn trở thành một tài xế luôn đặt "an toàn là trên hết" để giao hàng, đóng góp cho xã hội với tư cách là một phần của hệ thống cơ sở hạ tầng hỗ trợ cuộc sống của người dân.'},
{id:'dr-vi-3',industry:'driver',language:'vi',
question:'Hiện tại bạn có bằng lái xe còn hiệu lực để lái ở Nhật không? Và bạn đã có bao nhiêu kinh nghiệm lái xe rồi?',
answer:'Vâng, tôi có bằng lái xe ô tô thông thường của Nhật Bản. Tôi đã lấy bằng được 〇 năm và vẫn lái xe hàng ngày (hoặc đã lái ở nước tôi). Từ trước đến nay tôi chưa từng xảy ra tai nạn hay vi phạm luật, vì vậy tôi sẽ triệt để lái xe an toàn trong công việc.'},
{id:'dr-vi-4',industry:'driver',language:'vi',
question:'Có điểm gì khác biệt về luật giao thông giữa nước bạn và Nhật Bản không, và bạn đặc biệt chú ý điều gì khi lái xe?',
answer:'So với nước tôi thì có điểm khác là (Ví dụ: làn đường chạy ngược nhau / có rất nhiều xe máy). Ở Nhật, tôi ý thức rõ việc tuân thủ di chuyển bên trái và ưu tiên người đi bộ, luôn luôn dừng lại tạm thời để kiểm tra an toàn tại các con đường hẹp hoặc ngã tư tầm nhìn khuất.'},
{id:'dr-vi-5',industry:'driver',language:'vi',
question:'Bạn có thông thuộc địa lý (đường xá) ở khu vực này không? Và bạn có sử dụng thành thạo ứng dụng định vị hay bản đồ không?',
answer:'Mặc dù chưa thuộc lòng hoàn toàn tất cả các con đường, nhưng tôi có thể sử dụng chính xác các ứng dụng định vị trên điện thoại và bản đồ. Tôi sẽ kiểm tra lộ trình trước để có thể giao hàng một cách hiệu quả và an toàn. Việc chạy xe mỗi ngày cũng sẽ giúp tôi nhanh chóng thuộc đường khu vực này.'},
{id:'dr-vi-6',industry:'driver',language:'vi',
question:'Trong công việc tài xế, việc kiểm tra nồng độ cồn trước ca làm việc và tuân thủ các quy định là nghĩa vụ bắt buộc. Bạn có lưu ý gì về điều này không?',
answer:'Vâng, tôi nghĩ việc tuân thủ luật lệ là nghĩa vụ đương nhiên của một tài xế chuyên nghiệp. Tôi tuyệt đối không uống rượu bia vào tối trước ngày làm việc và luôn ngủ đủ giấc. Tôi sẽ thực hiện nghiêm túc việc kiểm tra nồng độ cồn và kiểm tra xe hàng ngày, hành động có trách nhiệm để bảo vệ uy tín của công ty và niềm tin của khách hàng.'},
{id:'dr-vi-7',industry:'driver',language:'vi',
question:'Nếu việc giao hàng có nguy cơ bị trễ do tắc đường, hoặc bạn bị lạc đường đến nơi giao hàng thì bạn sẽ làm gì?',
answer:'Tôi sẽ không cuống lên rồi chạy quá tốc độ để tự giải quyết, trước hết tôi sẽ đỗ xe ở một nơi an toàn. Sau đó, tôi sẽ lập tức liên lạc với công ty (người quản lý vận hành) để báo cáo tình hình, xin chỉ thị về việc liên lạc với khách hay lộ trình đi tiếp để xử lý bình tĩnh.'},
{id:'dr-vi-8',industry:'driver',language:'vi',
question:'Việc bốc dỡ hàng hóa rất tốn thể lực, lại phải lái xe trong cái nóng mùa hè hay cái lạnh mùa đông, bạn có quản lý tốt sức khỏe không?',
answer:'Vâng, tôi làm được ạ. Hàng ngày tôi luôn cố gắng ngủ đủ giấc và ăn uống điều độ nên rất tự tin vào thể lực. Trước khi làm việc, tôi luôn kiểm tra sức khỏe của mình, triệt để tự quản lý để có thể lái xe an toàn và giao hàng trong trạng thái tốt nhất.'},
{id:'dr-vi-9',industry:'driver',language:'vi',
question:'Tài xế là người gặp trực tiếp khách hàng nên sẽ là "bộ mặt của công ty", bạn có lưu ý gì khi tiếp xúc với khách không?',
answer:'Vâng, tôi hiểu rằng ấn tượng của bản thân sẽ ảnh hưởng trực tiếp đến uy tín của công ty. Vì vậy, khi đến nơi giao hàng, tôi luôn nhìn vào mắt khách hàng để chào hỏi niềm nở, chú trọng cách nói năng lịch sự và giao tiếp rõ ràng. Ngoài ra, tôi sẽ giữ diện mạo sạch sẽ, tề chỉnh để khách hàng cảm thấy "thật an tâm khi chọn công ty này".'},
{id:'dr-vi-10',industry:'driver',language:'vi',
question:'Cuối cùng, bạn có câu hỏi nào dành cho tôi không?',
answer:'Tôi xin cảm ơn ạ. Tôi muốn nhanh chóng trở thành một tài xế giao hàng vững tay nghề tại quý công ty. Tôi có thể hỏi về các tuyến đường chính trong khu vực mà tôi nên tìm hiểu trước từ bây giờ, hoặc những điểm đặc biệt cần lưu ý để lái xe an toàn không ạ?'},
  // ── ドライバー / Driver ミャンマー語─
{id:'dr-my-1',industry:'driver',language:'my',
question:'ပထမဦးဆုံး အနေနဲ့ မိမိကိုယ်ကို အကျဉ်းချုပ် မိတ်ဆက်ပေးပါ။',
answer:'ကျွန်တော်/ကျွန်မနာမည် 〇〇 ဖြစ်ပါတယ်။ 〇〇 (နိုင်ငံ) ကနေ လာခဲ့တာပါ။ ကျွန်တော်/ကျွန်မရဲ့ အားသာချက်ကတော့ "အချိန်တိကျပြီး တာဝန်ယူမှုရှိရှိ လုပ်ဆောင်နိုင်ခြင်း" ဖြစ်ပါတယ်။ ပစ္စည်းပို့အလုပ်ကနေတစ်ဆင့် ဝယ်သူတွေဆီ ပစ္စည်းတွေကို သေချာပေါက် အရောက်ပို့ဆောင်ပေးပြီး ကုမ္ပဏီရဲ့ ယုံကြည်စိတ်ချရမှုကို အားဖြည့်ပေးချင်ပါတယ်။ ဒီနေ့အတွက် ကျေးဇူးတင်ပါတယ်။'},
{id:'dr-my-2',industry:'driver',language:'my',
question:'ကုမ္ပဏီတွေ အများကြီးထဲကမှ ဘာကြောင့် ဂျပန်ရဲ့ ပစ္စည်းပို့/ယာဉ်မောင်းလုပ်ငန်း (ကျွန်တော်တို့ကုမ္ပဏီ) မှာ အလုပ်လုပ်ချင်ရတာလဲ။',
answer:'ဂျပန်ရဲ့ ပစ္စည်းပို့ဆောင်မှု ဝန်ဆောင်မှုဟာ အချိန်တိကျပြီး ပစ္စည်းတွေကို အလွန်ဂရုတစိုက် ကိုင်တွယ်တာကို တွေ့ရလို့ အံ့ဩမိခဲ့လို့ပါ။ ကျွန်တော်/ကျွန်မလည်း ယာဉ်မောင်းတစ်ယောက်အနေနဲ့ "ဘေးအန္တရာယ်ကင်းရှင်းရေး ပထမ" စိတ်ဓာတ်နဲ့ ပစ္စည်းတွေကို ပို့ဆောင်ပေးပြီး လူတွေရဲ့ လူနေမှုဘဝကို ထောက်ပံ့ပေးနေတဲ့ အခြေခံအဆောက်အအုံရဲ့ အစိတ်အပိုင်းတစ်ခုအနေနဲ့ လူ့အဖွဲ့အစည်းကို ကူညီချင်တဲ့အတွက် လျှောက်ထားရခြင်း ဖြစ်ပါတယ်။'},
{id:'dr-my-3',industry:'driver',language:'my',
question:'လက်ရှိ ဂျပန်မှာ မောင်းနှင်လို့ရတဲ့ တရားဝင် လိုင်စင်ရှိပါသလား။ ပြီးတော့ ယာဉ်မောင်းအတွေ့အကြုံ ဘယ်လောက်ရှိပြီလဲ။',
answer:'ဟုတ်ကဲ့၊ ဂျပန်နိုင်ငံရဲ့ ရိုးရိုးမော်တော်ယာဉ် မောင်းနှင်ခွင့်လိုင်စင် ရှိပါတယ်။ လိုင်စင်ရရှိပြီးကတည်းက 〇 နှစ်ရှိပြီဖြစ်ပြီး ပုံမှန် (သို့မဟုတ် မိခင်နိုင်ငံမှာ) နေ့တိုင်း မောင်းနှင်ခဲ့ပါတယ်။ အခုအချိန်ထိ ယာဉ်မတော်တဆမှုနဲ့ ယာဉ်စည်းကမ်းဖောက်ဖျက်မှု လုံးဝမရှိခဲ့တဲ့အတွက် အလုပ်မှာလည်း ဘေးအန္တရာယ်ကင်းရှင်းစွာ မောင်းနှင်သွားပါမယ်။'},
{id:'dr-my-4',industry:'driver',language:'my',
question:'မိခင်နိုင်ငံနဲ့ ဂျပန်ရဲ့ ယာဉ်စည်းကမ်း ကွာခြားချက်တွေနဲ့ မောင်းနှင်တဲ့အခါ အထူးဂရုစိုက်တဲ့အချက် ရှိပါသလား။',
answer:'မိခင်နိုင်ငံနဲ့ကတော့ (ဥပမာ- မောင်းရမယ့်လမ်းကြောက ပြောင်းပြန်ဖြစ်နေတာ / ဆိုင်ကယ်အရမ်းများတာ) စတဲ့ ကွာခြားချက်ရှိပါတယ်။ ဂျပန်မှာတော့ "ကားက ဘယ်ဘက်ကပ်မောင်းရမယ်" ဆိုတာနဲ့ လမ်းလျှောက်သူဦးစားပေးကို သေချာလိုက်နာပြီး လမ်းကျဉ်းတွေနဲ့ အမြင်မရှင်းတဲ့ လမ်းဆုံတွေမှာ မဖြစ်မနေ ခေတ္တရပ်တန့်ပြီး ဘေးအန္တရာယ်ကင်းရှင်းရေးကို စစ်ဆေးဖို့ ဂရုစိုက်ပါတယ်။'},
{id:'dr-my-5',industry:'driver',language:'my',
question:'ဒီဒေသရဲ့ လမ်းကြောင်း (လမ်းတွေ) ကို ကျွမ်းကျင်ပါသလား။ ပြီးတော့ လမ်းညွှန် App (Navigation) နဲ့ မြေပုံကို ကျွမ်းကျင်စွာ သုံးနိုင်ပါသလား။',
answer:'လမ်းအားလုံးကို လုံးဝ အလွတ်မရသေးပေမယ့် ဖုန်းရဲ့ လမ်းညွှန် App နဲ့ မြေပုံကို တိတိကျကျ သုံးနိုင်ပါတယ်။ လမ်းကြောင်းကို ကြိုတင်စစ်ဆေးပြီး ထိရောက်ပြီး ဘေးအန္တရာယ်ကင်းကင်းနဲ့ ပို့ဆောင်နိုင်အောင် လုပ်ဆောင်ပါမယ်။ နေ့တိုင်းမောင်းနှင်ခြင်းအားဖြင့် ဒီဒေသရဲ့လမ်းတွေကို မြန်မြန်မှတ်မိလာမှာပါ။'},
{id:'dr-my-6',industry:'driver',language:'my',
question:'ယာဉ်မောင်းအလုပ်မှာ အလုပ်မဆင်းခင် အရက်သေစာသောက်စားမှုစစ်ဆေးတာ (Alcohol Check) နဲ့ စည်းကမ်းတွေကို လိုက်နာဖို့ တာဝန်ရှိပါတယ်။ အဲဒီအပေါ် ဘယ်လိုသဘောထားပါသလဲ။',
answer:'ဟုတ်ကဲ့၊ ပရော်ဖက်ရှင်နယ် ယာဉ်မောင်းတစ်ယောက်အနေနဲ့ စည်းကမ်းတွေကို လိုက်နာဖို့ဆိုတာ အခြေခံတာဝန်တစ်ခုလို့ ခံယူထားပါတယ်။ အလုပ်ဆင်းမယ့် წინაနေ့ညမှာ အရက်သောက်တာမျိုး လုံးဝရှောင်ကြဉ်ပြီး အိပ်ရေးဝဝအိပ်ပါမယ်။ နေ့စဉ် အရက်စစ်ဆေးတာနဲ့ ယာဉ်အခြေအနေစစ်ဆေးတာတွေကို ပျက်ကွက်မှုမရှိဘဲ လုပ်ဆောင်သွားမှာဖြစ်ပြီး ကုမ္ပဏီနဲ့ ဝယ်သူတွေရဲ့ ယုံကြည်မှုကို ထိန်းသိမ်းဖို့ တာဝန်သိသိနဲ့ လုပ်ဆောင်သွားပါမယ်။'},
{id:'dr-my-7',industry:'driver',language:'my',
question:'ယာဉ်ကြောပိတ်ဆို့မှုကြောင့် ပစ္စည်းပို့တာ နောက်ကျတော့မလိုဖြစ်တာမျိုး ဒါမှမဟုတ် လမ်းပျောက်သွားရင် ဘယ်လိုလုပ်မလဲ။',
answer:'ကိုယ်တိုင်ဖြေရှင်းဖို့ ပြာယာခတ်ပြီး အရှိန်ပြင်းမောင်းတာမျိုးမလုပ်ဘဲ ပထမဦးဆုံး ဘေးအန္တရာယ်ကင်းတဲ့နေရာမှာ ကားကို ရပ်ပါမယ်။ ပြီးတော့ ကုမ္ပဏီ (မန်နေဂျာ) ဆီ ချက်ချင်းဆက်သွယ်ပြီး အခြေအနေကို အစီရင်ခံကာ ဝယ်သူဆီ ဆက်သွယ်ဖို့နဲ့ လမ်းကြောင်းညွှန်ကြားချက်ကို တောင်းခံပြီး တည်တည်ငြိမ်ငြိမ် ဖြေရှင်းသွားပါမယ်။'},
{id:'dr-my-8',industry:'driver',language:'my',
question:'ပစ္စည်းအတင်အချက အင်အားသုံးရပြီး နွေရာသီအပူဒဏ်၊ ဆောင်းရာသီအအေးဒဏ်ထဲမှာ မောင်းရတာမျိုးလည်း ရှိပါတယ်။ ကျန်းမာရေးထိန်းသိမ်းမှု အဆင်ပြေပါ့မလား။',
answer:'ဟုတ်ကဲ့၊ အဆင်ပြေပါတယ်။ ပုံမှန်ကတည်းက အိပ်ရေးဝဝအိပ်ဖို့နဲ့ အာဟာရပြည့်ပြည့်ဝဝစားဖို့ ဂရုစိုက်နေပြီး ကြံ့ခိုင်မှုပိုင်းလည်း ယုံကြည်ချက်ရှိပါတယ်။ အလုပ်မဆင်းခင် မိမိရဲ့ ကျန်းမာရေးအခြေအနေကို သေချာစစ်ဆေးပြီး အကောင်းဆုံးအခြေအနေနဲ့ ဘေးအန္တရာယ်ကင်းကင်း မောင်းနှင်ပို့ဆောင်နိုင်အောင် ကိုယ့်ကိုယ်ကိုယ် သေချာထိန်းသိမ်းသွားပါမယ်။'},
{id:'dr-my-9',industry:'driver',language:'my',
question:'ယာဉ်မောင်းက ဝယ်သူနဲ့ တိုက်ရိုက်တွေ့ရတဲ့အတွက် "ကုမ္ပဏီရဲ့ မျက်နှာစာ" ဖြစ်လာမှာပါ။ ဝယ်သူနဲ့ ဆက်ဆံတဲ့အခါ ဘာတွေကို ဂရုစိုက်မလဲ။',
answer:'ဟုတ်ကဲ့၊ ကျွန်တော်/ကျွန်မရဲ့ အပြုအမူက ကုမ္ပဏီရဲ့ ယုံကြည်စိတ်ချရမှုနဲ့ တိုက်ရိုက်သက်ဆိုင်တယ်လို့ ခံယူထားပါတယ်။ ဒါကြောင့် ပစ္စည်းပို့တဲ့နေရာမှာ ဝယ်သူရဲ့မျက်လုံးကို သေသေချာချာကြည့်ပြီး တက်တက်ကြွကြွ နှုတ်ဆက်ပါမယ်၊ ယဉ်ကျေးတဲ့ စကားအသုံးအနှုန်းနဲ့ အပြန်အလှန် ပြောဆိုဆက်ဆံမှုကို အလေးထားပါမယ်။ သွင်ပြင်လက္ခဏာကိုလည်း အမြဲသန့်ရှင်းသပ်ရပ်အောင် ထိန်းသိမ်းပြီး ဝယ်သူက "ဒီကုမ္ပဏီကို အပ်နှံရတာ တန်တယ်" လို့ ခံစားရစေမယ့် ဝန်ဆောင်မှုမျိုး ပေးသွားပါမယ်။'},
{id:'dr-my-10',industry:'driver',language:'my',
question:'နောက်ဆုံးအနေနဲ့ မေးချင်တာ ရှိပါသလား။',
answer:'ကျေးဇူးတင်ပါတယ်။ လူကြီးမင်းတို့ကုမ္ပဏီမှာ ပစ္စည်းပို့ယာဉ်မောင်းတစ်ယောက်အနေနဲ့ မြန်မြန်ဆန်ဆန် အသားကျချင်လို့ပါ။ လောလောဆယ် ကြိုတင်စစ်ဆေးထားသင့်တဲ့ ဒီဒေသရဲ့ အဓိကလမ်းမကြီးတွေ ရှိရင်ဖြစ်ဖြစ်၊ ဘေးအန္တရာယ်ကင်းရှင်းဖို့ အထူးဂရုစိုက်ရမယ့်အချက်တွေရှိရင် ပြောပြပေးနိုင်မလား ခင်ဗျာ/ရှင့်။'},
  // ── 介護 / Caregiver ──
    // ── 介護 / 日本語 ──
{id:'cg-ja-1',industry:'caregiver',language:'ja',
   question:'最初に、簡単に自己紹介をお願いします。',
   answer:'本日はお時間いただきありがとうございます。〇〇と申します。〇〇（国名）から参りました。専門学生で、主に介護福祉を勉強しています。私の強みは『相手の気持ちに寄り添う優しさ』です。日本に来てからは、介護の専門知識だけでなく、日本の文化やマナーも積極的に学ぶようにしています。本日はよろしくお願いいたします。'},
{id:'cg-ja-2',industry:'caregiver',language:'ja',
   question:'数ある会社の中で、なぜ日本の介護業界（弊社）で働きたいと思ったのですか？',
   answer:'母国でも高齢化が進んでおり、お年寄りを支える仕事の大切さを実感していました。日本は介護の技術や制度が世界的に進んでいると学び、ここで専門的な知識と技術を身につけ、将来は母国でも活かしたいと考えています。また、御社は利用者様一人ひとりに寄り添うケアを大切にしていると知り、強く惹かれました。'},
{id:'cg-ja-3',industry:'caregiver',language:'ja',
   question:'介護の資格や経験はありますか？また、夜勤や交代制勤務は可能ですか？',
   answer:'いいえ、経験はありませんが、夜勤や交代制勤務については問題ありません。体力には自信があり、生活リズムを整えて働けるよう準備しています。'},
{id:'cg-ja-4',industry:'caregiver',language:'ja',
   question:'認知症の利用者様が同じ話を繰り返したり、急に怒り出したりした場合、どのように対応しますか？',
   answer:'まずは否定せず、相手の気持ちに寄り添って話を聞くことを大切にします。急に怒り出した場合も、驚かせないように落ち着いた声でゆっくり話しかけ、安心していただけるように対応します。一人で判断が難しい場合は、すぐに先輩職員に相談し、チームで対応するようにします。'},
{id:'cg-ja-5',industry:'caregiver',language:'ja',
   question:'介護の現場では感染対策や衛生管理が非常に重要ですが、日頃から意識していることはありますか？',
   answer:'はい、手洗いや手指消毒、マスクの正しい着用を徹底しています。体調がすぐれない時は無理をせず、すぐに上司に報告するようにしています。利用者様の健康と安全を第一に考え、衛生管理のルールを守ることを常に意識しています。'},
{id:'cg-ja-6',industry:'caregiver',language:'ja',
   question:'移乗介助やおむつ交換など、体力を使う業務や、利用者様の尊厳に関わる業務もありますが、抵抗はありませんか？',
   answer:'抵抗はありません。介護の仕事には利用者様の尊厳を守ることが何より大切だと考えています。おむつ交換などの際も、利用者様が恥ずかしい思いをされないよう、声かけを丁寧に行い、プライバシーに配慮しながら対応します。体力面も日頃から鍛えており、安全な介助方法を学び続けています。'},
{id:'cg-ja-7',industry:'caregiver',language:'ja',
   question:'日本語が完全に理解できない場面で、利用者様やご家族とのコミュニケーションに不安はありませんか？',
   answer:'はい、不安はありますが、わからない言葉はそのままにせず、必ず確認するようにしています。簡単な言葉で繰り返し伝えたり、表情やジェスチャーも使いながら、誠意を持って伝えることを心がけています。また、専門用語や敬語については積極的に勉強を続けています。'},
{id:'cg-ja-8',industry:'caregiver',language:'ja',
   question:'介護はチームで利用者様を支える仕事です。職員同士の連携で大切だと思うことは何ですか？',
   answer:'利用者様の状態を正確に共有することが最も大切だと思います。小さな変化でも報告・連絡・相談を徹底し、自分一人で判断せず先輩職員に確認することを心がけます。また、忙しい時はお互いに声をかけ合い、助け合う姿勢を大切にしたいです。'},
{id:'cg-ja-9',industry:'caregiver',language:'ja',
   question:'利用者様やご家族から不満や厳しい言葉を言われた場合、どのように対応しますか？',
   answer:'まずは真剣に耳を傾け、相手の気持ちを受け止めることを大切にします。その場で感情的にならず、冷静に状況を確認し、自分だけで解決できないと感じた場合はすぐに上司や先輩に報告し、相談しながら対応します。利用者様やご家族に安心していただけるよう誠実に向き合いたいです。'},
{id:'cg-ja-10',industry:'caregiver',language:'ja',
   question:'最後に、あなたから何か質問はありますか？',
   answer:'ありがとうございます。介護職として御社で早く一人前になりたいのですが、新人のうちに特に注意すべき介助のポイントや、日本語の研修サポートなどがあれば教えていただけますでしょうか。'},
    // ── 介護 / Caregiver 英語──
{id:'cg-en-1',industry:'caregiver',language:'en',
question:'First, please introduce yourself briefly.',
answer:'My name is 〇〇. I come from 〇〇 (country). My strength is "being kind and considerate of others feelings." Through this caregiving job, I want to support elderly residents with warmth and respect, and contribute to your facility. Thank you for your time today.'},
{id:'cg-en-2',industry:'caregiver',language:'en',
question:'Out of many companies, why did you want to work in the Japanese caregiving industry (our facility)?',
answer:'My home country is also facing an aging population, so I understand how important it is to support elderly people. I learned that Japan has advanced caregiving skills and systems, and I want to gain professional knowledge here that I can use in my home country in the future. I was also drawn to your facility because it values care that respects each residents individuality.'},
{id:'cg-en-3',industry:'caregiver',language:'en',
question:'Do you have any caregiving qualifications or experience? Also, are you able to work night shifts or rotating shifts?',
answer:'No, I donot have experience, but I have no problem with night shifts or rotating shifts. I am confident in my physical stamina and am prepared to work while maintaining a regular lifestyle.'},
{id:'cg-en-4',industry:'caregiver',language:'en',
question:'If a resident with dementia repeats the same story or suddenly becomes angry, how would you respond?',
answer:'First, I will not deny their feelings, and I will listen carefully with empathy. If they suddenly become angry, I will speak calmly and slowly so as not to startle them, and try to make them feel reassured. If I find it difficult to judge alone, I will immediately consult a senior staff member and handle it as a team.'},
{id:'cg-en-5',industry:'caregiver',language:'en',
question:'Infection control and hygiene management are extremely important in caregiving. Is there anything you keep in mind on a daily basis?',
answer:'Yes, I thoroughly practice handwashing, hand sanitizing, and wearing masks correctly. If I do not feel well, I will not push myself and will report to my supervisor immediately. I always prioritize the health and safety of the residents and make sure to follow hygiene management rules.'},
{id:'cg-en-6',industry:'caregiver',language:'en',
question:'There are physically demanding tasks like transfer assistance and diaper changes, which also involve residents dignity. Do you have any hesitation about this?',
answer:'No, I have no hesitation. I believe protecting the residents dignity is the most important part of caregiving work. When changing diapers, I will carefully speak to the resident beforehand so they do not feel embarrassed, and I will be mindful of their privacy. I also keep myself physically fit and continue learning safe care techniques.'},
{id:'cg-en-7',industry:'caregiver',language:'en',
question:'Are you worried about communicating with residents or their families in situations where you cannot fully understand Japanese?',
answer:'Yes, I do feel some worry, but I always make sure to check words I do not understand rather than leaving them unclear. I try to repeat things using simple words, and also use facial expressions and gestures to communicate sincerely. I am also actively studying technical terms and polite Japanese (keigo).'},
{id:'cg-en-8',industry:'caregiver',language:'en',
question:'Caregiving is teamwork to support residents. What do you think is important for cooperation among staff?',
answer:'I think accurately sharing information about each residents condition is the most important thing. Even for small changes, I will make sure to report and consult rather than deciding things on my own, and I will confirm with senior staff. When things get busy, I also want to support each other by speaking up and helping one another.'},
{id:'cg-en-9',industry:'caregiver',language:'en',
question:'If a resident or their family expresses dissatisfaction or speaks harshly to you, how would you respond?',
answer:'First, I will listen seriously and try to understand their feelings. I will stay calm rather than reacting emotionally, and check the situation carefully. If I feel I cannot resolve it alone, I will report to my supervisor or senior staff right away and respond together with their advice. I want to face residents and families sincerely so they feel reassured.'},
{id:'cg-en-10',industry:'caregiver',language:'en',
question:'Finally, do you have any questions for me?',
answer:'Thank you. I want to become a capable caregiver at your facility as soon as possible. Could you tell me what points I should be especially careful about as a new staff member, or whether there is Japanese language training support available?'},
  // ── 介護 / Caregiver ネパール語──
{id:'cg-ne-1',industry:'caregiver',language:'ne',
question:'सुरुमा, कृपया आफ्नो संक्षिप्त परिचय दिनुहोस्।',
answer:'मेरो नाम 〇〇 हो। म 〇〇 (देश) बाट आएको हुँ। मेरो बलियो पक्ष भनेको "अरूको भावनालाई बुझ्ने र दयालु हुनु" हो। यो हेरचाह (केयरगिभिङ) कामबाट वृद्ध बासिन्दाहरूलाई न्यानोपन र सम्मानका साथ सहयोग गर्न चाहन्छु, र तपाईंको संस्थामा योगदान दिन चाहन्छु। आजको लागि धेरै धन्यवाद।'},
{id:'cg-ne-2',industry:'caregiver',language:'ne',
question:'धेरै कम्पनीहरू मध्ये, तपाईं किन जापानको हेरचाह (केयरगिभिङ) उद्योग (हाम्रो संस्था) मा काम गर्न चाहनुहुन्छ?',
answer:'मेरो देशमा पनि वृद्ध जनसंख्या बढ्दै गएकोले वृद्धहरूलाई सहयोग गर्नु कति महत्त्वपूर्ण छ भन्ने मैले बुझेको छु। जापानमा हेरचाहको सीप र प्रणाली विश्वस्तरमा अगाडि छ भन्ने थाहा पाएपछि, यहाँ व्यावसायिक ज्ञान सिकेर भविष्यमा मेरो देशमा पनि प्रयोग गर्न चाहन्छु। साथै, तपाईंको संस्था प्रत्येक बासिन्दाको व्यक्तित्वलाई सम्मान गर्ने हेरचाहलाई महत्त्व दिने थाहा पाएर म आकर्षित भएँ।'},
{id:'cg-ne-3',industry:'caregiver',language:'ne',
question:'तपाईंसँग हेरचाह सम्बन्धी कुनै योग्यता वा अनुभव छ? साथै, तपाईं रातको ड्युटी वा शिफ्टमा काम गर्न सक्नुहुन्छ?',
answer:'होइन, मलाई अनुभव छैन, तर मलाई रात्रिकालीन सिफ्ट वा घुमाउरो सिफ्टमा कुनै समस्या छैन। म मेरो शारीरिक क्षमतामा विश्वस्त छु र नियमित जीवनशैली कायम राख्दै काम गर्न तयार छु।'},
{id:'cg-ne-4',industry:'caregiver',language:'ne',
question:'डिमेन्शिया भएको बासिन्दाले एउटै कुरा दोहोर्‍याइरहेमा वा अचानक रिसाएमा तपाईं कसरी प्रतिक्रिया दिनुहुन्छ?',
answer:'पहिले, म उनको भावनालाई इन्कार गर्दिनँ, र सहानुभूतिका साथ ध्यानपूर्वक सुन्छु। यदि उनी अचानक रिसाए भने, म उनलाई नडराउने गरी शान्त र बिस्तारै बोल्छु, र उनलाई आश्वस्त बनाउने प्रयास गर्छु। एक्लै निर्णय गर्न कठिन भएमा, म तुरुन्तै वरिष्ठ कर्मचारीसँग सल्लाह लिएर टोलीको रूपमा सम्हाल्छु।'},
{id:'cg-ne-5',industry:'caregiver',language:'ne',
question:'हेरचाहमा संक्रमण नियन्त्रण र सफाई व्यवस्थापन अत्यन्त महत्त्वपूर्ण छ। तपाईंले दैनिक रूपमा के कुरामा ध्यान दिनुहुन्छ?',
answer:'हो, म हात धुने, ह्यान्ड स्यानिटाइज गर्ने, र मास्क सही तरिकाले लगाउने कुरालाई पूर्ण रूपमा पालना गर्छु। यदि मेरो स्वास्थ्य ठीक छैन भने, म जोर जुलुम नगरी तुरुन्तै मेरो सुपरवाइजरलाई जानकारी गराउँछु। म सधैं बासिन्दाहरूको स्वास्थ्य र सुरक्षालाई प्राथमिकता दिँदै सफाई नियमहरू पालना गर्छु।'},
{id:'cg-ne-6',industry:'caregiver',language:'ne',
question:'स्थानान्तरण सहायता र डाइपर परिवर्तन जस्ता शारीरिक रूपमा गाह्रो काम र बासिन्दाको मर्यादासँग सम्बन्धित काम पनि छन्। यसमा तपाईंलाई कुनै हिचकिचाहट छ?',
answer:'छैन, मलाई कुनै हिचकिचाहट छैन। बासिन्दाको मर्यादा सुरक्षित राख्नु हेरचाह कामको सबैभन्दा महत्त्वपूर्ण भाग हो भन्ने मेरो विश्वास छ। डाइपर परिवर्तन गर्दा, म बासिन्दालाई लाज नलाग्ने गरी पहिले नै ध्यानपूर्वक कुरा गर्छु, र उनको गोपनीयतालाई ख्याल राख्छु। म आफूलाई शारीरिक रूपमा फिट राख्छु र सुरक्षित हेरचाह प्रविधि सिकिरहन्छु।'},
{id:'cg-ne-7',industry:'caregiver',language:'ne',
question:'जापानी भाषा पूर्ण रूपमा बुझ्न नसकेका अवस्थामा बासिन्दा वा उनको परिवारसँग कुराकानी गर्दा तपाईंलाई कुनै चिन्ता छ?',
answer:'हो, मलाई केही चिन्ता त छ, तर म नबुझेका शब्दहरूलाई अस्पष्ट छाडिनँ, सधैं जाँच गर्छु। म सरल शब्दहरू प्रयोग गरी दोहोर्‍याउँछु, र अनुहारको भाव र इशाराहरू पनि प्रयोग गरी इमानदारीपूर्वक कुरा सञ्चार गर्ने प्रयास गर्छु। म प्राविधिक शब्दावली र विनयी जापानी भाषा (केइगो) पनि सक्रिय रूपमा सिकिरहेको छु।'},
{id:'cg-ne-8',industry:'caregiver',language:'ne',
question:'हेरचाह बासिन्दाहरूलाई सहयोग गर्ने टोली कार्य हो। कर्मचारीहरू बीचको सहकार्यमा के महत्त्वपूर्ण छ जस्तो तपाईंलाई लाग्छ?',
answer:'मलाई लाग्छ प्रत्येक बासिन्दाको अवस्थाबारे सही जानकारी साझा गर्नु सबैभन्दा महत्त्वपूर्ण कुरा हो। साना परिवर्तनहरूको लागि पनि, म आफै निर्णय नगरी रिपोर्ट र सल्लाह गर्छु, र वरिष्ठ कर्मचारीसँग पुष्टि गर्छु। व्यस्त समयमा, म पनि एकअर्कालाई सहयोग गर्दै बोलिरहन चाहन्छु।'},
{id:'cg-ne-9',industry:'caregiver',language:'ne',
question:'यदि बासिन्दा वा उनको परिवारले असन्तुष्टि व्यक्त गरे वा कठोर शब्दहरू बोले भने, तपाईं कसरी प्रतिक्रिया दिनुहुन्छ?',
answer:'पहिले, म गम्भीरतापूर्वक सुनेर उनको भावना बुझ्ने प्रयास गर्छु। म भावनात्मक रूपमा प्रतिक्रिया नदिई शान्त रहन्छु, र अवस्थालाई ध्यानपूर्वक जाँच गर्छु। यदि मलाई एक्लै समाधान गर्न नसकिने जस्तो लाग्यो भने, म तुरुन्तै सुपरवाइजर वा वरिष्ठ कर्मचारीलाई जानकारी गराउँछु र उनको सल्लाहअनुसार सँगै प्रतिक्रिया दिन्छु। म बासिन्दा र परिवारलाई आश्वस्त महसुस गराउन इमानदारीपूर्वक व्यवहार गर्न चाहन्छु।'},
{id:'cg-ne-10',industry:'caregiver',language:'ne',
question:'अन्तमा, तपाईंको मतर्फबाट कुनै प्रश्न छ कि?',
answer:'धन्यवाद। म तपाईंको संस्थामा सकेसम्म छिटो एक सक्षम हेरचाहकर्मी बन्न चाहन्छु। नयाँ कर्मचारीको रूपमा मैले विशेष गरी कुन कुरामा ध्यान दिनुपर्छ, वा जापानी भाषा तालिम सहयोग उपलब्ध छ कि भनेर भन्नुहुन्छ कि?'},
  // ── 介護 / Caregiver ベトナム語──
{id:'cg-vi-1',industry:'caregiver',language:'vi',
question:'Trước tiên, xin hãy giới thiệu ngắn gọn về bản thân.',
answer:'Tôi tên là 〇〇. Tôi đến từ 〇〇 (quốc gia). Điểm mạnh của tôi là "sự tử tế và biết quan tâm đến cảm xúc của người khác." Thông qua công việc chăm sóc này, tôi muốn hỗ trợ các cụ cao tuổi bằng sự ấm áp và tôn trọng, đồng thời đóng góp cho cơ sở của quý vị. Xin cảm ơn quý vị đã dành thời gian cho tôi hôm nay.'},
{id:'cg-vi-2',industry:'caregiver',language:'vi',
question:'Trong số nhiều công ty, tại sao bạn lại muốn làm việc trong ngành chăm sóc người cao tuổi tại Nhật Bản (cơ sở chúng tôi)?',
answer:'Đất nước tôi cũng đang đối mặt với tình trạng già hóa dân số, nên tôi hiểu rõ việc hỗ trợ người cao tuổi quan trọng như thế nào. Tôi biết rằng Nhật Bản có kỹ thuật và hệ thống chăm sóc tiên tiến trên thế giới, nên tôi muốn học hỏi kiến thức chuyên môn ở đây để sau này có thể áp dụng tại quê hương. Tôi cũng rất ấn tượng vì cơ sở của quý vị coi trọng việc chăm sóc tôn trọng từng cá nhân người cao tuổi.'},
{id:'cg-vi-3',industry:'caregiver',language:'vi',
question:'Bạn có chứng chỉ hay kinh nghiệm nào về chăm sóc không? Và bạn có thể làm ca đêm hoặc làm theo ca xoay không?',
answer:'Không, tôi không có kinh nghiệm, nhưng tôi không có vấn đề gì với ca đêm hoặc ca luân phiên. Tôi tự tin vào sức khỏe thể chất của mình và sẵn sàng làm việc trong khi vẫn duy trì lối sống bình thường.'},
{id:'cg-vi-4',industry:'caregiver',language:'vi',
question:'Nếu một cụ bị sa sút trí tuệ (dementia) cứ lặp lại cùng một câu chuyện hoặc bất ngờ nổi giận, bạn sẽ xử lý như thế nào?',
answer:'Trước tiên, tôi sẽ không phủ nhận cảm xúc của cụ, mà lắng nghe một cách cẩn thận và đồng cảm. Nếu cụ bất ngờ nổi giận, tôi sẽ nói chuyện chậm rãi và bình tĩnh để không làm cụ giật mình, và cố gắng giúp cụ cảm thấy an tâm. Nếu cảm thấy khó tự mình xử lý, tôi sẽ ngay lập tức xin ý kiến của nhân viên cấp trên và xử lý theo nhóm.'},
{id:'cg-vi-5',industry:'caregiver',language:'vi',
question:'Việc kiểm soát lây nhiễm và quản lý vệ sinh rất quan trọng trong công việc chăm sóc. Bạn có lưu ý điều gì trong sinh hoạt hàng ngày không?',
answer:'Vâng, tôi luôn tuân thủ triệt để việc rửa tay, sát khuẩn tay và đeo khẩu trang đúng cách. Nếu cảm thấy không khỏe, tôi sẽ không gắng sức mà báo ngay cho cấp trên. Tôi luôn đặt sức khỏe và an toàn của các cụ lên hàng đầu và tuân thủ các quy tắc vệ sinh.'},
{id:'cg-vi-6',industry:'caregiver',language:'vi',
question:'Có những công việc tốn nhiều thể lực như hỗ trợ di chuyển hay thay tã, và cũng liên quan đến nhân quyền, danh dự của các cụ. Bạn có e ngại điều này không?',
answer:'Không, tôi không e ngại. Tôi tin rằng bảo vệ danh dự của các cụ là điều quan trọng nhất trong công việc chăm sóc. Khi thay tã, tôi sẽ nói chuyện cẩn thận với cụ trước để cụ không cảm thấy ngại ngùng, và luôn chú ý đến sự riêng tư của cụ. Tôi cũng rèn luyện thể lực thường xuyên và tiếp tục học các kỹ thuật chăm sóc an toàn.'},
{id:'cg-vi-7',industry:'caregiver',language:'vi',
question:'Bạn có lo lắng về việc giao tiếp với các cụ hoặc gia đình trong những trường hợp bạn không hiểu hết tiếng Nhật không?',
answer:'Vâng, tôi có chút lo lắng, nhưng tôi luôn xác nhận lại những từ mình không hiểu chứ không để mơ hồ. Tôi cố gắng lặp lại bằng những từ đơn giản, và cũng sử dụng nét mặt, cử chỉ để truyền đạt một cách chân thành. Tôi cũng đang tích cực học các thuật ngữ chuyên môn và tiếng Nhật lịch sự (kính ngữ).'},
{id:'cg-vi-8',industry:'caregiver',language:'vi',
question:'Chăm sóc là công việc làm việc theo nhóm để hỗ trợ các cụ. Bạn nghĩ điều gì quan trọng trong sự hợp tác giữa các nhân viên?',
answer:'Tôi nghĩ việc chia sẻ thông tin chính xác về tình trạng của từng cụ là điều quan trọng nhất. Dù là thay đổi nhỏ, tôi cũng sẽ báo cáo và xin ý kiến chứ không tự mình quyết định, và sẽ xác nhận với nhân viên cấp trên. Khi bận rộn, tôi cũng muốn cùng nhau hỗ trợ, lên tiếng giúp đỡ lẫn nhau.'},
{id:'cg-vi-9',industry:'caregiver',language:'vi',
question:'Nếu cụ hoặc gia đình cụ tỏ ra không hài lòng hoặc nói những lời gay gắt với bạn, bạn sẽ phản ứng như thế nào?',
answer:'Trước tiên, tôi sẽ lắng nghe một cách nghiêm túc và cố gắng hiểu cảm xúc của họ. Tôi sẽ giữ bình tĩnh chứ không phản ứng theo cảm xúc, và xác nhận kỹ tình huống. Nếu cảm thấy không thể tự mình giải quyết, tôi sẽ báo ngay cho cấp trên hoặc nhân viên cấp trên và xử lý cùng nhau theo lời khuyên của họ. Tôi muốn đối diện với các cụ và gia đình một cách chân thành để họ cảm thấy an tâm.'},
{id:'cg-vi-10',industry:'caregiver',language:'vi',
question:'Cuối cùng, bạn có câu hỏi nào dành cho tôi không?',
answer:'Tôi xin cảm ơn ạ. Tôi muốn nhanh chóng trở thành một nhân viên chăm sóc vững vàng tại cơ sở của quý vị. Quý vị có thể cho tôi biết những điểm tôi cần đặc biệt chú ý khi mới vào làm, hoặc liệu có hỗ trợ đào tạo tiếng Nhật hay không không ạ?'},
  // ── 介護 / Caregiver ミャンマー語──
{id:'cg-my-1',industry:'caregiver',language:'my',
question:'ပထမဦးဆုံး အနေနဲ့ မိမိကိုယ်ကို အကျဉ်းချုပ် မိတ်ဆက်ပေးပါ။',
answer:'ကျွန်တော်/ကျွန်မနာမည် 〇〇 ဖြစ်ပါတယ်။ 〇〇 (နိုင်ငံ) ကနေ လာခဲ့တာပါ။ ကျွန်တော်/ကျွန်မရဲ့ အားသာချက်ကတော့ "သူတစ်ပါးရဲ့ ခံစားချက်ကို ဂရုစိုက်ပြီး ကြင်နာဖို့" ဖြစ်ပါတယ်။ ဒီစောင့်ရှောက်မှုအလုပ်ကနေတစ်ဆင့် အသက်ကြီးသူတွေကို နွေးထွေးပြီး လေးစားမှုနဲ့ ပံ့ပိုးပေးချင်ပြီး လူကြီးမင်းတို့ ဌာနကို ကူညီချင်ပါတယ်။ ဒီနေ့အတွက် ကျေးဇူးတင်ပါတယ်။'},
{id:'cg-my-2',industry:'caregiver',language:'my',
question:'ကုမ္ပဏီတွေ အများကြီးထဲကမှ ဘာကြောင့် ဂျပန်ရဲ့ စောင့်ရှောက်မှု (ကျန်းမာရေးစောင့်ရှောက်) လုပ်ငန်း (ကျွန်တော်တို့ဌာန) မှာ အလုပ်လုပ်ချင်ရတာလဲ။',
answer:'ကျွန်တော့်/ကျွန်မရဲ့ နိုင်ငံမှာလည်း သက်ကြီးရွယ်အို လူဦးရေတိုးလာနေပြီး အသက်ကြီးသူများကို ပံ့ပိုးပေးခြင်းရဲ့ အရေးကြီးပုံကို နားလည်ထားပါတယ်။ ဂျပန်ရဲ့ စောင့်ရှောက်မှုနည်းပညာနဲ့ စနစ်ဟာ ကမ္ဘာ့အဆင့်မှာ ရှေ့ဆုံးကရောက်နေတယ်ဆိုတာ သိရတဲ့အတွက် ဒီနေရာမှာ ကျွမ်းကျင်တဲ့ ဗဟုသုတကို သင်ယူပြီး အနာဂတ်မှာ ကျွန်တော့်/ကျွန်မရဲ့ နိုင်ငံအတွက်လည်း အသုံးချချင်ပါတယ်။ ပြီးတော့ လူကြီးမင်းတို့ဌာနက အသက်ကြီးသူ တစ်ဦးချင်းစီရဲ့ ကိုယ်ပိုင်လက္ခဏာကို လေးစားတဲ့ စောင့်ရှောက်မှုကို တန်ဖိုးထားတယ်ဆိုတာ သိရလို့ အလွန်စွဲဆောင်မိပါတယ်။'},
{id:'cg-my-3',industry:'caregiver',language:'my',
question:'စောင့်ရှောက်မှုဆိုင်ရာ အရည်အချင်းသို့မဟုတ် အတွေ့အကြုံ ရှိပါသလား။ ပြီးတော့ ညဥ့်ပိုင်းအလုပ် (သို့) အလှည့်ကျအလုပ်ချိန် လုပ်နိုင်ပါသလား။',
answer:'မဟုတ်ပါ၊ ကျွန်ုပ်တွင် အတွေ့အကြုံမရှိပါ၊ သို့သော် ညဆိုင်း သို့မဟုတ် ဆိုင်းလှည့်ခြင်းတွင် ပြဿနာမရှိပါ။ ကျွန်ုပ်သည် ကျွန်ုပ်၏ ကိုယ်ကာယကြံ့ခိုင်မှုကို ယုံကြည်မှုရှိပြီး ပုံမှန်နေထိုင်မှုပုံစံကို ထိန်းသိမ်းထားစဉ် အလုပ်လုပ်ရန် ပြင်ဆင်ထားသည်။'},
{id:'cg-my-4',industry:'caregiver',language:'my',
question:'မှတ်ဥာဏ်ချို့တဲ့ (Dementia) ဖြစ်နေတဲ့ အသက်ကြီးသူက အလားတူပြောစကားကို ထပ်ခါထပ်ခါပြောနေတာ (သို့) ရုတ်တရက် စိတ်ဆိုးတာမျိုး ဖြစ်ရင် ဘယ်လိုကိုင်တွယ်မလဲ။',
answer:'ပထမဦးဆုံး၊ ကျွန်တော်/ကျွန်မသည် သူ့ရဲ့ခံစားချက်ကို ငြင်းမယ့်အစား နှလုံးသားနဲ့ နားထောင်ပါမယ်။ ရုတ်တရက် စိတ်ဆိုးလာရင်လည်း သူ့ကို မထိတ်လှုပ်အောင် တည်ငြိမ်ပြီး ဖြည်းဖြည်းပြောဆိုပြီး စိတ်ချမ်းသာစေအောင် ကြိုးစားပါမယ်။ တစ်ကိုယ်တည်း ဆုံးဖြတ်ရခက်ရင် ချက်ချင်း အကြီးတန်းဝန်ထမ်းကို ဆွေးနွေးပြီး အဖွဲ့လိုက် ကိုင်တွယ်ပါမယ်။'},
{id:'cg-my-5',industry:'caregiver',language:'my',
question:'စောင့်ရှောက်မှုလုပ်ငန်းတွင် ကူးစက်ရောဂါ ထိန်းချုပ်ခြင်းနှင့် သန့်ရှင်းမှု စီမံခန့်ခွဲခြင်းသည် အလွန်အရေးကြီးပါတယ်။ နေ့စဉ်ဘာအချက်ကို ဂရုစိုက်ပါသလဲ။',
answer:'ဟုတ်ကဲ့၊ လက်ဆေးခြင်း၊ လက်သန့်ဆေးအသုံးပြုခြင်းနှင့် မျက်နှာဖုံးကို မှန်ကန်စွာ ဝတ်ဆင်ခြင်းကို အပြည့်အဝ လေ့ကျင့်လုပ်ဆောင်ပါတယ်။ ကျန်းမာရေး မကောင်းရင် မလုပ်တန်းနေဘဲ ချက်ချင်း အထက်အရာရှိကို အကြောင်းကြားပါတယ်။ အသက်ကြီးသူတွေရဲ့ ကျန်းမာရေးနဲ့ ဘေးကင်းရေးကို အမြဲ ပထမဦးစားပေးကာ သန့်ရှင်းရေးစည်းမျဉ်းများကို လိုက်နာပါတယ်။'},
{id:'cg-my-6',industry:'caregiver',language:'my',
question:'နေရာရွှေ့ပြောင်းရာတွင် အကူအညီပေးခြင်း၊ ဒိုင်ပါပြောင်းခြင်းကဲ့သို့ ကိုယ်ခန္ဓာအား အသုံးများသော လုပ်ငန်းနှင့် အသက်ကြီးသူရဲ့ ဂုဏ်သိက္ခာနဲ့ ဆက်စပ်နေတဲ့ လုပ်ငန်းတွေလည်း ရှိပါတယ်။ ဒါကို ရှောင်ရှားလိုစိတ် ရှိပါသလား။',
answer:'မရှိပါ၊ ကျွန်တော်/ကျွန်မ ရှောင်ရှားလိုစိတ် လုံးဝမရှိပါ။ အသက်ကြီးသူရဲ့ ဂုဏ်သိက္ခာကို ကာကွယ်ခြင်းသည် စောင့်ရှောက်မှုလုပ်ငန်းတွင် အရေးအကြီးဆုံး အချက်ဖြစ်တယ်လို့ ယုံကြည်ထားပါတယ်။ ဒိုင်ပါပြောင်းတဲ့အခါ၊ အသက်ကြီးသူ မရှက်စရာမဖြစ်အောင် ကြိုတင်ဂရုစိုက်ပြီး ပြောဆိုပါမယ်၊ ပုဂ္ဂိုလ်ရေးကိစ္စကိုလည်း ဂရုစိုက်ပါမယ်။ ကိုယ်ခန္ဓာကြံ့ခိုင်မှုကိုလည်း နေ့စဉ် လေ့ကျင့်ပြီး၊ ဘေးကင်းတဲ့ စောင့်ရှောက်နည်းစနစ်များကို ဆက်လက် သင်ယူနေပါတယ်။'},
{id:'cg-my-7',industry:'caregiver',language:'my',
question:'ဂျပန်စာ အပြည့်အဝ နားမလည်တဲ့ အခြေအနေတွေမှာ အသက်ကြီးသူ (သို့) သူတို့ရဲ့မိသားစုနဲ့ ဆက်သွယ်ရေးအတွက် စိုးရိမ်မှု ရှိပါသလား။',
answer:'ဟုတ်ကဲ့၊ စိုးရိမ်မှုတော့ ရှိပါတယ်၊ ဒါပေမယ့် နားမလည်တဲ့ စကားလုံးတွေကို မေ့ထားမယ့်အစား အမြဲ စစ်ဆေးပါတယ်။ လွယ်ကူတဲ့ စကားလုံးတွေနဲ့ ထပ်ခါထပ်ခါ ပြောပြပြီး၊ မျက်နှာအမူအရာနဲ့ လက်ရိပ်လက်ရာတွေကိုပါ အသုံးပြု၍ ရိုးသားစွာ ဆက်သွယ်ရန် ကြိုးစားပါတယ်။ ပညာရပ်ဆိုင်ရာ စကားလုံးများနှင့် ယဉ်ကျေးသိမ်မွေ့သော ဂျပန်စာ (Keigo) ကိုလည်း တက်ကြွစွာ ဆက်လက်သင်ယူနေပါတယ်။'},
{id:'cg-my-8',industry:'caregiver',language:'my',
question:'စောင့်ရှောက်မှုသည် အသက်ကြီးသူများကို ပံ့ပိုးရန် အဖွဲ့လိုက် လုပ်ဆောင်ရသော အလုပ်ဖြစ်ပါတယ်။ ဝန်ထမ်းချင်း ပူးပေါင်းဆောင်ရွက်ရာမှာ ဘာက အရေးကြီးသလို ထင်ပါသလဲ။',
answer:'အသက်ကြီးသူ တစ်ဦးချင်းစီရဲ့ အခြေအနေကို တိကျစွာ မျှဝေခြင်းသည် အရေးအကြီးဆုံးလို့ ထင်ပါတယ်။ သေးငယ်တဲ့ပြောင်းလဲမှုများအတွက်တောင် ကိုယ်တိုင် ဆုံးဖြတ်မယ့်အစား အစီရင်ခံပြီး ဆွေးနွေးပါမယ်၊ အကြီးတန်းဝန်ထမ်းတွေနဲ့ အတည်ပြုပါမယ်။ အလုပ်များတဲ့အခါမှာလည်း တစ်ဦးကိုတစ်ဦး အသံပေးပြီး ကူညီသွားလိုပါတယ်။'},
{id:'cg-my-9',industry:'caregiver',language:'my',
question:'အသက်ကြီးသူ (သို့) သူတို့ရဲ့ မိသားစုက မကျေနပ်မှု (သို့) ပြင်းထန်တဲ့ စကားများ ပြောလာရင် ဘယ်လိုတုံ့ပြန်မလဲ။',
answer:'ပထမဦးဆုံး၊ စိတ်ထဲက အာရုံစူးစိုက်နားထောင်ပြီး သူတို့ရဲ့ခံစားချက်ကို နားလည်ရန် ကြိုးစားပါမယ်။ စိတ်လှုပ်ရှားစွာ တုံ့ပြန်မယ့်အစား တည်ငြိမ်စွာနေပြီး အခြေအနေကို သေချာစစ်ဆေးပါမယ်။ ကိုယ်တိုင် ဖြေရှင်းမရနိုင်ဘူးလို့ ခံစားရရင် ချက်ချင်း အထက်အရာရှိ (သို့) အကြီးတန်းဝန်ထမ်းကို အကြောင်းကြားပြီး အကြံဉာဏ်နဲ့အညီ အတူတကွ ဖြေရှင်းပါမယ်။ အသက်ကြီးသူနှင့် မိသားစုများ စိတ်ချမ်းသာစေအောင် ရိုးသားစွာ ရင်ဆိုင်လိုပါတယ်။'},
{id:'cg-my-10',industry:'caregiver',language:'my',
question:'နောက်ဆုံးအနေနဲ့ မေးချင်တာ ရှိပါသလား။',
answer:'ကျေးဇူးတင်ပါတယ်။ လူကြီးမင်းတို့ဌာနမှာ စောင့်ရှောက်ရေးဝန်ထမ်းတစ်ယောက်အနေနဲ့ မြန်မြန်ဆန်ဆန် အသားကျချင်လို့ပါ။ ဝန်ထမ်းအသစ်တစ်ဦးအနေနဲ့ အထူးဂရုစိုက်ရမယ့် စောင့်ရှောက်ရေးအချက်များ (သို့) ဂျပန်စာ လေ့ကျင့်ရေး အကူအညီရှိရင် ပြောပြပေးနိုင်မလား ခင်ဗျာ/ရှင့်။'},
];

// ===================================================
//  STATE
// ===================================================
let STATE = {
  lang: 'ja',
  industry: null,
  questions: [],
  qIndex: 0,
  ansOpen: false,
};

// ===================================================
//  MULTILINGUAL LABELS
// ===================================================
const L = {
  ja:{
    selectInd:'<ruby>業種<rt>ぎょうしゅ</rt></ruby>を<ruby>選<rt>えら</rt></ruby>んでください',
    qTag:'質問',
    ansShow:'<ruby>模範解答<rt>もはんかいとう</rt></ruby>を<ruby>見<rt>み</rt></ruby>る',
    ansHide:'<ruby>閉<rt>と</rt></ruby>じる',
    prev:'BACK',
    next:'NEXT',
    finish:'FINISH',
    compTitle:'COMPLETE!',
    compSub:'<ruby>全<rt>すべ</rt></ruby>ての<ruby>質問<rt>しつもん</rt></ruby>を<ruby>練習<rt>れんしゅう</rt></ruby>しました！<br><ruby>本番<rt>ほんばん</rt></ruby>でも<ruby>自信<rt>じしん</rt></ruby>を<ruby>持<rt>も</rt></ruby>って！',
    restart:'もう<ruby>一度<rt>いちど</rt></ruby>',
    noQ:'この<ruby>業種<rt>ぎょうしゅ</rt></ruby>・<ruby>言語<rt>げんご</rt></ruby>の<ruby>質問<rt>しつもん</rt></ruby>はまだありません',
    startBtn:'START',
    langName:'日本語',
    inds:{
      rentalcar:'レンタカー',
      hotel:'ホテル',
      restaurant:'<ruby>飲食<rt>いんしょく</rt></ruby>',
      driver:'ドライバー',
      caregiver:'<ruby>介護<rt>かいご</rt></ruby>'
    }
  },
  en:{
    selectInd:'Select an Industry',
    qTag:'QUESTION',
    ansShow:'Show Model Answer',
    ansHide:'Close',
    prev:'Prev',
    next:'Next',
    finish:'Finish',
    compTitle:'COMPLETE!',
    compSub:'You practiced all questions!<br>Go ace that interview!',
    restart:'Again',
    noQ:'No questions for this industry & language yet',
    startBtn:'START',
    langName:'English',
    inds:{rentalcar:'Rental Car',hotel:'Hotel',restaurant:'Restaurant',driver:'Driver',caregiver:'Caregiver'}
  },
  ne:{
    selectInd:'उद्योग छान्नुहोस्',
    qTag:'प्रश्न',
    ansShow:'आदर्श उत्तर हेर्नुहोस्',
    ansHide:'बन्द',
    prev:'अघिल्लो',
    next:'अर्को',
    finish:'सम्पन्न',
    compTitle:'सम्पन्न!',
    compSub:'सबै प्रश्नहरू अभ्यास भयो!<br>अन्तर्वार्तामा शुभकामना!',
    restart:'फेरि',
    noQ:'यस उद्योग र भाषाका लागि प्रश्नहरू छैनन्',
    startBtn:'START',
    langName:'नेपाली',
    inds:{rentalcar:'रेन्टल कार',hotel:'होटल',restaurant:'रेस्टुरेन्ट',driver:'ड्राइभर',caregiver:'हेरचाहकर्मी'}
  },
  vi:{
    selectInd:'Chọn ngành nghề',
    qTag:'CÂU HỎI',
    ansShow:'Xem câu trả lời mẫu',
    ansHide:'Đóng',
    prev:'Trước',
    next:'Tiếp',
    finish:'Hoàn thành',
    compTitle:'HOÀN THÀNH!',
    compSub:'Bạn đã luyện tập tất cả câu hỏi!<br>Chúc phỏng vấn thành công!',
    restart:'Lại',
    noQ:'Chưa có câu hỏi cho ngành và ngôn ngữ này',
    startBtn:'START',
    langName:'Tiếng Việt',
    inds:{rentalcar:'Thuê xe',hotel:'Khách sạn',restaurant:'Nhà hàng',driver:'Tài xế',caregiver:'Chăm sóc'}
  },
  my:{
    selectInd:'လုပ်ငန်းရွေးချယ်ပါ',
    qTag:'မေးခွန်း',
    ansShow:'ပုံစံဖြေကြားချက်ကြည့်မည်',
    ansHide:'ပိတ်မည်',
    prev:'နောက်သို့',
    next:'ရှေ့သို့',
    finish:'ပြီးဆုံး',
    compTitle:'ပြီးဆုံးပြီ!',
    compSub:'မေးခွန်းအားလုံး လေ့ကျင့်ပြီး!<br>အောင်မြင်ပါစေ!',
    restart:'ထပ်မံ',
    noQ:'ဤလုပ်ငန်းနှင့်ဘာသာစကားအတွက် မေးခွန်းမရှိသေးပါ',
    startBtn:'START',
    langName:'မြန်မာ',
    inds:{rentalcar:'ကားငှားလုပ်ငန်း',hotel:'ဟိုတယ်',restaurant:'စားသောက်ဆိုင်',driver:'ယာဉ်မောင်းသူ',caregiver:'စောင့်ရှောက်ရေးဝန်ထမ်း'}
  }
};

const IND_ICONS = {rentalcar:'🚗',hotel:'🏨',restaurant:'🍽️',driver:'🚌',caregiver:'🩺'};
const IND_KEYS  = ['rentalcar','hotel','restaurant','driver','caregiver'];

// ===================================================
//  FURIGANA DICTIONARY
// ===================================================
const RUBY_MAP = [
  // ── 介護関連・複合語（長い順に優先） ──
  ['介護福祉士養成課程','かいごふくしししようせいかてい'],
  ['普通自動車運転免許','ふつうじどうしゃうんてんめんきょ'],
  ['初任者研修','しょにんしゃけんしゅう'],
  ['入浴介助','にゅうよくかいじょ'],
  ['食事介助','しょくじかいじょ'],
  ['移乗介助','いじょうかいじょ'],
  ['おむつ交換','おむつこうかん'],
  ['認知症','にんちしょう'],
  ['利用者様','りようしゃさま'],
  ['感染対策','かんせんたいさく'],
  ['衛生管理','えいせいかんり'],
  ['交代制勤務','こうたいせいきんむ'],
  ['専門知識','せんもんちしき'],
  ['専門用語','せんもんようご'],
  ['介護業界','かいごぎょうかい'],
  ['介護福祉','かいごふくし'],
  ['高齢化','こうれいか'],

  // ── 4文字以上・複合語（長い順に優先） ──
  ['自己紹介','じこしょうかい'],
  ['専門学生','せんもんがっこう'],
  ['日常会話','にちじょうかいわ'],
  ['外国人観光客','がいこうくじんかんこうきゃく'],
  ['日常生活','にちじょうせいかつ'],
  ['左側通行','ひだりがわつうこう'],
  ['一時停止','いちじていし'],
  ['大型連休','おおがたれんきゅう'],
  ['業界用語','ぎょうかいようご'],
  ['日本語力','にほんごりょく'],
  ['接客用語','せっきゃくようご'],
  ['現在一生懸命','げんざいいっしょうけんめい'],
  ['異文化理解','いぶんかりかい'],
  ['体調管理','たいちょうかんり'],
  ['調理補助','ちょうりほじょ'],
  ['一生懸命','いっしょうけんめい'],
  ['異物混入','いぶつこんにゅう'],
  ['年末年始','ねんまつねんし'],
  ['歩行者優先','ほこうしゃゆうせん'],
  ['運行管理者','うんこうかんりしゃ'],






  // ── 3文字以上──
  ['交代制','こうたいせい'],
  ['繁忙期','はんぼうき'],

  ['雰囲気','ふんいき'],
  ['積極的','せっきょくてき'],
  ['語学力','ごがくりょく'],
  ['洗車後','せんしゃご'],
  ['母国語','ぼこくご'],
  ['世界中','せかいじゅう'],  
  ['言葉遣','ことばづか'],  
  ['最大限','さいだいげん'],  
  ['国内外','こくないがい'],  
  ['大丈夫','だいじょうぶ'],
  ['先輩方','せんぱいがた'],
  ['不快感','ふかいかん'],
  ['外国人','がいこくじん'],
  ['飲食店','いんしょくてん'],
  ['未経験','みけいけん'],
  ['時間帯','じかんたい'],
  ['飲食業','いんしょくぎょう'],
  ['金曜日','きんようび'],
  ['数年間','すうねんかん'],
  ['免許証','めんきょしょう'],
  ['無事故','むじこ'],
  ['無違反','むいはん'],
  ['通行帯','つうこうたい'],
  ['交差点','こうさてん'],
  ['配送先','はいそうさき'],
  ['接客時','せっきゃくじ'],
  ['一人前','いちにんまえ'],
  ['世界的','せかいてき'],
  ['体力面','たいりょくめん'],
  ['感情的','かんじょうてき'],

  // ── 2文字以上──
   ['将来','しょうらい'],
   ['年寄','としより'],
  ['職員','しょくいん'],
  ['尊厳','そんげん'],
  ['資格','しかく'],
  ['制度','せいど'],
  ['専門','せんもん'],
  ['弊社','へいしゃ'],
  ['養成','ようせい'],
  ['課程','かてい'],
  ['修了','しゅうりょう'],
  ['実習','じっしゅう'],
  ['相談','そうだん'],
  ['配慮','はいりょ'],
  ['継続','けいぞく'],
  ['同士','どうし'],
  ['変化','へんか'],
  ['新人','しんじん'],
  ['介助','かいじょ'],
  ['仕事','しごと'],
  ['頑張','がんば'],
  ['店長','てんちょう'],
  ['意味','いみ'],
  ['現場','げんば'],
  ['取得','しゅとく'],
  ['地理','ちり'],
  ['場面','ばめん'],
  ['家族','かぞく'],
  ['表情','ひょうじょう'],
   ['研修','けんしゅう'],
  ['美味','おい'],
  ['店員','てんいん'],
  ['担当','たんとう'],
  ['国名','くにめい'],
  ['滞在','たいざい'],
  ['発声','はっせい'],
  ['意識','いしき'],
  ['吸収','きゅうしゅう'],
  ['夜勤','やきん'],
  ['勤務','きんむ'],
  ['可能','かのう'],
  ['日頃','ひごろ'],
  ['視点','してん'],
  ['元気','げんき'],
  ['時間','じかん'],
  ['第一','だいいち'],
  ['標識','ひょうしき'],
  ['回送','かいそう'],
  ['笑顔','えがお'],
  ['日本','にほん'],
  ['免許','めんきょ'],
  ['普段','ふだん'],
  ['業務','ぎょうむ'],
  ['勉強','べんきょう'],
  ['学校','がっこう'],
  ['文化','ぶんか'],
  ['本日','ほんじつ'],
  ['業界','ぎょうかい'],
  ['利用','りよう'],
  ['非常','ひじょう'],
  ['清潔','せいけつ'],
  ['最初','さいしょ'],
  ['簡単','かんたん'],
  ['移動','いどう'],
  ['会社','かいしゃ'],  
  ['店舗','てんぽ'],
  ['当社','とうしゃ'],
  ['御社','おんしゃ'],
  ['手厚','てあつ'],
  ['熱意','ねつい'],
  ['一番','いちばん'],
  ['活気','かっき'],
  ['会話','かいわ'],
  ['日常','にちじょう'],
  ['社員','しゃいん'],
  ['曖昧','あいまい'],
  ['言葉','ことば'],
  ['電話','でんわ'],  
  ['不安','ふあん'],
  ['緊張','きんちょう'],
  ['場所','ばしょ'],
  ['感動','かんどう'],
  ['素晴','すばら'],
  ['一員','いちいん'],
  ['客様','きゃくさま'],
  ['語学','ごがく'],
  ['海外','かいがい'],
  ['交通','こうつう'],
  ['説明','せつめい'],
  ['完全','かんぜん'],
  ['理解','りかい'],
  ['注意','ちゅうい'],
  ['翻訳','ほんやく'],
  ['指示','しじ'],
  ['土日','どにち'],
  ['祝日','しゅくじつ'],
  ['夏休','なつやす'],
  ['時期','じき'],
  ['出勤','しゅっきん'],
  ['貢献','こうけん'],
  ['採用','さいよう'],
  ['当日','とうじつ'],
  ['事前','じぜん'],
  ['知識','ちしき'],
  ['感銘','かんめい'],
  ['気配','きくば'],
  ['観光','かんこう'],
  ['幅広','はばひろ'],
  ['上質','じょうしつ'],
  ['今回','こんかい'],
  ['希望','きぼう'],
  ['部署','ぶしょ'],
  ['印象','いんしょう'],
  ['左右','さゆう'],
  ['重要','じゅうよう'],
  ['敬語','けいご'],
  ['部分','ぶぶん'],
  ['髪型','かみがた'],
  ['服装','ふくそう'],
  ['毎日','まいにち'],
  ['入念','にゅうねん'],
  ['習慣','しゅうかん'],
  ['大切','たいせつ'],
  ['相手','あいて'],
  ['尊重','そんちょう'],
  ['否定','ひてい'],
  ['姿勢','しせい'],
  ['体力','たいりょく'],
  ['柔軟','じゅうなん'],
  ['部屋','へや'],
  ['不満','ふまん'],
  ['不快','ふかい'],
  ['自分','じぶん'],
  ['先輩','せんぱい'],
  ['最後','さいご'],
  ['当店','とうてん'],
  ['以前','いぜん'],
  ['最高','さいこう'],
  ['一緒','いっしょ'],
  ['接客','せっきゃく'],
  ['魅力','みりょく'],
  ['携わ','たずさわ'],
  ['応募','おうぼ'],
  ['貴社','きしゃ'],
  ['運営','うんえい'],
  ['照合','しょうごう'],
  ['規定','きてい'],
  ['撮影','さつえい'],
  ['返却','へんきゃく'],
  ['貸出','かしだし'],
  ['車両','しゃりょう'],
  ['予約','よやく'],
  ['把握','はあく'],
  ['役割','やくわり'],
  ['分担','ぶんたん'],
  ['明確','めいかく'],
  ['調整','ちょうせい'],
  ['挨拶','あいさつ'],
  ['迅速','じんそく'],
  ['対応','たいおう'],
  ['謝罪','しゃざい'],
  ['誠意','せいい'],
  ['引継','ひきつぎ'],
  ['連携','れんけい'],
  ['冷静','れいせい'],
  ['状況','じょうきょう'],
  ['把握','はあく'],
  ['安全','あんぜん'],
  ['手順','てじゅん'],
  ['徹底','てってい'],
  ['厨房','ちゅうぼう'],
  ['共有','きょうゆう'],
  ['正確','せいかく'],
  ['志望','しぼう'],
  ['充実','じゅうじつ'],
  ['目的','もくてき'],
  ['停車','ていしゃ'],
  ['通報','つうほう'],
  ['処置','しょち'],
  ['誠実','せいじつ'],
  ['優先','ゆうせん'],
  ['連絡','れんらく'],
  ['報告','ほうこく'],
  ['写真','しゃしん'],
  ['上司','じょうし'],
  ['確認','かくにん'],
  ['判断','はんだん'],
  ['説明','せつめい'],
  ['旅行','りょこう'],
  ['生活','せいかつ'],
  ['地域','ちいき'],
  ['運転','うんてん'],
  ['長年','ながねん'],
  ['疲労','ひろう'],
  ['睡眠','すいみん'],
  ['確保','かくほ'],
  ['水分','すいぶん'],
  ['補給','ほきゅう'],
  ['適度','てきど'],
  ['習慣','しゅうかん'],
  ['休憩','きゅうけい'],
  ['無理','むり'],
  ['料理','りょうり'],
  ['注文','ちゅうもん'],
  ['笑顔','えがお'],
  ['元気','げんき'],
  ['食事','しょくじ'],
  ['飲食','いんしょく'],
  ['提案','ていあん'],
  ['内容','ないよう'],
  ['丁寧','ていねい'],
  ['情報','じょうほう'],
  ['解決','かいけつ'],
  ['問題','もんだい'],
  ['即座','そくざ'],
  ['安心','あんしん'],
  ['満足','まんぞく'],
  ['快適','かいてき'],
  ['気持','きも'],
  ['自信','じしん'],
  ['本番','ほんばん'],
  ['練習','れんしゅう'],
  ['一覧','いちらん'],
  ['管理','かんり'],
  ['役立','やくだ'],
  ['社会','しゃかい'],
  ['提供','ていきょう'],
  ['健康','けんこう'],
  ['方法','ほうほう'],
  ['理由','りゆう'],
  ['場合','ばあい'],
  ['時間','じかん'],
  ['準備','じゅんび'],
  ['経験','けいけん'],
  ['業種','ぎょうしゅ'],
  ['言語','げんご'],
  ['質問','しつもん'],
  ['緊急','きんきゅう'],
  ['関係','かんけい'],
  ['機関','きかん'],
  ['救急','きゅうきゅう'],
  ['一度','いちど'],
  ['最後','さいご'],
  ['必要','ひつよう'],
  ['出発','しゅっぱつ'],
  ['走行','そうこう'],
  ['母国','ぼこく'],
  ['年間','ねんかん'],
  ['協力','きょうりょく'],
  ['週末','しゅうまつ'],
  ['衛生','えいせい'],
  ['手洗','てあら'],
  ['調理','ちょうり'],
  ['消毒','しょうどく'],
  ['帽子','ぼうし'],
  ['着用','ちゃくよう'],
  ['返事','へんじ'],
  ['全員','ぜんいん'],
  ['仲良','なかよ'],
  ['間違','まちが'],
  ['勝手','かって'],
  ['経営','けいえい'],
  ['事業','じぎょう'],
  ['展開','てんかい'],
  ['自身','じしん'],
  ['成長','せいちょう'],
  ['存在','そんざい'],
  ['責任','せきにん'],
  ['物事','ものごと'],
  ['配送','はいそう'],
  ['確実','かくじつ'],
  ['荷物','にもつ'],
  ['信頼','しんらい'],
  ['一部','いちぶ'],
  ['現在','げんざい'],
  ['有効','ゆうこう'],
  ['地図','ちず'],
  ['効率','こうりつ'],
  ['工夫','くふう'],
  ['規則','きそく'],
  ['義務','ぎむ'],
  ['厳守','げんしゅ'],
  ['飲酒','いんしゅ'],
  ['絶対','ぜったい'],
  ['じゅうぶん','じゅうぶん'],
  ['点検','てんけん'],
  ['行動','こうどう'],
  ['渋滞','じゅうたい'],
  ['配達','はいたつ'],
  ['十分','じゅうぶん'],
  ['体調','たいちょう'],
  ['万全','ばんぜん'],
  ['状態','じょうたい'],
  ['自己','じこ'],
  ['直接','ちょくせつ'],
  ['主要','しゅよう'],
  ['道路','どうろ'],
  ['実感','じっかん'],
  ['介護','かいご'],
  ['技術','ぎじゅつ'],
    ['抵抗','ていこう'],
    ['真剣','しんけん'],

  // ── 1文字以上──
   ['急','きゅう'],
   ['驚','おどろ'],
   ['繰','く'],
     ['同','おな'],
   ['惹','ひ'],
    ['寄','よ'],
   ['添','そ'],
  ['控','ひか'],
  ['怠','おこた'],
  ['遅','おく'],
  ['迷','まよ'],
  ['停','と'],
  ['夏','なつ'],
  ['暑','あつ'],
  ['冬','ふゆ'],
  ['寒','さむ'],
  ['摂','と'],
  ['会','あ'],
  ['先','さき'],
  ['目','め'],
  ['頼','たの'],
  ['今','いま'],
  ['点','てん'],
  ['進','すす'],
  ['長','なが'],
  ['積','つ'],
  ['続','つづ'],
  ['極','きわ'],
  ['後','ご'],
  ['近','ちか'],
  ['関','かか'],
  ['支','ささ'],
  ['日','ひ'],
  ['守','まも'],
  ['組','く'],
  ['届','とど'],
  ['扱','あつか'],
  ['年','ねん'],
  ['経','た'],
  ['的','てき'],
  ['特','とく'],
  ['逆','ぎゃく'],
  ['詳','くわ'],
  ['走','はし'],
   ['着','つ'],
  ['防','ふせ'],
  ['髪','かみ'],
  ['毛','け'],
  ['落','お'],
  ['大','おお'],
  ['声','こえ'],
  ['伝','つた'],
  ['出','だ'],
  ['詫','わ'],
  ['下','さ'],
  ['新','あたら'],
  ['作','つく'],
  ['直','なお'],
  ['夜','よる'],

  ['覚','おぼ'],
  ['皆','みな'],
  ['初','はじ'],
  ['答','こた'],
  ['動','うご'],
  ['繋','つなが'],
  ['教','おし'],
  ['立','た'],
  ['盛','も'],
  ['上','あ'],
  ['爪','つめ'],
  ['保','たも'],
  ['短','みじか'],
  ['切','き'],
  ['念','ねん'],
  ['狭','せま'],
  ['道','みち'],
  ['悪','わる'],
  ['小','ちい'],
  ['場','ば'],
  ['洗','あら'],
  ['気','き'],
  ['配','くば'],
  ['合','あ'],
  ['入','はい'],
  ['汚','よご'],
  ['怒','おこ'],
  ['訳','わけ'],
  ['話','はなし'],
  ['人','ひと'],
  ['接','せっ'],
  ['店','みせ'],
  ['厳','きび'],
  ['求','もと'],
  ['与','あた'],
  ['乱','みだ'],
  ['鏡','かがみ'],
  ['常','つね'],
  ['違','ちが'],
  ['耳','みみ'],
  ['傾','かた'],
  ['培','つちか'],
  ['良','よ'],  
  ['正','ただ'],
  ['早','はや'],
    ['互','たが'],
   ['助','たす'],
  ['身','み'],
  ['付','つ'],
  ['最','もっと'],
  ['顔','かお'],
  ['職','しょく'],
  ['細','こま'],
  ['当','とう'],
  ['例','れい'],
  ['愛','あい'],
  ['難','むずか'],
  ['周','まわ'],
  ['仰','あお'],
  ['忙','いそ'],
  ['喜','よろこ'],
  ['伺','うかが'],
  ['力','ちから'],
  ['限','かぎ'],
  ['考','かんが'],
  ['心','こころ'],
  ['整','ととの'],
  ['鍛','きた'],
  ['恥','はず'],
  ['向','む'],
  ['受','う'],
  ['時','とき'],
  ['焦','あせ'],
  ['言','い'],
  ['努','つと'],
  ['通','つう'],
  ['重','かさ'],  
  ['促','うなが'],
  ['止','と'],
  ['必','かなら'],
  ['何','なに'],
  ['除','のぞ'],
  ['壁','かべ'],
  ['使','つか'],
  ['他','た'],
  ['行','おこ'],
  ['主','おも'],
  ['私','わたし'],
  ['強','つよ'],
  ['明','あか'],
  ['来','き'],
  ['申','もう'],
  ['参','まい'],
  ['学','まな'],
  ['数','かず'],
  ['中','なか'],
  ['働','はたら'],
  ['思','おも'],
  ['際','さい'],
  ['車','くるま'],
  ['深','ふか'],
  ['旅','たび'],
  ['多','おお'],
  ['方','かた'],
  ['返','かえ'],
  ['慣','な'],
  ['聞','き'],
  ['取','と'],
  ['感','かん'],
  ['活','い'],
  ['知','し'],
  ['願','ねが'],
  ['密','みつ'],









  ['思','おも'],
  ['役','やく'],
  ['前','まえ'],
  ['次','つぎ'],
  ['全','すべ'],
  ['見','み'],
  ['持','も'],
  ['選','えら'],
];

function addRuby(text) {
  if(!text) return '';

  // Step1: HTMLエスケープ
  let s = text
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');

  // Step2: 単語マップをループして置換
  RUBY_MAP.forEach(([k, r]) => {
    const safe = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    // 【解説】
    // (<ruby[^>]*>([\s\S]*?)<\/ruby>) で、すでに変換済みのrubyタグ全体をマッチさせてそのまま残す（$1）
    // そうではない生のテキスト部分にある単語（safe）だけをマッチさせて、rubyタグに変換する
    const re = new RegExp(`(<ruby[^>]*>[\\s\\S]*?<\\/ruby>)|${safe}`, 'g');
    
    s = s.replace(re, (match, p1) => {
      // すでにrubyタグだった部分はそのまま返す（二重ルビ防止）
      if (p1) return p1; 
      // 生の単語だった場合はルビを振る
      return `<ruby>${k}<rt>${r}</rt></ruby>`;
    });
  });

  return s.replace(/\n/g, '<br>');
}

// ===================================================
//  PARTICLE ANIMATION
// ===================================================
function createParticles(){
  const container = document.getElementById('start-particles');
  for(let i=0;i<25;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random()*3+1;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      bottom:${Math.random()*-20}%;
      animation-duration:${Math.random()*12+8}s;
      animation-delay:${Math.random()*8}s;
    `;
    container.appendChild(p);
  }
}

// ===================================================
//  START SCREEN
// ===================================================
function setStartLang(lang){
  STATE.lang = lang;
  document.querySelectorAll('#start-lang-select .start-lang-btn')
    .forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));
  const t = L[lang];
  document.getElementById('start-btn-lbl').textContent = t.startBtn;
}

function handleStartBtn(e){
  // Ripple
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'start-btn-ripple';
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;`;
  btn.appendChild(ripple);
  setTimeout(()=>ripple.remove(), 700);

  // Transition
  const startScreen = document.getElementById('screen-start');
  startScreen.classList.add('hide');
  setTimeout(()=>{
    startScreen.style.display='none';
  }, 800);

  applyLang(STATE.lang);
  renderIndustryGrid();
}

function goHome(){
  document.getElementById('screen-start').style.display='flex';
  document.getElementById('screen-start').classList.remove('hide');
  STATE.industry = null;
  STATE.questions = [];
  STATE.qIndex = 0;
  document.getElementById('qa-panel').style.display='none';
  document.getElementById('completion').classList.remove('visible');
  document.getElementById('no-q').style.display='none';
  document.querySelectorAll('.industry-card').forEach(c=>c.classList.remove('active'));
}

// ===================================================
//  LANGUAGE APPLY
// ===================================================
function applyLang(lang){
  STATE.lang = lang;
  document.body.className = 'lang-'+lang;
  const t = L[lang];

  document.getElementById('g-lang-name').textContent = t.langName;
  document.getElementById('u-label-industry').innerHTML = t.selectInd;
  document.getElementById('comp-title').textContent = t.compTitle;
  document.getElementById('comp-sub').innerHTML = t.compSub;

  // lang bar
  document.querySelectorAll('#main-lang-bar .lang-btn')
    .forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));

  renderIndustryGrid();
  if(STATE.industry && STATE.questions.length>0) renderQuestion();
}

function switchLang(lang){
  applyLang(lang);
  if(STATE.industry) loadQuestions();
}

// ===================================================
//  INDUSTRY GRID
// ===================================================
function renderIndustryGrid(){
  const t = L[STATE.lang];
  const grid = document.getElementById('industry-grid');
  if(!grid) return;
  grid.innerHTML = IND_KEYS.map(key=>`
    <div class="industry-card${STATE.industry===key?' active':''}" onclick="selectIndustry('${key}')">
      <div class="industry-icon">${IND_ICONS[key]}</div>
      <div class="industry-name">${t.inds[key]}</div>
    </div>
  `).join('');
}

// ===================================================
//  Q&A LOGIC
// ===================================================
function selectIndustry(ind){
  STATE.industry = ind;
  STATE.qIndex = 0;
  renderIndustryGrid();
  loadQuestions();
  setTimeout(()=>{
    const panel = document.getElementById('qa-panel');
    if(panel.style.display!=='none') panel.scrollIntoView({behavior:'smooth',block:'start'});
  },150);
}

function loadQuestions(){
  document.getElementById('qa-panel').style.display='none';
  document.getElementById('completion').classList.remove('visible');
  document.getElementById('no-q').style.display='none';

  STATE.questions = QUESTIONS.filter(q=>
    q.industry===STATE.industry && q.language===STATE.lang
  );
  STATE.qIndex = 0;
  STATE.ansOpen = false;

  if(!STATE.questions.length){
    document.getElementById('no-q').style.display='block';
    return;
  }
  document.getElementById('qa-panel').style.display='block';
  renderQuestion();
}

function renderQuestion(){
  const t = L[STATE.lang];
  const qs = STATE.questions, idx = STATE.qIndex, total = qs.length, q = qs[idx];
  closeAnswer();

  document.getElementById('progress-fill').style.width = ((idx+1)/total*100)+'%';
  document.getElementById('progress-label').textContent = `${idx+1}/${total}`;
  document.getElementById('q-num-bg').textContent = String(idx+1).padStart(2,'0');
  document.getElementById('q-tag').textContent = t.qTag;

  if(STATE.lang==='ja'){
    document.getElementById('q-text').innerHTML = addRuby(q.question);
    document.getElementById('ans-inner').innerHTML = addRuby(q.answer||'');
    document.getElementById('ans-toggle-lbl').innerHTML = t.ansShow;
    document.getElementById('lbl-prev').innerHTML = t.prev;
    document.getElementById('lbl-next').innerHTML = idx===total-1 ? t.finish : t.next;
  } else {
    document.getElementById('q-text').textContent = q.question;
    document.getElementById('ans-inner').innerHTML = (q.answer||'').replace(/\n/g,'<br>');
    document.getElementById('ans-toggle-lbl').textContent = t.ansShow;
    document.getElementById('lbl-prev').textContent = t.prev;
    document.getElementById('lbl-next').textContent = idx===total-1 ? t.finish : t.next;
  }

  document.getElementById('btn-prev').disabled = idx===0;

  // Dots
  const dots = document.getElementById('nav-dots');
  dots.innerHTML = qs.map((_,i)=>
    `<button class="nav-dot${i===idx?' active':''}" aria-label="Q${i+1}" onclick="goTo(${i})"></button>`
  ).join('');

  // Animate card
  const card = document.querySelector('.q-card');
  if(card){card.style.animation='none';void card.offsetWidth;card.style.animation='';}
}

function toggleAnswer(){
  STATE.ansOpen = !STATE.ansOpen;
  const t = L[STATE.lang];
  const toggle = document.getElementById('ans-toggle');
  toggle.classList.toggle('open', STATE.ansOpen);
  document.getElementById('ans-body').classList.toggle('open', STATE.ansOpen);
  const lbl = document.getElementById('ans-toggle-lbl');
  if(STATE.lang==='ja'){
    lbl.innerHTML = STATE.ansOpen ? t.ansHide : t.ansShow;
  } else {
    lbl.textContent = STATE.ansOpen ? t.ansHide : t.ansShow;
  }
}

function closeAnswer(){
  STATE.ansOpen = false;
  const t = L[STATE.lang];
  document.getElementById('ans-toggle').classList.remove('open');
  document.getElementById('ans-body').classList.remove('open');
  const lbl = document.getElementById('ans-toggle-lbl');
  if(lbl){
    if(STATE.lang==='ja') lbl.innerHTML = t.ansShow;
    else lbl.textContent = t.ansShow;
  }
}

function navigate(dir){
  const total = STATE.questions.length, next = STATE.qIndex+dir;
  if(next<0) return;
  if(next>=total){ showCompletion(); return; }
  goTo(next);
}

function goTo(idx){ STATE.qIndex=idx; renderQuestion(); }

function showCompletion(){
  document.getElementById('qa-panel').style.display='none';
  document.getElementById('completion').classList.add('visible');
  document.getElementById('completion').scrollIntoView({behavior:'smooth',block:'start'});
}

function restartPractice(){
  STATE.qIndex = 0;
  document.getElementById('completion').classList.remove('visible');
  document.getElementById('qa-panel').style.display='block';
  renderQuestion();
}

// ===================================================
//  TOAST & UTILS
// ===================================================
let _tt;
function showToast(msg, type='success'){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  clearTimeout(_tt);
  _tt = setTimeout(()=>t.classList.remove('show'), 3000);
}

// ===================================================
//  INIT
// ===================================================
window.addEventListener('DOMContentLoaded', ()=>{
  createParticles();
  // Scroll top button
  window.addEventListener('scroll',()=>{
    document.getElementById('scroll-top').classList.toggle('visible', window.scrollY>200);
  });
  applyLang('ja');
  renderIndustryGrid();
});
