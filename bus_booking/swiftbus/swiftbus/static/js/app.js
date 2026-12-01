/* ==========================================================================
   SwiftBus - Shared Header, Footer, Theme, Whole-Site i18n (EN/HI/TE/TA/KN)
   ========================================================================== */

(function (window) {
  const SUPPORTED_LANGS = ['en', 'hi', 'te', 'ta', 'kn', 'ml'];

  const I18N = {
    en: {
      nav_home: 'Home',
      nav_search: 'Search Buses',
      nav_hire: 'Bus Hire',
      nav_offers: 'Offers',
      nav_bookings: 'My Bookings',
      nav_account: 'My Account',
      nav_support: 'Help & Support',
      login_btn: 'Login / Sign Up'
    },
    hi: {
      nav_home: 'होम',
      nav_search: 'बस खोजें',
      nav_hire: 'बस किराया',
      nav_offers: 'ऑफ़र',
      nav_bookings: 'मेरी बुकिंग',
      nav_account: 'मेरा खाता',
      nav_support: 'सहायता',
      login_btn: 'लॉगिन / रजिस्टर'
    },
    te: {
      nav_home: 'హోమ్',
      nav_search: 'బస్సులు వెతకండి',
      nav_hire: 'బస్సు అద్దె',
      nav_offers: 'ఆఫర్లు',
      nav_bookings: 'నా బుకింగ్స్',
      nav_account: 'నా ఖాతా',
      nav_support: 'సహాయం',
      login_btn: 'లాగిన్ / సైన్ అప్'
    },
    ta: {
      nav_home: 'முகப்பு',
      nav_search: 'பேருந்து தேடு',
      nav_hire: 'பேருந்து வாடகை',
      nav_offers: 'சலுகைகள்',
      nav_bookings: 'என் முன்பதிவுகள்',
      nav_account: 'என் கணக்கு',
      nav_support: 'உதவி',
      login_btn: 'உள்நுழை / பதிவு'
    },
    kn: {
      nav_home: 'ಮುಖಪುಟ',
      nav_search: 'ಬಸ್ ಹುಡುಕಿ',
      nav_hire: 'ಬಸ್ ಬಾಡಿಗೆ',
      nav_offers: 'ಆಫರ್‌ಗಳು',
      nav_bookings: 'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು',
      nav_account: 'ನನ್ನ ಖಾತೆ',
      nav_support: 'ಸಹಾಯ',
      login_btn: 'ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್'
    },
    ml: {
      nav_home: 'ഹോം',
      nav_search: 'ബസ് തിരയുക',
      nav_hire: 'ബസ് വാടകയ്ക്ക്',
      nav_offers: 'ഓഫറുകൾ',
      nav_bookings: 'എന്റെ ബുക്കിംഗുകൾ',
      nav_account: 'എന്റെ അക്കൗണ്ട്',
      nav_support: 'സഹായം',
      login_btn: 'ലോഗിൻ / സൈൻ അപ്പ്'
    }
  };

  const PHRASES = {
    hi: {
      'Book Intercity Bus Tickets in Seconds': 'सेकंडों में इंटरसिटी बस टिकट बुक करें',
      'Compare AC Sleepers, Luxury Volvos, and Express Seaters across verified operators with live GPS tracking, 10-min seat hold, and zero booking hassles.': 'लाइव GPS ट्रैकिंग, 10-मिनट सीट होल्ड और बिना किसी परेशानी के सत्यापित ऑपरेटरों की एसी स्लीपर, लग्ज़री वोल्वो और एक्सप्रेस बसों की तुलना करें।',
      '⚡ Primo Coaches • Round-Trip Saver • Instant QR E-Tickets': '⚡ प्रीमो कोच • राउंड-ट्रिप बचत • तुरंत QR ई-टिकट',
      'One Way': 'वन वे',
      'Round Trip (Save 10%)': 'राउंड ट्रिप (10% बचत)',
      'Check PNR': 'PNR जांचें',
      'Quick PNR Check (e.g. SB20269104)': 'तुरंत PNR जांचें (जैसे SB20269104)',
      'From': 'कहाँ से',
      'To': 'कहाँ तक',
      'Departure city': 'प्रस्थान शहर',
      'Destination city': 'गंतव्य शहर',
      'Onward Date': 'जाने की तारीख',
      'Return Date': 'वापसी की तारीख',
      'Return Date (Optional)': 'वापसी की तारीख (वैकल्पिक)',
      'Journey Date': 'यात्रा की तारीख',
      'Search Buses': 'बसें खोजें',
      'Modify Search': 'खोज बदलें',
      'Recent:': 'हाल ही में:',
      'Happy Travelers': 'खुश यात्री',
      'Verified Operators & Buses': 'सत्यापित ऑपरेटर और बसें',
      'On-Time Primo Arrivals': 'समय पर प्रीमो आगमन',
      'Live GPS & Instant Refunds': 'लाइव GPS और तुरंत रिफंड',
      'Special Offers & Discounts': 'विशेष ऑफ़र और छूट',
      'Click any promo code to copy and apply at checkout': 'चेकआउट पर कॉपी और लागू करने के लिए किसी भी प्रोमो कोड पर क्लिक करें',
      'View All Offers →': 'सभी ऑफ़र देखें →',
      'NEW • SWIFTBUS CHARTER': 'नया • स्विफ्टबस चार्टर',
      'Need a Full Bus for Weddings, Tours or Corporate Trips?': 'शादी, टूर या कॉर्पोरेट यात्रा के लिए पूरी बस चाहिए?',
      'Hire 20-Seater Mini Buses, 32-Seater Executive Coaches, or 45-Seater Luxury Volvos with transparent per-km quotes.': 'पारदर्शी प्रति-किमी दरों के साथ 20-सीटर मिनी बस, 32-सीटर कोच या 45-सीटर लग्ज़री वोल्वो किराए पर लें।',
      'Calculate Hire Quote →': 'किराया कोटेशन देखें →',
      'Popular Bus Routes': 'लोकप्रिय बस मार्ग',
      'Most booked intercity corridors with instant seat selection': 'तुरंत सीट चयन के साथ सबसे अधिक बुक किए गए मार्ग',
      'Explore All Routes': 'सभी मार्ग देखें',
      'Popular Destinations': 'लोकप्रिय गंतव्य',
      'Top travel hubs connected by daily AC sleeper & seater coaches': 'दैनिक एसी स्लीपर और सीटर बसों से जुड़े प्रमुख शहर',
      'Featured Bus Operators': 'प्रमुख बस ऑपरेटर',
      'Trusted fleet partners rated highly by verified travelers': 'सत्यापित यात्रियों द्वारा उच्च रेटिंग प्राप्त विश्वसनीय ऑपरेटर',
      'What Travelers Say': 'यात्रियों की राय',
      'Verified reviews from recent SwiftBus journeys': 'हालिया स्विफ्टबस यात्राओं की सत्यापित समीक्षाएं',
      'Frequently Asked Questions': 'अक्सर पूछे जाने वाले प्रश्न',
      'Everything you need to know about tickets, round-trips, cancellations & bus hire': 'टिकट, राउंड-ट्रिप, रद्दीकरण और बस किराए के बारे में पूरी जानकारी',
      'Help Center': 'सहायता केंद्र',
      'Grab Offer →': 'ऑफ़र पाएं →',
      'Book Round-Trip →': 'राउंड-ट्रिप बुक करें →',
      'Get Hire Quote →': 'कोटेशन पाएं →',
      'Explore EV Buses →': 'EV बसें देखें →',
      'Book Now →': 'अभी बुक करें →',
      '✓ Verified': '✓ सत्यापित',
      'Travel Services': 'यात्रा सेवाएं',
      'Home': 'होम',
      'Search & Book Buses': 'बसें खोजें और बुक करें',
      'Bus Hire / Group Charter': 'बस किराया / ग्रुप चार्टर',
      'Offers & Promo Codes': 'ऑफ़र और प्रोमो कोड',
      'My Bookings & Live Track': 'मेरी बुकिंग और लाइव ट्रैक',
      'Help & Legal': 'सहायता और कानूनी',
      'Help Center & FAQs': 'सहायता केंद्र और FAQ',
      'Contact Us': 'संपर्क करें',
      'Privacy Policy': 'गोपनीयता नीति',
      'Terms & Conditions': 'नियम और शर्तें',
      'Cancellation & Refund': 'रद्दीकरण और रिफंड',
      '24/7 Support & Deal Alerts': '24/7 सहायता और डील अलर्ट',
      'Email or WhatsApp no.': 'ईमेल या WhatsApp नंबर',
      'Subscribe': 'सदस्यता लें',
      'Book intercity AC sleepers, Primo luxury Volvos, Round-Trips, and Group Bus Charters with live GPS tracking and instant QR e-tickets.': 'लाइव GPS ट्रैकिंग और तुरंत QR ई-टिकट के साथ एसी स्लीपर, प्रीमो लग्ज़री वोल्वो, राउंड-ट्रिप और ग्रुप बस बुक करें।',
      'Filters': 'फ़िल्टर',
      'Clear All': 'सभी साफ़ करें',
      'Smart Highlights': 'स्मार्ट हाइलाइट्स',
      '⭐ Primo Top-Rated': '⭐ प्रीमो टॉप-रेटेड',
      '📍 Live GPS Tracking': '📍 लाइव GPS ट्रैकिंग',
      'Bus Type': 'बस का प्रकार',
      'AC Buses': 'AC बसें',
      'Non-AC Buses': 'Non-AC बसें',
      'Seat / Berth Layout': 'सीट / बर्थ लेआउट',
      'Sleeper': 'स्लीपर',
      'Seater': 'सीटर',
      'Departure Time': 'प्रस्थान समय',
      'Arrival Time': 'आगमन समय',
      'Morning (06:00 - 12:00)': 'सुबह (06:00 - 12:00)',
      'Afternoon (12:00 - 18:00)': 'दोपहर (12:00 - 18:00)',
      'Evening (18:00 - 21:00)': 'शाम (18:00 - 21:00)',
      'Night (21:00 - 06:00)': 'रात (21:00 - 06:00)',
      'Bus Operators': 'बस ऑपरेटर',
      'Boarding Point': 'बोर्डिंग पॉइंट',
      'Dropping Point': 'ड्रॉपिंग पॉइंट',
      'All Boarding Points': 'सभी बोर्डिंग पॉइंट',
      'All Dropping Points': 'सभी ड्रॉपिंग पॉइंट',
      '♡ Save Route': '♡ रूट सहेजें',
      '🔔 Price Alert': '🔔 प्राइस अलर्ट',
      'Recommended': 'अनुशंसित',
      'Price: Low to High': 'कीमत: कम से अधिक',
      'Price: High to Low': 'कीमत: अधिक से कम',
      'Top Rated': 'शीर्ष रेटेड',
      'Starts from': 'शुरुआती कीमत',
      'Select Seats': 'सीट चुनें',
      'Hide Seats': 'सीट छिपाएं',
      '📷 Bus Photos & Amenities': '📷 बस फ़ोटो और सुविधाएं',
      '📋 Cancellation Policy': '📋 रद्दीकरण नीति',
      'Available': 'उपलब्ध',
      'Booked': 'बुक की गई',
      'Selected': 'चयनित',
      'Ladies': 'महिलाएं',
      'Gents': 'पुरुष',
      'Lower Deck': 'निचला डेक',
      'Upper Deck': 'ऊपरी डेक',
      'Boarding & Dropping Points': 'बोर्डिंग और ड्रॉपिंग पॉइंट',
      'Select Boarding Point': 'बोर्डिंग पॉइंट चुनें',
      'Select Dropping Point': 'ड्रॉपिंग पॉइंट चुनें',
      'Proceed to Passenger Details →': 'यात्री विवरण पर जाएं →',
      'Confirm Onward & Pick Return Bus →': 'जाने की बस पक्की करें और वापसी बस चुनें →',
      'Passenger Details & Checkout': 'यात्री विवरण और भुगतान',
      '1. Passenger Details': '1. यात्री विवरण',
      '2. Contact, GST & Protection Add-ons': '2. संपर्क, GST और सुरक्षा ऐड-ऑन',
      '3. Payment Method': '3. भुगतान का तरीका',
      'Apply': 'लागू करें',
      'Debit / Credit Card': 'डेबिट / क्रेडिट कार्ड',
      'Net Banking': 'नेट बैंकिंग',
      'No buses match your selected filters': 'आपके चुने गए फ़िल्टर से कोई बस मेल नहीं खाती',
      '🚐 SwiftBus Charter & Group Travel': '🚐 स्विफ्टबस चार्टर और ग्रुप यात्रा',
      'Hire a Bus for Group Trips, Weddings & Corporate Tours': 'ग्रुप ट्रिप, शादी और कॉर्पोरेट टूर के लिए बस किराए पर लें',
      'Instant transparent charter calculator with driver allowance, fuel, and verified luxury coaches.': 'ड्राइवर भत्ता, ईंधन और सत्यापित लग्ज़री कोच के साथ तुरंत पारदर्शी चार्टर कैलकुलेटर।',
      'Calculate Instant Quote & Request Charter': 'तुरंत कोटेशन निकालें और चार्टर बुक करें',
      'Pickup City': 'पिकअप शहर',
      'Destination City': 'गंतव्य शहर',
      'Trip Start Date': 'यात्रा शुरू तारीख',
      'Trip Days': 'यात्रा के दिन',
      'Est. Total Km': 'अनुमानित कुल किमी',
      'Coach / Bus Type': 'कोच / बस का प्रकार',
      'Passengers Count': 'यात्रियों की संख्या',
      'Contact Name': 'संपर्क नाम',
      'Phone Number': 'फ़ोन नंबर',
      'Trip Purpose': 'यात्रा का उद्देश्य',
      'Submit Charter Request': 'चार्टर अनुरोध भेजें',
      'Why Charter with SwiftBus?': 'स्विफ्टबस चार्टर क्यों चुनें?',
      'Recent Charter Quotes': 'हालिया चार्टर कोटेशन',
      '🎁 Exclusive Bus Deals': '🎁 विशेष बस डील्स',
      'Offers, Promo Codes & Cashback': 'ऑफ़र, प्रोमो कोड और कैशबैक',
      'Save more on every journey with first-booking codes, festival sales, wallet cashback, and referral rewards.': 'पहली बुकिंग कोड, त्यौहार सेल, वॉलेट कैशबैक और रेफरल के साथ हर यात्रा पर बचत करें।',
      'All Offers': 'सभी ऑफ़र',
      'First Booking': 'पहली बुकिंग',
      'Festival Offers': 'त्यौहार ऑफ़र',
      'Cashback': 'कैशबैक',
      'Referral Discounts': 'रेफरल छूट',
      'Invite Friends, Earn ₹150 Each': 'दोस्तों को आमंत्रित करें, ₹150 कमाएं',
      'Copy Referral': 'रेफरल कॉपी करें',
      'My Bookings & Ticket Management': 'मेरी बुकिंग और टिकट प्रबंधन',
      'View QR E-Tickets, track live bus location, send tickets via Email/SMS, or manage cancellations & refunds.': 'QR ई-टिकट देखें, लाइव बस ट्रैक करें, ईमेल/SMS से भेजें या टिकट रद्द करें।',
      'Find Ticket': 'टिकट खोजें',
      'Upcoming Journeys': 'आगामी यात्राएं',
      'Completed Journeys': 'पूर्ण यात्राएं',
      'Cancelled & Refunds': 'रद्द और रिफंड',
      'All Bookings': 'सभी बुकिंग',
      '🎫 E-Ticket & QR': '🎫 ई-टिकट और QR',
      '🧾 Tax Invoice': '🧾 टैक्स इनवॉइस',
      '📍 Live Track': '📍 लाइव ट्रैक',
      '📅 Reschedule': '📅 तारीख बदलें',
      'Cancel / Refund': 'रद्द / रिफंड',
      'Upcoming': 'आगामी',
      'Completed': 'पूर्ण',
      'Cancelled': 'रद्द',
      'Partially Cancelled': 'आंशिक रद्द',
      'Confirmed': 'पुष्ट',
      'Login': 'लॉगिन',
      'Register': 'रजिस्टर',
      'Forgot Password': 'पासवर्ड भूल गए',
      'Login to SwiftBus': 'स्विफ्टबस में लॉगिन करें',
      'Verify & Create Account': 'सत्यापित करें और खाता बनाएं',
      'Reset Password': 'पासवर्ड रीसेट करें',
      'Personal Profile': 'व्यक्तिगत प्रोफ़ाइल',
      'Saved Passengers': 'सहेजे गए यात्री',
      'Saved Routes': 'सहेजे गए मार्ग',
      'My Bus Hire Quotes': 'मेरे बस किराया कोटेशन',
      'Payment & Refund History': 'भुगतान और रिफंड इतिहास',
      'Change Password': 'पासवर्ड बदलें',
      'Logout': 'लॉगआउट',
      'Total Trips': 'कुल यात्राएं',
      'Wallet Cashback': 'वॉलेट कैशबैक',
      'Bus Hire Quotes': 'बस किराया कोटेशन',
      'Save Profile Changes': 'प्रोफ़ाइल बदलाव सहेजें',
      'Save Passenger': 'यात्री सहेजें',
      'Update Password': 'पासवर्ड अपडेट करें',
      'Full Name': 'पूरा नाम',
      'Mobile Number': 'मोबाइल नंबर',
      'Email Address': 'ईमेल पता',
      'Gender': 'लिंग',
      'Date of Birth': 'जन्म तिथि',
      'Male': 'पुरुष',
      'Female': 'महिला',
      'Other': 'अन्य',
      '🎧 24/7 Customer Care': '🎧 24/7 ग्राहक सेवा',
      'Help Center & Customer Support': 'सहायता केंद्र और ग्राहक सहायता',
      'Resolve booking, payment, or cancellation queries, raise a support ticket, or rate your recent bus trip.': 'बुकिंग, भुगतान या रद्दीकरण प्रश्नों को हल करें, सपोर्ट टिकट दर्ज करें या अपनी बस यात्रा को रेट करें।',
      'Raise Support Ticket': 'सपोर्ट टिकट दर्ज करें',
      'Customer Feedback & Reviews': 'ग्राहक प्रतिक्रिया और समीक्षाएं',
      '🎫 Booking Complaints': '🎫 बुकिंग शिकायतें',
      '💳 Payment Complaints': '💳 भुगतान शिकायतें',
      '↩️ Cancellation Queries': '↩️ रद्दीकरण प्रश्न',
      'Report Booking Issue': 'बुकिंग समस्या दर्ज करें',
      'Report Payment Issue': 'भुगतान समस्या दर्ज करें',
      'Ask About Refunds': 'रिफंड के बारे में पूछें',
      'Submit a Support Ticket': 'सपोर्ट टिकट सबमिट करें',
      'My Support Tickets': 'मेरे सपोर्ट टिकट',
      'Submit Support Ticket': 'सपोर्ट टिकट भेजें',
      'Share Journey Feedback & Bus Rating': 'यात्रा अनुभव और बस रेटिंग साझा करें',
      'Submit Review': 'समीक्षा सबमिट करें',
      'Recent Customer Reviews': 'हालिया ग्राहक समीक्षाएं',
      'Send Us a Message': 'हमें संदेश भेजें',
      'Send Message': 'संदेश भेजें',
      'Customer Site ↗': 'ग्राहक वेबसाइट ↗',
      'Admin Logout': 'एडमिन लॉगआउट',
      'Staff Login Required': 'स्टाफ़ लॉगिन आवश्यक',
      'SwiftBus Admin Sign In': 'स्विफ्टबस एडमिन साइन इन',
      'Unlock Admin Console': 'एडमिन कंसोल खोलें',
      'Admin Dashboard': 'एडमिन डैशबोर्ड',
      '📊 Dashboard': '📊 डैशबोर्ड',
      '👥 Users': '👥 उपयोगकर्ता',
      '🏢 Operators': '🏢 ऑपरेटर',
      '🚌 Buses & Primo': '🚌 बसें और प्रीमो',
      '🗺️ Routes': '🗺️ मार्ग',
      '🕒 Schedules': '🕒 समय-सारणी',
      '💺 Seats': '💺 सीटें',
      '🎫 Bookings': '🎫 बुकिंग',
      '🚐 Bus Hire Quotes': '🚐 बस किराया कोटेशन',
      '🎧 Support Tickets': '🎧 सपोर्ट टिकट',
      '💳 Payments & Refunds': '💳 भुगतान और रिफंड',
      '🏷️ Coupons & Offers': '🏷️ कूपन और ऑफ़र',
      '⭐ Reviews': '⭐ समीक्षाएं',
      '📈 Reports': '📈 रिपोर्ट',
      '📰 CMS & Banners': '📰 CMS और बैनर',
      '📜 Activity Log': '📜 गतिविधि लॉग',
      '⚙️ Settings': '⚙️ सेटिंग्स'
    },

    te: {
      'Book Intercity Bus Tickets in Seconds': 'క్షణాల్లో ఇంటర్‌సిటీ బస్సు టికెట్లు బుక్ చేసుకోండి',
      'Compare AC Sleepers, Luxury Volvos, and Express Seaters across verified operators with live GPS tracking, 10-min seat hold, and zero booking hassles.': 'లైవ్ GPS ట్రాకింగ్, 10-నిమిషాల సీట్ హోల్డ్‌తో ధృవీకరించబడిన ఆపరేటర్ల AC స్లీపర్, లగ్జరీ వోల్వో మరియు ఎక్స్‌ప్రెస్ బస్సులను పోల్చండి.',
      '⚡ Primo Coaches • Round-Trip Saver • Instant QR E-Tickets': '⚡ ప్రీమో బస్సులు • రౌండ్-ట్రిప్ సేవర్ • తక్షణ QR ఇ-టికెట్లు',
      'One Way': 'వన్ వే',
      'Round Trip (Save 10%)': 'రౌండ్ ట్రిప్ (10% ఆదా)',
      'Check PNR': 'PNR తనిఖీ',
      'Quick PNR Check (e.g. SB20269104)': 'త్వరిత PNR తనిఖీ (ఉదా. SB20269104)',
      'From': 'ఎక్కడి నుండి',
      'To': 'ఎక్కడికి',
      'Departure city': 'బయలుదేరే నగరం',
      'Destination city': 'గమ్య నగరం',
      'Onward Date': 'వెళ్లే తేదీ',
      'Return Date': 'తిరిగి వచ్చే తేదీ',
      'Return Date (Optional)': 'తిరిగి వచ్చే తేదీ (ఐచ్ఛికం)',
      'Journey Date': 'ప్రయాణ తేదీ',
      'Search Buses': 'బస్సులు వెతకండి',
      'Modify Search': 'శోధన మార్చండి',
      'Recent:': 'ఇటీవలి:',
      'Happy Travelers': 'సంతోషకరమైన ప్రయాణికులు',
      'Verified Operators & Buses': 'ధృవీకరించబడిన ఆపరేటర్లు & బస్సులు',
      'On-Time Primo Arrivals': 'సమయానికి ప్రీమో రాక',
      'Live GPS & Instant Refunds': 'లైవ్ GPS & తక్షణ రీఫండ్',
      'Special Offers & Discounts': 'ప్రత్యేక ఆఫర్లు & తగ్గింపులు',
      'Click any promo code to copy and apply at checkout': 'చెక్అవుట్ వద్ద కాపీ చేసి ఉపయోగించడానికి ఏదైనా ప్రోమో కోడ్‌పై క్లిక్ చేయండి',
      'View All Offers →': 'అన్ని ఆఫర్లు చూడండి →',
      'NEW • SWIFTBUS CHARTER': 'కొత్త • స్విఫ్ట్‌బస్ చార్టర్',
      'Need a Full Bus for Weddings, Tours or Corporate Trips?': 'పెళ్లిళ్లు, టూర్లు లేదా కార్పొరేట్ ప్రయాణాలకు పూర్తి బస్సు కావాలా?',
      'Hire 20-Seater Mini Buses, 32-Seater Executive Coaches, or 45-Seater Luxury Volvos with transparent per-km quotes.': 'పారదర్శక ధరలతో 20-సీటర్ మినీ బస్సు, 32-సీటర్ కోచ్ లేదా 45-సీటర్ లగ్జరీ వోల్వో అద్దెకు తీసుకోండి.',
      'Calculate Hire Quote →': 'అద్దె ధర చూడండి →',
      'Popular Bus Routes': 'ప్రముఖ బస్సు మార్గాలు',
      'Most booked intercity corridors with instant seat selection': 'తక్షణ సీట్ ఎంపికతో ఎక్కువగా బుక్ చేయబడిన మార్గాలు',
      'Explore All Routes': 'అన్ని మార్గాలు చూడండి',
      'Popular Destinations': 'ప్రముఖ గమ్యస్థానాలు',
      'Top travel hubs connected by daily AC sleeper & seater coaches': 'రోజువారీ AC స్లీపర్ & సీటర్ బస్సులతో అనుసంధానించబడిన ప్రధాన నగరాలు',
      'Featured Bus Operators': 'ప్రముఖ బస్సు ఆపరేటర్లు',
      'Trusted fleet partners rated highly by verified travelers': 'ప్రయాణికులచే అత్యుత్తమ రేటింగ్ పొందిన విశ్వసనీయ ఆపరేటర్లు',
      'What Travelers Say': 'ప్రయాణికుల అభిప్రాయాలు',
      'Verified reviews from recent SwiftBus journeys': 'ఇటీవలి స్విఫ్ట్‌బస్ ప్రయాణాల సమీక్షలు',
      'Frequently Asked Questions': 'తరచుగా అడిగే ప్రశ్నలు',
      'Everything you need to know about tickets, round-trips, cancellations & bus hire': 'టికెట్లు, రౌండ్-ట్రిప్, రద్దు & బస్సు అద్దె గురించి పూర్తి వివరాలు',
      'Help Center': 'సహాయ కేంద్రం',
      'Grab Offer →': 'ఆఫర్ పొందండి →',
      'Book Round-Trip →': 'రౌండ్-ట్రిప్ బుక్ చేయండి →',
      'Get Hire Quote →': 'కొటేషన్ పొందండి →',
      'Explore EV Buses →': 'EV బస్సులు చూడండి →',
      'Book Now →': 'ఇప్పుడే బుక్ చేయండి →',
      '✓ Verified': '✓ ధృవీకరించబడింది',
      'Travel Services': 'ప్రయాణ సేవలు',
      'Home': 'హోమ్',
      'Search & Book Buses': 'బస్సులు వెతకండి & బుక్ చేయండి',
      'Bus Hire / Group Charter': 'బస్సు అద్దె / గ్రూప్ చార్టర్',
      'Offers & Promo Codes': 'ఆఫర్లు & ప్రోమో కోడ్‌లు',
      'My Bookings & Live Track': 'నా బుకింగ్స్ & లైవ్ ట్రాక్',
      'Help & Legal': 'సహాయం & నిబంధనలు',
      'Help Center & FAQs': 'సహాయ కేంద్రం & FAQ',
      'Contact Us': 'సంప్రదించండి',
      'Privacy Policy': 'గోప్యతా విధానం',
      'Terms & Conditions': 'నియమాలు & షరతులు',
      'Cancellation & Refund': 'రద్దు & రీఫండ్',
      '24/7 Support & Deal Alerts': '24/7 సహాయం & డీల్ అలర్ట్‌లు',
      'Email or WhatsApp no.': 'ఇమెయిల్ లేదా WhatsApp నంబర్',
      'Subscribe': 'సభ్యత్వం పొందండి',
      'Book intercity AC sleepers, Primo luxury Volvos, Round-Trips, and Group Bus Charters with live GPS tracking and instant QR e-tickets.': 'లైవ్ GPS ట్రాకింగ్ మరియు తక్షణ QR ఇ-టికెట్లతో AC స్లీపర్లు, ప్రీమో వోల్వోలు మరియు గ్రూప్ బస్సులను బుక్ చేయండి.',
      'Filters': 'ఫిల్టర్లు',
      'Clear All': 'అన్నీ క్లియర్ చేయండి',
      'Smart Highlights': 'స్మార్ట్ హైలైట్‌లు',
      '⭐ Primo Top-Rated': '⭐ ప్రీమో టాప్-రేటెడ్',
      '📍 Live GPS Tracking': '📍 లైవ్ GPS ట్రాకింగ్',
      'Bus Type': 'బస్సు రకం',
      'AC Buses': 'AC బస్సులు',
      'Non-AC Buses': 'Non-AC బస్సులు',
      'Seat / Berth Layout': 'సీట్ / బెర్త్ లేఅవుట్',
      'Sleeper': 'స్లీపర్',
      'Seater': 'సీటర్',
      'Departure Time': 'బయలుదేరే సమయం',
      'Arrival Time': 'చేరే సమయం',
      'Morning (06:00 - 12:00)': 'ఉదయం (06:00 - 12:00)',
      'Afternoon (12:00 - 18:00)': 'మధ్యాహ్నం (12:00 - 18:00)',
      'Evening (18:00 - 21:00)': 'సాయంత్రం (18:00 - 21:00)',
      'Night (21:00 - 06:00)': 'రాత్రి (21:00 - 06:00)',
      'Bus Operators': 'బస్సు ఆపరేటర్లు',
      'Boarding Point': 'బోర్డింగ్ పాయింట్',
      'Dropping Point': 'డ్రాపింగ్ పాయింట్',
      'All Boarding Points': 'అన్ని బోర్డింగ్ పాయింట్లు',
      'All Dropping Points': 'అన్ని డ్రాపింగ్ పాయింట్లు',
      '♡ Save Route': '♡ మార్గాన్ని సేవ్ చేయండి',
      '🔔 Price Alert': '🔔 ధర అలర్ట్',
      'Recommended': 'సిఫార్సు చేయబడినవి',
      'Price: Low to High': 'ధర: తక్కువ నుండి ఎక్కువ',
      'Price: High to Low': 'ధర: ఎక్కువ నుండి తక్కువ',
      'Top Rated': 'టాప్ రేటెడ్',
      'Starts from': 'ప్రారంభ ధర',
      'Select Seats': 'సీట్లు ఎంచుకోండి',
      'Hide Seats': 'సీట్లు దాచండి',
      '📷 Bus Photos & Amenities': '📷 బస్సు ఫోటోలు & సౌకర్యాలు',
      '📋 Cancellation Policy': '📋 రద్దు విధానం',
      'Available': 'అందుబాటులో',
      'Booked': 'బుక్ అయింది',
      'Selected': 'ఎంచుకున్నది',
      'Ladies': 'మహిళలు',
      'Gents': 'పురుషులు',
      'Lower Deck': 'లోయర్ డెక్',
      'Upper Deck': 'అప్పర్ డెక్',
      'Boarding & Dropping Points': 'బోర్డింగ్ & డ్రాపింగ్ పాయింట్లు',
      'Select Boarding Point': 'బోర్డింగ్ పాయింట్ ఎంచుకోండి',
      'Select Dropping Point': 'డ్రాపింగ్ పాయింట్ ఎంచుకోండి',
      'Proceed to Passenger Details →': 'ప్రయాణికుల వివరాలకు వెళ్లండి →',
      'Confirm Onward & Pick Return Bus →': 'వెళ్లే బస్సు నిర్ధారించి తిరుగు బస్సు ఎంచుకోండి →',
      'Passenger Details & Checkout': 'ప్రయాణికుల వివరాలు & చెల్లింపు',
      '1. Passenger Details': '1. ప్రయాణికుల వివరాలు',
      '2. Contact, GST & Protection Add-ons': '2. సంప్రదింపు, GST & బీమా యాడ్-ఆన్లు',
      '3. Payment Method': '3. చెల్లింపు విధానం',
      'Apply': 'వర్తించు',
      'Debit / Credit Card': 'డెబిట్ / క్రెడిట్ కార్డ్',
      'Net Banking': 'నెట్ బ్యాంకింగ్',
      'No buses match your selected filters': 'మీ ఫిల్టర్లకు సరిపోయే బస్సులు లేవు',
      '🚐 SwiftBus Charter & Group Travel': '🚐 స్విఫ్ట్‌బస్ చార్టర్ & గ్రూప్ ప్రయాణం',
      'Hire a Bus for Group Trips, Weddings & Corporate Tours': 'గ్రూప్ ట్రిప్పులు, పెళ్లిళ్లు & కార్పొరేట్ టూర్ల కోసం బస్సు అద్దెకు తీసుకోండి',
      'Instant transparent charter calculator with driver allowance, fuel, and verified luxury coaches.': 'డ్రైవర్ అలవెన్స్, ఇంధనం & లగ్జరీ కోచ్‌లతో తక్షణ అద్దె కాలిక్యులేటర్.',
      'Calculate Instant Quote & Request Charter': 'తక్షణ ధర లెక్కించి చార్టర్ అభ్యర్థించండి',
      'Pickup City': 'పికప్ నగరం',
      'Destination City': 'గమ్య నగరం',
      'Trip Start Date': 'ప్రారంభ తేదీ',
      'Trip Days': 'ప్రయాణ రోజులు',
      'Est. Total Km': 'సుమారు మొత్తం కిమీ',
      'Coach / Bus Type': 'కోచ్ / బస్సు రకం',
      'Passengers Count': 'ప్రయాణికుల సంఖ్య',
      'Contact Name': 'సంప్రదింపు పేరు',
      'Phone Number': 'ఫోన్ నంబర్',
      'Trip Purpose': 'ప్రయాణ ఉద్దేశ్యం',
      'Submit Charter Request': 'చార్టర్ అభ్యర్థన పంపండి',
      'Why Charter with SwiftBus?': 'స్విఫ్ట్‌బస్ చార్టర్ ఎందుకు?',
      'Recent Charter Quotes': 'ఇటీవలి చార్టర్ కొటేషన్లు',
      '🎁 Exclusive Bus Deals': '🎁 ప్రత్యేక బస్సు డీల్స్',
      'Offers, Promo Codes & Cashback': 'ఆఫర్లు, ప్రోమో కోడ్‌లు & క్యాష్‌బ్యాక్',
      'Save more on every journey with first-booking codes, festival sales, wallet cashback, and referral rewards.': 'మొదటి బుకింగ్ కోడ్‌లు, పండుగ ఆఫర్లు మరియు వాలెట్ క్యాష్‌బ్యాక్‌తో ప్రతి ప్రయాణంలో ఆదా చేయండి.',
      'All Offers': 'అన్ని ఆఫర్లు',
      'First Booking': 'మొదటి బుకింగ్',
      'Festival Offers': 'పండుగ ఆఫర్లు',
      'Cashback': 'క్యాష్‌బ్యాక్',
      'Referral Discounts': 'రిఫరల్ తగ్గింపులు',
      'Invite Friends, Earn ₹150 Each': 'స్నేహితులను ఆహ్వానించండి, ₹150 పొందండి',
      'Copy Referral': 'రిఫరల్ కాపీ చేయండి',
      'My Bookings & Ticket Management': 'నా బుకింగ్స్ & టికెట్ నిర్వహణ',
      'View QR E-Tickets, track live bus location, send tickets via Email/SMS, or manage cancellations & refunds.': 'QR ఇ-టికెట్లు చూడండి, లైవ్ బస్సు ట్రాక్ చేయండి లేదా టికెట్ రద్దు & రీఫండ్ నిర్వహించండి.',
      'Find Ticket': 'టికెట్ వెతకండి',
      'Upcoming Journeys': 'రాబోయే ప్రయాణాలు',
      'Completed Journeys': 'పూర్తయిన ప్రయాణాలు',
      'Cancelled & Refunds': 'రద్దు & రీఫండ్‌లు',
      'All Bookings': 'అన్ని బుకింగ్స్',
      '🎫 E-Ticket & QR': '🎫 ఇ-టికెట్ & QR',
      '🧾 Tax Invoice': '🧾 ట్యాక్స్ ఇన్‌వాయిస్',
      '📍 Live Track': '📍 లైవ్ ట్రాక్',
      '📅 Reschedule': '📅 తేదీ మార్చండి',
      'Cancel / Refund': 'రద్దు / రీఫండ్',
      'Upcoming': 'రాబోయే',
      'Completed': 'పూర్తయింది',
      'Cancelled': 'రద్దు చేయబడింది',
      'Partially Cancelled': 'పాక్షికంగా రద్దు',
      'Confirmed': 'నిర్ధారించబడింది',
      'Login': 'లాగిన్',
      'Register': 'రిజిస్టర్',
      'Forgot Password': 'పాస్‌వర్డ్ మర్చిపోయారా',
      'Login to SwiftBus': 'స్విఫ్ట్‌బస్‌లో లాగిన్ చేయండి',
      'Verify & Create Account': 'ధృవీకరించి ఖాతా సృష్టించండి',
      'Reset Password': 'పాస్‌వర్డ్ రీసెట్ చేయండి',
      'Personal Profile': 'వ్యక్తిగత ప్రొఫైల్',
      'Saved Passengers': 'సేవ్ చేసిన ప్రయాణికులు',
      'Saved Routes': 'సేవ్ చేసిన మార్గాలు',
      'My Bus Hire Quotes': 'నా బస్సు అద్దె కొటేషన్లు',
      'Payment & Refund History': 'చెల్లింపు & రీఫండ్ చరిత్ర',
      'Change Password': 'పాస్‌వర్డ్ మార్చండి',
      'Logout': 'లాగౌట్',
      'Total Trips': 'మొత్తం ప్రయాణాలు',
      'Wallet Cashback': 'వాలెట్ క్యాష్‌బ్యాక్',
      'Bus Hire Quotes': 'బస్సు అద్దె కొటేషన్లు',
      'Save Profile Changes': 'ప్రొఫైల్ మార్పులు సేవ్ చేయండి',
      'Save Passenger': 'ప్రయాణికుడిని సేవ్ చేయండి',
      'Update Password': 'పాస్‌వర్డ్ అప్‌డేట్ చేయండి',
      'Full Name': 'పూర్తి పేరు',
      'Mobile Number': 'మొబైల్ నంబర్',
      'Email Address': 'ఇమెయిల్ చిరునామా',
      'Gender': 'లింగం',
      'Date of Birth': 'పుట్టిన తేదీ',
      'Male': 'పురుషుడు',
      'Female': 'మహిళ',
      'Other': 'ఇతర',
      '🎧 24/7 Customer Care': '🎧 24/7 కస్టమర్ కేర్',
      'Help Center & Customer Support': 'సహాయ కేంద్రం & కస్టమర్ సపోర్ట్',
      'Resolve booking, payment, or cancellation queries, raise a support ticket, or rate your recent bus trip.': 'బుకింగ్, చెల్లింపు లేదా రద్దు సందేహాలను పరిష్కరించండి లేదా సపోర్ట్ టికెట్ పంపండి.',
      'Raise Support Ticket': 'సపోర్ట్ టికెట్ పంపండి',
      'Customer Feedback & Reviews': 'కస్టమర్ ఫీడ్‌బ్యాక్ & సమీక్షలు',
      '🎫 Booking Complaints': '🎫 బుకింగ్ ఫిర్యాదులు',
      '💳 Payment Complaints': '💳 చెల్లింపు ఫిర్యాదులు',
      '↩️ Cancellation Queries': '↩️ రద్దు సందేహాలు',
      'Report Booking Issue': 'బుకింగ్ సమస్య తెలపండి',
      'Report Payment Issue': 'చెల్లింపు సమస్య తెలపండి',
      'Ask About Refunds': 'రీఫండ్ గురించి అడగండి',
      'Submit a Support Ticket': 'సపోర్ట్ టికెట్ సమర్పించండి',
      'My Support Tickets': 'నా సపోర్ట్ టికెట్లు',
      'Submit Support Ticket': 'సపోర్ట్ టికెట్ పంపండి',
      'Share Journey Feedback & Bus Rating': 'ప్రయాణ అభిప్రాయం & బస్సు రేటింగ్ ఇవ్వండి',
      'Submit Review': 'సమీక్ష పంపండి',
      'Recent Customer Reviews': 'ఇటీవలి కస్టమర్ సమీక్షలు',
      'Send Us a Message': 'మాకు సందేశం పంపండి',
      'Send Message': 'సందేశం పంపండి',
      'Customer Site ↗': 'కస్టమర్ సైట్ ↗',
      'Admin Logout': 'అడ్మిన్ లాగౌట్',
      'Staff Login Required': 'స్టాఫ్ లాగిన్ అవసరం',
      'SwiftBus Admin Sign In': 'స్విఫ్ట్‌బస్ అడ్మిన్ సైన్ ఇన్',
      'Unlock Admin Console': 'అడ్మిన్ కన్సోల్ తెరవండి',
      'Admin Dashboard': 'అడ్మిన్ డ్యాష్‌బోర్డ్',
      '📊 Dashboard': '📊 డ్యాష్‌బోర్డ్',
      '👥 Users': '👥 వినియోగదారులు',
      '🏢 Operators': '🏢 ఆపరేటర్లు',
      '🚌 Buses & Primo': '🚌 బస్సులు & ప్రీమో',
      '🗺️ Routes': '🗺️ మార్గాలు',
      '🕒 Schedules': '🕒 షెడ్యూల్స్',
      '💺 Seats': '💺 సీట్లు',
      '🎫 Bookings': '🎫 బుకింగ్స్',
      '🚐 Bus Hire Quotes': '🚐 బస్సు అద్దె కొటేషన్లు',
      '🎧 Support Tickets': '🎧 సపోర్ట్ టికెట్లు',
      '💳 Payments & Refunds': '💳 చెల్లింపులు & రీఫండ్‌లు',
      '🏷️ Coupons & Offers': '🏷️ కూపన్లు & ఆఫర్లు',
      '⭐ Reviews': '⭐ సమీక్షలు',
      '📈 Reports': '📈 నివేదికలు',
      '📰 CMS & Banners': '📰 CMS & బ్యానర్లు',
      '📜 Activity Log': '📜 కార్యాచరణ లాగ్',
      '⚙️ Settings': '⚙️ సెట్టింగ్స్'
    },

    ta: {
      'Book Intercity Bus Tickets in Seconds': 'நொடிகளில் நகரங்களுக்கு இடையிலான பேருந்து டிக்கெட்டுகளை முன்பதிவு செய்யுங்கள்',
      'Compare AC Sleepers, Luxury Volvos, and Express Seaters across verified operators with live GPS tracking, 10-min seat hold, and zero booking hassles.': 'நேரடி GPS கண்காணிப்பு, 10-நிமிட இருக்கை பிடிப்புடன் அங்கீகரிக்கப்பட்ட AC ஸ்லீப்பர், சொகுசு வால்வோ மற்றும் எக்ஸ்பிரஸ் பேருந்துகளை ஒப்பிடுங்கள்.',
      '⚡ Primo Coaches • Round-Trip Saver • Instant QR E-Tickets': '⚡ பிரீமோ பேருந்துகள் • இருவழி சேமிப்பு • உடனடி QR இ-டிக்கெட்',
      'One Way': 'ஒரு வழி',
      'Round Trip (Save 10%)': 'இரு வழி (10% சேமிப்பு)',
      'Check PNR': 'PNR சரிபார்',
      'Quick PNR Check (e.g. SB20269104)': 'உடனடி PNR சரிபார்ப்பு (எ.கா. SB20269104)',
      'From': 'புறப்படும் இடம்',
      'To': 'சேரும் இடம்',
      'Departure city': 'புறப்படும் நகரம்',
      'Destination city': 'சேரும் நகரம்',
      'Onward Date': 'புறப்படும் தேதி',
      'Return Date': 'திரும்பும் தேதி',
      'Return Date (Optional)': 'திரும்பும் தேதி (விருப்பம்)',
      'Journey Date': 'பயணத் தேதி',
      'Search Buses': 'பேருந்து தேடு',
      'Modify Search': 'தேடலை மாற்று',
      'Recent:': 'சமீபத்திய:',
      'Happy Travelers': 'மகிழ்ச்சியான பயணிகள்',
      'Verified Operators & Buses': 'அங்கீகரிக்கப்பட்ட ஆபரேட்டர்கள் & பேருந்துகள்',
      'On-Time Primo Arrivals': 'நேரத்திற்கு பிரீமோ வருகை',
      'Live GPS & Instant Refunds': 'நேரடி GPS & உடனடி பணம் திரும்பல்',
      'Special Offers & Discounts': 'சிறப்பு சலுகைகள் & தள்ளுபடிகள்',
      'Click any promo code to copy and apply at checkout': 'கட்டணத்தின் போது பயன்படுத்த எந்த விளம்பரக் குறியீட்டையும் கிளிக் செய்யவும்',
      'View All Offers →': 'அனைத்து சலுகைகளும் →',
      'NEW • SWIFTBUS CHARTER': 'புதியது • ஸ்விஃப்ட் பஸ் வாடகை',
      'Need a Full Bus for Weddings, Tours or Corporate Trips?': 'திருமணம், சுற்றுலா அல்லது நிறுவன பயணத்திற்கு முழு பேருந்து தேவையா?',
      'Hire 20-Seater Mini Buses, 32-Seater Executive Coaches, or 45-Seater Luxury Volvos with transparent per-km quotes.': 'வெளிப்படையான கி.மீ கட்டணத்தில் 20-இருக்கை மினி பஸ், 32-இருக்கை கோச் அல்லது 45-இருக்கை வால்வோ வாடகைக்கு பெறுங்கள்.',
      'Calculate Hire Quote →': 'வாடகை மதிப்பீடு பெறு →',
      'Popular Bus Routes': 'பிரபலமான பேருந்து வழித்தடங்கள்',
      'Most booked intercity corridors with instant seat selection': 'உடனடி இருக்கை தேர்வுடன் அதிகம் முன்பதிவு செய்யப்பட்ட வழித்தடங்கள்',
      'Explore All Routes': 'அனைத்து வழித்தடங்கள்',
      'Popular Destinations': 'பிரபலமான இடங்கள்',
      'Top travel hubs connected by daily AC sleeper & seater coaches': 'தினசரி AC ஸ்லீப்பர் & சீட்டர் பேருந்துகளால் இணைக்கப்பட்ட முக்கிய நகரங்கள்',
      'Featured Bus Operators': 'சிறப்பு பேருந்து ஆபரேட்டர்கள்',
      'Trusted fleet partners rated highly by verified travelers': 'பயணிகளால் உயர்ந்த மதிப்பீடு பெற்ற நம்பகமான ஆபரேட்டர்கள்',
      'What Travelers Say': 'பயணிகள் கருத்து',
      'Verified reviews from recent SwiftBus journeys': 'சமீபத்திய ஸ்விஃப்ட் பஸ் பயணங்களின் மதிப்புரைகள்',
      'Frequently Asked Questions': 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      'Everything you need to know about tickets, round-trips, cancellations & bus hire': 'டிக்கெட், இருவழிப் பயணம், ரத்து மற்றும் பேருந்து வாடகை பற்றிய முழு விவரங்கள்',
      'Help Center': 'உதவி மையம்',
      'Grab Offer →': 'சலுகை பெறு →',
      'Book Round-Trip →': 'இருவழி முன்பதிவு →',
      'Get Hire Quote →': 'மதிப்பீடு பெறு →',
      'Explore EV Buses →': 'EV பேருந்துகள் பார் →',
      'Book Now →': 'இப்போது முன்பதிவு செய் →',
      '✓ Verified': '✓ அங்கீகரிக்கப்பட்டது',
      'Travel Services': 'பயண சேவைகள்',
      'Home': 'முகப்பு',
      'Search & Book Buses': 'பேருந்து தேடு & முன்பதிவு',
      'Bus Hire / Group Charter': 'பேருந்து வாடகை / குழு பயணம்',
      'Offers & Promo Codes': 'சலுகைகள் & குறியீடுகள்',
      'My Bookings & Live Track': 'என் முன்பதிவுகள் & நேரடி கண்காணிப்பு',
      'Help & Legal': 'உதவி & விதிகள்',
      'Help Center & FAQs': 'உதவி மையம் & கேள்விகள்',
      'Contact Us': 'தொடர்பு கொள்ள',
      'Privacy Policy': 'தனியுரிமைக் கொள்கை',
      'Terms & Conditions': 'விதிமுறைகள் & நிபந்தனைகள்',
      'Cancellation & Refund': 'ரத்து & பணம் திரும்பல்',
      '24/7 Support & Deal Alerts': '24/7 உதவி & சலுகை அறிவிப்பு',
      'Email or WhatsApp no.': 'மின்னஞ்சல் அல்லது WhatsApp எண்',
      'Subscribe': 'இணைந்திடு',
      'Book intercity AC sleepers, Primo luxury Volvos, Round-Trips, and Group Bus Charters with live GPS tracking and instant QR e-tickets.': 'நேரடி GPS கண்காணிப்பு மற்றும் உடனடி QR இ-டிக்கெட்டுகளுடன் AC ஸ்லீப்பர், பிரீமோ வால்வோ மற்றும் குழு பேருந்துகளை முன்பதிவு செய்யுங்கள்.',
      'Filters': 'வடிகட்டிகள்',
      'Clear All': 'அனைத்தும் நீக்கு',
      'Smart Highlights': 'சிறப்பு அம்சங்கள்',
      '⭐ Primo Top-Rated': '⭐ பிரீமோ சிறந்த மதிப்பீடு',
      '📍 Live GPS Tracking': '📍 நேரடி GPS கண்காணிப்பு',
      'Bus Type': 'பேருந்து வகை',
      'AC Buses': 'AC பேருந்துகள்',
      'Non-AC Buses': 'Non-AC பேருந்துகள்',
      'Seat / Berth Layout': 'இருக்கை / படுக்கை அமைப்பு',
      'Sleeper': 'ஸ்லீப்பர்',
      'Seater': 'சீட்டர்',
      'Departure Time': 'புறப்படும் நேரம்',
      'Arrival Time': 'சேரும் நேரம்',
      'Morning (06:00 - 12:00)': 'காலை (06:00 - 12:00)',
      'Afternoon (12:00 - 18:00)': 'மதியம் (12:00 - 18:00)',
      'Evening (18:00 - 21:00)': 'மாலை (18:00 - 21:00)',
      'Night (21:00 - 06:00)': 'இரவு (21:00 - 06:00)',
      'Bus Operators': 'பேருந்து ஆபரேட்டர்கள்',
      'Boarding Point': 'ஏறும் இடம்',
      'Dropping Point': 'இறங்கும் இடம்',
      'All Boarding Points': 'அனைத்து ஏறும் இடங்கள்',
      'All Dropping Points': 'அனைத்து இறங்கும் இடங்கள்',
      '♡ Save Route': '♡ வழித்தடம் சேமி',
      '🔔 Price Alert': '🔔 விலை எச்சரிக்கை',
      'Recommended': 'பரிந்துரைக்கப்பட்டது',
      'Price: Low to High': 'விலை: குறைவு முதல் அதிகம்',
      'Price: High to Low': 'விலை: அதிகம் முதல் குறைவு',
      'Top Rated': 'சிறந்த மதிப்பீடு',
      'Starts from': 'ஆரம்ப விலை',
      'Select Seats': 'இருக்கை தேர்ந்தெடு',
      'Hide Seats': 'இருக்கை மறை',
      '📷 Bus Photos & Amenities': '📷 பேருந்து படங்கள் & வசதிகள்',
      '📋 Cancellation Policy': '📋 ரத்து கொள்கை',
      'Available': 'கிடைக்கும்',
      'Booked': 'முன்பதிவானது',
      'Selected': 'தேர்ந்தெடுத்தது',
      'Ladies': 'பெண்கள்',
      'Gents': 'ஆண்கள்',
      'Lower Deck': 'கீழ் தளம்',
      'Upper Deck': 'மேல் தளம்',
      'Boarding & Dropping Points': 'ஏறும் & இறங்கும் இடங்கள்',
      'Select Boarding Point': 'ஏறும் இடம் தேர்ந்தெடு',
      'Select Dropping Point': 'இறங்கும் இடம் தேர்ந்தெடு',
      'Proceed to Passenger Details →': 'பயணி விவரங்களுக்கு செல் →',
      'Confirm Onward & Pick Return Bus →': 'புறப்படும் பேருந்து உறுதி செய்து திரும்பும் பேருந்து தேர்ந்தெடு →',
      'Passenger Details & Checkout': 'பயணி விவரம் & கட்டணம்',
      '1. Passenger Details': '1. பயணி விவரங்கள்',
      '2. Contact, GST & Protection Add-ons': '2. தொடர்பு, GST & பாதுகாப்பு',
      '3. Payment Method': '3. கட்டண முறை',
      'Apply': 'பயன்படுத்து',
      'Debit / Credit Card': 'டெபிட் / கிரெடிட் கார்டு',
      'Net Banking': 'நெட் பேங்கிங்',
      'No buses match your selected filters': 'உங்கள் வடிகட்டிகளுக்கு பொருந்தும் பேருந்துகள் இல்லை',
      '🚐 SwiftBus Charter & Group Travel': '🚐 ஸ்விஃப்ட் பஸ் வாடகை & குழு பயணம்',
      'Hire a Bus for Group Trips, Weddings & Corporate Tours': 'குழு பயணம், திருமணம் & நிறுவன சுற்றுலாவுக்கு பேருந்து வாடகை',
      'Instant transparent charter calculator with driver allowance, fuel, and verified luxury coaches.': 'ஓட்டுநர் படி, எரிபொருள் & சொகுசு பேருந்துகளுடன் உடனடி வாடகை கணிப்பான்.',
      'Calculate Instant Quote & Request Charter': 'உடனடி வாடகை மதிப்பீடு & கோரிக்கை',
      'Pickup City': 'புறப்படும் நகரம்',
      'Destination City': 'சேரும் நகரம்',
      'Trip Start Date': 'தொடங்கும் தேதி',
      'Trip Days': 'பயண நாட்கள்',
      'Est. Total Km': 'மதிப்பீட்டு கி.மீ',
      'Coach / Bus Type': 'பேருந்து வகை',
      'Passengers Count': 'பயணிகள் எண்ணிக்கை',
      'Contact Name': 'தொடர்பு பெயர்',
      'Phone Number': 'தொலைபேசி எண்',
      'Trip Purpose': 'பயண நோக்கம்',
      'Submit Charter Request': 'வாடகை கோரிக்கை அனுப்பு',
      'Why Charter with SwiftBus?': 'ஸ்விஃப்ட் பஸ் வாடகை ஏன்?',
      'Recent Charter Quotes': 'சமீபத்திய வாடகை கோரிக்கைகள்',
      '🎁 Exclusive Bus Deals': '🎁 சிறப்பு பேருந்து சலுகைகள்',
      'Offers, Promo Codes & Cashback': 'சலுகைகள், குறியீடுகள் & கேஷ்பேக்',
      'Save more on every journey with first-booking codes, festival sales, wallet cashback, and referral rewards.': 'முதல் முன்பதிவு குறியீடுகள், பண்டிகை தள்ளுபடிகள் & வாலெட் கேஷ்பேக் மூலம் சேமியுங்கள்.',
      'All Offers': 'அனைத்து சலுகைகள்',
      'First Booking': 'முதல் முன்பதிவு',
      'Festival Offers': 'பண்டிகை சலுகைகள்',
      'Cashback': 'கேஷ்பேக்',
      'Referral Discounts': 'பரிந்துரை தள்ளுபடி',
      'Invite Friends, Earn ₹150 Each': 'நண்பர்களை அழையுங்கள், ₹150 பெறுங்கள்',
      'Copy Referral': 'பரிந்துரை நகலெடு',
      'My Bookings & Ticket Management': 'என் முன்பதிவுகள் & டிக்கெட் மேலாண்மை',
      'View QR E-Tickets, track live bus location, send tickets via Email/SMS, or manage cancellations & refunds.': 'QR இ-டிக்கெட்டுகளைப் பார்க்கவும், நேரடி பேருந்து கண்காணிக்கவும் அல்லது ரத்து & பணம் திரும்பல் செய்யவும்.',
      'Find Ticket': 'டிக்கெட் தேடு',
      'Upcoming Journeys': 'வரவிருக்கும் பயணங்கள்',
      'Completed Journeys': 'முடிந்த பயணங்கள்',
      'Cancelled & Refunds': 'ரத்து & பணம் திரும்பல்',
      'All Bookings': 'அனைத்து முன்பதிவுகள்',
      '🎫 E-Ticket & QR': '🎫 இ-டிக்கெட் & QR',
      '🧾 Tax Invoice': '🧾 வரி ரசீது',
      '📍 Live Track': '📍 நேரடி கண்காணிப்பு',
      '📅 Reschedule': '📅 தேதி மாற்று',
      'Cancel / Refund': 'ரத்து / பணம் திரும்பல்',
      'Upcoming': 'வரவிருக்கும்',
      'Completed': 'முடிந்தது',
      'Cancelled': 'ரத்து செய்யப்பட்டது',
      'Partially Cancelled': 'பகுதி ரத்து',
      'Confirmed': 'உறுதியானது',
      'Login': 'உள்நுழை',
      'Register': 'பதிவு செய்',
      'Forgot Password': 'கடவுச்சொல் மறந்ததா',
      'Login to SwiftBus': 'ஸ்விஃப்ட் பஸ்ஸில் உள்நுழையவும்',
      'Verify & Create Account': 'சரிபார்த்து கணக்கு உருவாக்கு',
      'Reset Password': 'கடவுச்சொல் மீட்டமை',
      'Personal Profile': 'தனிப்பட்ட விவரம்',
      'Saved Passengers': 'சேமித்த பயணிகள்',
      'Saved Routes': 'சேமித்த வழித்தடங்கள்',
      'My Bus Hire Quotes': 'என் பேருந்து வாடகை கோரிக்கைகள்',
      'Payment & Refund History': 'கட்டண & பணம் திரும்பல் வரலாறு',
      'Change Password': 'கடவுச்சொல் மாற்று',
      'Logout': 'வெளியேறு',
      'Total Trips': 'மொத்த பயணங்கள்',
      'Wallet Cashback': 'வாலெட் இருப்பு',
      'Bus Hire Quotes': 'வாடகை கோரிக்கைகள்',
      'Save Profile Changes': 'மாற்றங்களை சேமி',
      'Save Passenger': 'பயணியை சேமி',
      'Update Password': 'கடவுச்சொல் புதுப்பி',
      'Full Name': 'முழு பெயர்',
      'Mobile Number': 'மொபைல் எண்',
      'Email Address': 'மின்னஞ்சல் முகவரி',
      'Gender': 'பாலினம்',
      'Date of Birth': 'பிறந்த தேதி',
      'Male': 'ஆண்',
      'Female': 'பெண்',
      'Other': 'மற்றவை',
      '🎧 24/7 Customer Care': '🎧 24/7 வாடிக்கையாளர் சேவை',
      'Help Center & Customer Support': 'உதவி மையம் & வாடிக்கையாளர் ஆதரவு',
      'Resolve booking, payment, or cancellation queries, raise a support ticket, or rate your recent bus trip.': 'முன்பதிவு, கட்டணம் அல்லது ரத்து சந்தேகங்களைத் தீர்க்கவும் அல்லது உதவி டிக்கெட் அனுப்பவும்.',
      'Raise Support Ticket': 'உதவி டிக்கெட் அனுப்பு',
      'Customer Feedback & Reviews': 'பயணி கருத்துகள் & மதிப்புரைகள்',
      '🎫 Booking Complaints': '🎫 முன்பதிவு புகார்கள்',
      '💳 Payment Complaints': '💳 கட்டண புகார்கள்',
      '↩️ Cancellation Queries': '↩️ ரத்து கேள்விகள்',
      'Report Booking Issue': 'முன்பதிவு சிக்கல் புகார்',
      'Report Payment Issue': 'கட்டண சிக்கல் புகார்',
      'Ask About Refunds': 'பணம் திரும்பல் கேள்வி',
      'Submit a Support Ticket': 'உதவி டிக்கெட் சமர்ப்பி',
      'My Support Tickets': 'என் உதவி டிக்கெட்டுகள்',
      'Submit Support Ticket': 'டிக்கெட் அனுப்பு',
      'Share Journey Feedback & Bus Rating': 'பயண கருத்து & மதிப்பீடு பகிர்',
      'Submit Review': 'மதிப்புரை அனுப்பு',
      'Recent Customer Reviews': 'சமீபத்திய பயணிகள் மதிப்புரைகள்',
      'Send Us a Message': 'செய்தி அனுப்பவும்',
      'Send Message': 'செய்தி அனுப்பு',
      'Customer Site ↗': 'வாடிக்கையாளர் தளம் ↗',
      'Admin Logout': 'நிர்வாகி வெளியேறு',
      'Staff Login Required': 'பணியாளர் உள்நுழைவு தேவை',
      'SwiftBus Admin Sign In': 'ஸ்விஃப்ட் பஸ் நிர்வாகி உள்நுழைவு',
      'Unlock Admin Console': 'நிர்வாக பலகத்தைத் திற',
      'Admin Dashboard': 'நிர்வாக டாஷ்போர்டு',
      '📊 Dashboard': '📊 டாஷ்போர்டு',
      '👥 Users': '👥 பயனர்கள்',
      '🏢 Operators': '🏢 ஆபரேட்டர்கள்',
      '🚌 Buses & Primo': '🚌 பேருந்துகள் & பிரீமோ',
      '🗺️ Routes': '🗺️ வழித்தடங்கள்',
      '🕒 Schedules': '🕒 நேர அட்டவணை',
      '💺 Seats': '💺 இருக்கைகள்',
      '🎫 Bookings': '🎫 முன்பதிவுகள்',
      '🚐 Bus Hire Quotes': '🚐 பேருந்து வாடகை',
      '🎧 Support Tickets': '🎧 உதவி டிக்கெட்டுகள்',
      '💳 Payments & Refunds': '💳 கட்டணங்கள்',
      '🏷️ Coupons & Offers': '🏷️ கூப்பன்கள் & சலுகைகள்',
      '⭐ Reviews': '⭐ மதிப்புரைகள்',
      '📈 Reports': '📈 அறிக்கைகள்',
      '📰 CMS & Banners': '📰 CMS & பேனர்கள்',
      '📜 Activity Log': '📜 செயல்பாட்டு பதிவு',
      '⚙️ Settings': '⚙️ அமைப்புகள்'
    },

    kn: {
      'Book Intercity Bus Tickets in Seconds': 'ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಇಂಟರ್‌ಸಿಟಿ ಬಸ್ ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡಿ',
      'Compare AC Sleepers, Luxury Volvos, and Express Seaters across verified operators with live GPS tracking, 10-min seat hold, and zero booking hassles.': 'ಲೈವ್ GPS ಟ್ರ್ಯಾಕಿಂಗ್, 10-ನಿಮಿಷದ ಸೀಟ್ ಹೋಲ್ಡ್‌ನೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿದ ಆಪರೇಟರ್‌ಗಳ AC ಸ್ಲೀಪರ್, ಲಕ್ಸುರಿ ವೋಲ್ವೋ ಮತ್ತು ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಬಸ್‌ಗಳನ್ನು ಹೋಲಿಕೆ ಮಾಡಿ.',
      '⚡ Primo Coaches • Round-Trip Saver • Instant QR E-Tickets': '⚡ ಪ್ರೀಮೋ ಕೋಚ್‌ಗಳು • ರೌಂಡ್-ಟ್ರಿಪ್ ಉಳಿತಾಯ • ತಕ್ಷಣದ QR ಇ-ಟಿಕೆಟ್',
      'One Way': 'ಒನ್ ವೇ',
      'Round Trip (Save 10%)': 'ರೌಂಡ್ ಟ್ರಿಪ್ (10% ಉಳಿತಾಯ)',
      'Check PNR': 'PNR ಪರಿಶೀಲಿಸಿ',
      'Quick PNR Check (e.g. SB20269104)': 'ತ್ವರಿತ PNR ಪರಿಶೀಲನೆ (ಉದಾ. SB20269104)',
      'From': 'ಎಲ್ಲಿಂದ',
      'To': 'ಎಲ್ಲಿಗೆ',
      'Departure city': 'ಹೊರಡುವ ನಗರ',
      'Destination city': 'ತಲುಪುವ ನಗರ',
      'Onward Date': 'ಹೋಗುವ ದಿನಾಂಕ',
      'Return Date': 'ಹಿಂತಿರುಗುವ ದಿನಾಂಕ',
      'Return Date (Optional)': 'ಹಿಂತಿರುಗುವ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)',
      'Journey Date': 'ಪ್ರಯಾಣದ ದಿನಾಂಕ',
      'Search Buses': 'ಬಸ್ ಹುಡುಕಿ',
      'Modify Search': 'ಹುಡುಕಾಟ ಬದಲಿಸಿ',
      'Recent:': 'ಇತ್ತೀಚಿನ:',
      'Happy Travelers': 'ಸಂತೋಷದ ಪ್ರಯಾಣಿಕರು',
      'Verified Operators & Buses': 'ಪರಿಶೀಲಿಸಿದ ಆಪರೇಟರ್‌ಗಳು ಮತ್ತು ಬಸ್‌ಗಳು',
      'On-Time Primo Arrivals': 'ಸಮಯಕ್ಕೆ ಪ್ರೀಮೋ ಆಗಮನ',
      'Live GPS & Instant Refunds': 'ಲೈವ್ GPS ಮತ್ತು ತಕ್ಷಣದ ಮರುಪಾವತಿ',
      'Special Offers & Discounts': 'ವಿಶೇಷ ಆಫರ್‌ಗಳು ಮತ್ತು ರಿಯಾಯಿತಿಗಳು',
      'Click any promo code to copy and apply at checkout': 'ಚೆಕ್‌ಔಟ್‌ನಲ್ಲಿ ನಕಲಿಸಲು ಮತ್ತು ಅನ್ವಯಿಸಲು ಯಾವುದೇ ಪ್ರೋಮೋ ಕೋಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
      'View All Offers →': 'ಎಲ್ಲಾ ಆಫರ್‌ಗಳನ್ನು ನೋಡಿ →',
      'NEW • SWIFTBUS CHARTER': 'ಹೊಸದು • ಸ್ವಿಫ್ಟ್‌ಬಸ್ ಚಾರ್ಟರ್',
      'Need a Full Bus for Weddings, Tours or Corporate Trips?': 'ಮದುವೆ, ಪ್ರವಾಸ ಅಥವಾ ಕಾರ್ಪೊರೇಟ್ ಟ್ರಿಪ್‌ಗೆ ಪೂರ್ಣ ಬಸ್ ಬೇಕೇ?',
      'Hire 20-Seater Mini Buses, 32-Seater Executive Coaches, or 45-Seater Luxury Volvos with transparent per-km quotes.': 'ಪಾರದರ್ಶಕ ದರದಲ್ಲಿ 20-ಸೀಟರ್ ಮಿನಿ ಬಸ್, 32-ಸೀಟರ್ ಕೋಚ್ ಅಥವಾ 45-ಸೀಟರ್ ಲಕ್ಸುರಿ ವೋಲ್ವೋ ಬಾಡಿಗೆಗೆ ಪಡೆಯಿರಿ.',
      'Calculate Hire Quote →': 'ಬಾಡಿಗೆ ದರ ನೋಡಿ →',
      'Popular Bus Routes': 'ಜನಪ್ರಿಯ ಬಸ್ ಮಾರ್ಗಗಳು',
      'Most booked intercity corridors with instant seat selection': 'ತಕ್ಷಣದ ಸೀಟ್ ಆಯ್ಕೆಯೊಂದಿಗೆ ಹೆಚ್ಚು ಬುಕ್ ಆಗುವ ಮಾರ್ಗಗಳು',
      'Explore All Routes': 'ಎಲ್ಲಾ ಮಾರ್ಗಗಳನ್ನು ನೋಡಿ',
      'Popular Destinations': 'ಜನಪ್ರಿಯ ಸ್ಥಳಗಳು',
      'Top travel hubs connected by daily AC sleeper & seater coaches': 'ದೈನಂದಿನ AC ಸ್ಲೀಪರ್ ಮತ್ತು ಸೀಟರ್ ಬಸ್‌ಗಳಿಂದ ಸಂಪರ್ಕಿತ ಪ್ರಮುಖ ನಗರಗಳು',
      'Featured Bus Operators': 'ಪ್ರಮುಖ ಬಸ್ ಆಪರೇಟರ್‌ಗಳು',
      'Trusted fleet partners rated highly by verified travelers': 'ಪ್ರಯಾಣಿಕರಿಂದ ಉತ್ತಮ ರೇಟಿಂಗ್ ಪಡೆದ ವಿಶ್ವಾಸಾರ್ಹ ಆಪರೇಟರ್‌ಗಳು',
      'What Travelers Say': 'ಪ್ರಯಾಣಿಕರ ಅಭಿಪ್ರಾಯ',
      'Verified reviews from recent SwiftBus journeys': 'ಇತ್ತೀಚಿನ ಸ್ವಿಫ್ಟ್‌ಬಸ್ ಪ್ರಯಾಣಗಳ ವಿಮರ್ಶೆಗಳು',
      'Frequently Asked Questions': 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
      'Everything you need to know about tickets, round-trips, cancellations & bus hire': 'ಟಿಕೆಟ್, ರೌಂಡ್-ಟ್ರಿಪ್, ರದ್ದತಿ ಮತ್ತು ಬಸ್ ಬಾಡಿಗೆ ಕುರಿತು ಸಂಪೂರ್ಣ ಮಾಹಿತಿ',
      'Help Center': 'ಸಹಾಯ ಕೇಂದ್ರ',
      'Grab Offer →': 'ಆಫರ್ ಪಡೆಯಿರಿ →',
      'Book Round-Trip →': 'ರೌಂಡ್-ಟ್ರಿಪ್ ಬುಕ್ ಮಾಡಿ →',
      'Get Hire Quote →': 'ದರ ಪಟ್ಟಿ ಪಡೆಯಿರಿ →',
      'Explore EV Buses →': 'EV ಬಸ್‌ಗಳನ್ನು ನೋಡಿ →',
      'Book Now →': 'ಈಗಲೇ ಬುಕ್ ಮಾಡಿ →',
      '✓ Verified': '✓ ಪರಿಶೀಲಿತ',
      'Travel Services': 'ಪ್ರಯಾಣ ಸೇವೆಗಳು',
      'Home': 'ಮುಖಪುಟ',
      'Search & Book Buses': 'ಬಸ್ ಹುಡುಕಿ ಮತ್ತು ಬುಕ್ ಮಾಡಿ',
      'Bus Hire / Group Charter': 'ಬಸ್ ಬಾಡಿಗೆ / ಗುಂಪು ಪ್ರವಾಸ',
      'Offers & Promo Codes': 'ಆಫರ್‌ಗಳು ಮತ್ತು ಕೋಡ್‌ಗಳು',
      'My Bookings & Live Track': 'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು ಮತ್ತು ಲೈವ್ ಟ್ರ್ಯಾಕ್',
      'Help & Legal': 'ಸಹಾಯ ಮತ್ತು ನಿಯಮಗಳು',
      'Help Center & FAQs': 'ಸಹಾಯ ಕೇಂದ್ರ ಮತ್ತು FAQ',
      'Contact Us': 'ಸಂಪರ್ಕಿಸಿ',
      'Privacy Policy': 'ಗೌಪ್ಯತಾ ನೀತಿ',
      'Terms & Conditions': 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
      'Cancellation & Refund': 'ರದ್ದತಿ ಮತ್ತು ಮರುಪಾವತಿ',
      '24/7 Support & Deal Alerts': '24/7 ಸಹಾಯ ಮತ್ತು ಆಫರ್ ಅಲರ್ಟ್',
      'Email or WhatsApp no.': 'ಇಮೇಲ್ ಅಥವಾ WhatsApp ಸಂಖ್ಯೆ',
      'Subscribe': 'ಚಂದಾದಾರರಾಗಿ',
      'Book intercity AC sleepers, Primo luxury Volvos, Round-Trips, and Group Bus Charters with live GPS tracking and instant QR e-tickets.': 'ಲೈವ್ GPS ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ತಕ್ಷಣದ QR ಇ-ಟಿಕೆಟ್‌ಗಳೊಂದಿಗೆ AC ಸ್ಲೀಪರ್, ಪ್ರೀಮೋ ವೋಲ್ವೋ ಮತ್ತು ಗುಂಪು ಬಸ್‌ಗಳನ್ನು ಬುಕ್ ಮಾಡಿ.',
      'Filters': 'ಫಿಲ್ಟರ್‌ಗಳು',
      'Clear All': 'ಎಲ್ಲಾ ತೆರವುಗೊಳಿಸಿ',
      'Smart Highlights': 'ಸ್ಮಾರ್ಟ್ ಹೈಲೈಟ್‌ಗಳು',
      '⭐ Primo Top-Rated': '⭐ ಪ್ರೀಮೋ ಟಾಪ್-ರೇಟೆಡ್',
      '📍 Live GPS Tracking': '📍 ಲೈವ್ GPS ಟ್ರ್ಯಾಕಿಂಗ್',
      'Bus Type': 'ಬಸ್ ಪ್ರಕಾರ',
      'AC Buses': 'AC ಬಸ್‌ಗಳು',
      'Non-AC Buses': 'Non-AC ಬಸ್‌ಗಳು',
      'Seat / Berth Layout': 'ಸೀಟ್ / ಬರ್ತ್ ವಿನ್ಯಾಸ',
      'Sleeper': 'ಸ್ಲೀಪರ್',
      'Seater': 'ಸೀಟರ್',
      'Departure Time': 'ಹೊರಡುವ ಸಮಯ',
      'Arrival Time': 'ತಲುಪುವ ಸಮಯ',
      'Morning (06:00 - 12:00)': 'ಬೆಳಿಗ್ಗೆ (06:00 - 12:00)',
      'Afternoon (12:00 - 18:00)': 'ಮಧ್ಯಾಹ್ನ (12:00 - 18:00)',
      'Evening (18:00 - 21:00)': 'ಸಂಜೆ (18:00 - 21:00)',
      'Night (21:00 - 06:00)': 'ರಾತ್ರಿ (21:00 - 06:00)',
      'Bus Operators': 'ಬಸ್ ಆಪರೇಟರ್‌ಗಳು',
      'Boarding Point': 'ಹತ್ತುವ ಸ್ಥಳ',
      'Dropping Point': 'ಇಳಿಯುವ ಸ್ಥಳ',
      'All Boarding Points': 'ಎಲ್ಲಾ ಹತ್ತುವ ಸ್ಥಳಗಳು',
      'All Dropping Points': 'ಎಲ್ಲಾ ಇಳಿಯುವ ಸ್ಥಳಗಳು',
      '♡ Save Route': '♡ ಮಾರ್ಗ ಉಳಿಸಿ',
      '🔔 Price Alert': '🔔 ಬೆಲೆ ಎಚ್ಚರಿಕೆ',
      'Recommended': 'ಶಿಫಾರಸು ಮಾಡಿದ',
      'Price: Low to High': 'ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು',
      'Price: High to Low': 'ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ',
      'Top Rated': 'ಟಾಪ್ ರೇಟೆಡ್',
      'Starts from': 'ಆರಂಭಿಕ ಬೆಲೆ',
      'Select Seats': 'ಸೀಟ್ ಆಯ್ಕೆಮಾಡಿ',
      'Hide Seats': 'ಸೀಟ್ ಮರೆಮಾಡಿ',
      '📷 Bus Photos & Amenities': '📷 ಬಸ್ ಫೋಟೋಗಳು ಮತ್ತು ಸೌಲಭ್ಯಗಳು',
      '📋 Cancellation Policy': '📋 ರದ್ದತಿ ನೀತಿ',
      'Available': 'ಲಭ್ಯವಿದೆ',
      'Booked': 'ಬುಕ್ ಆಗಿದೆ',
      'Selected': 'ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ',
      'Ladies': 'ಮಹಿಳೆಯರು',
      'Gents': 'ಪುರುಷರು',
      'Lower Deck': 'ಕೆಳಗಿನ ಡೆಕ್',
      'Upper Deck': 'ಮೇಲಿನ ಡೆಕ್',
      'Boarding & Dropping Points': 'ಹತ್ತುವ ಮತ್ತು ಇಳಿಯುವ ಸ್ಥಳಗಳು',
      'Select Boarding Point': 'ಹತ್ತುವ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
      'Select Dropping Point': 'ಇಳಿಯುವ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
      'Proceed to Passenger Details →': 'ಪ್ರಯಾಣಿಕರ ವಿವರಗಳಿಗೆ ಮುಂದುವರಿಯಿರಿ →',
      'Confirm Onward & Pick Return Bus →': 'ಹೋಗುವ ಬಸ್ ದೃಢೀಕರಿಸಿ ಮತ್ತು ಹಿಂತಿರುಗುವ ಬಸ್ ಆಯ್ಕೆಮಾಡಿ →',
      'Passenger Details & Checkout': 'ಪ್ರಯಾಣಿಕರ ವಿವರಗಳು ಮತ್ತು ಪಾವತಿ',
      '1. Passenger Details': '1. ಪ್ರಯಾಣಿಕರ ವಿವರಗಳು',
      '2. Contact, GST & Protection Add-ons': '2. ಸಂಪರ್ಕ, GST ಮತ್ತು ವಿಮೆ',
      '3. Payment Method': '3. ಪಾವತಿ ವಿಧಾನ',
      'Apply': 'ಅನ್ವಯಿಸಿ',
      'Debit / Credit Card': 'ಡೆಬಿಟ್ / ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
      'Net Banking': 'ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್',
      'No buses match your selected filters': 'ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಹೊಂದುವ ಬಸ್‌ಗಳಿಲ್ಲ',
      '🚐 SwiftBus Charter & Group Travel': '🚐 ಸ್ವಿಫ್ಟ್‌ಬಸ್ ಚಾರ್ಟರ್ ಮತ್ತು ಗುಂಪು ಪ್ರಯಾಣ',
      'Hire a Bus for Group Trips, Weddings & Corporate Tours': 'ಗುಂಪು ಪ್ರವಾಸ, ಮದುವೆ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಟ್ರಿಪ್‌ಗಾಗಿ ಬಸ್ ಬಾಡಿಗೆ',
      'Instant transparent charter calculator with driver allowance, fuel, and verified luxury coaches.': 'ಚಾಲಕ ಭತ್ಯೆ, ಇಂಧನ ಮತ್ತು ಲಕ್ಸುರಿ ಬಸ್‌ಗಳೊಂದಿಗೆ ತಕ್ಷಣದ ದರ ಕ್ಯಾಲ್ಕುಲೇಟರ್.',
      'Calculate Instant Quote & Request Charter': 'ತಕ್ಷಣ ದರ ಲೆಕ್ಕಹಾಕಿ ಮತ್ತು ಚಾರ್ಟರ್ ವಿನಂತಿಸಿ',
      'Pickup City': 'ಪಿಕಪ್ ನಗರ',
      'Destination City': 'ತಲುಪುವ ನಗರ',
      'Trip Start Date': 'ಪ್ರಾರಂಭದ ದಿನಾಂಕ',
      'Trip Days': 'ಪ್ರಯಾಣದ ದಿನಗಳು',
      'Est. Total Km': 'ಅಂದಾಜು ಒಟ್ಟು ಕಿಮೀ',
      'Coach / Bus Type': 'ಬಸ್ ಪ್ರಕಾರ',
      'Passengers Count': 'ಪ್ರಯಾಣಿಕರ ಸಂಖ್ಯೆ',
      'Contact Name': 'ಸಂಪರ್ಕ ಹೆಸರು',
      'Phone Number': 'ಫೋನ್ ಸಂಖ್ಯೆ',
      'Trip Purpose': 'ಪ್ರಯಾಣದ ಉದ್ದೇಶ',
      'Submit Charter Request': 'ಚಾರ್ಟರ್ ವಿನಂತಿ ಸಲ್ಲಿಸಿ',
      'Why Charter with SwiftBus?': 'ಸ್ವಿಫ್ಟ್‌ಬಸ್ ಚಾರ್ಟರ್ ಏಕೆ?',
      'Recent Charter Quotes': 'ಇತ್ತೀಚಿನ ಚಾರ್ಟರ್ ದರಪಟ್ಟಿಗಳು',
      '🎁 Exclusive Bus Deals': '🎁 ವಿಶೇಷ ಬಸ್ ಡೀಲ್‌ಗಳು',
      'Offers, Promo Codes & Cashback': 'ಆಫರ್‌ಗಳು, ಪ್ರೋಮೋ ಕೋಡ್‌ಗಳು ಮತ್ತು ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್',
      'Save more on every journey with first-booking codes, festival sales, wallet cashback, and referral rewards.': 'ಮೊದಲ ಬುಕಿಂಗ್ ಕೋಡ್‌ಗಳು, ಹಬ್ಬದ ರಿಯಾಯಿತಿ ಮತ್ತು ವಾಲೆಟ್ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್‌ನೊಂದಿಗೆ ಉಳಿತಾಯ ಮಾಡಿ.',
      'All Offers': 'ಎಲ್ಲಾ ಆಫರ್‌ಗಳು',
      'First Booking': 'ಮೊದಲ ಬುಕಿಂಗ್',
      'Festival Offers': 'ಹಬ್ಬದ ಆಫರ್‌ಗಳು',
      'Cashback': 'ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್',
      'Referral Discounts': 'ರೆಫರಲ್ ರಿಯಾಯಿತಿ',
      'Invite Friends, Earn ₹150 Each': 'ಸ್ನೇಹಿತರನ್ನು ಆಹ್ವಾನಿಸಿ, ₹150 ಗಳಿಸಿ',
      'Copy Referral': 'ರೆಫರಲ್ ನಕಲಿಸಿ',
      'My Bookings & Ticket Management': 'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು ಮತ್ತು ಟಿಕೆಟ್ ನಿರ್ವಹಣೆ',
      'View QR E-Tickets, track live bus location, send tickets via Email/SMS, or manage cancellations & refunds.': 'QR ಇ-ಟಿಕೆಟ್ ನೋಡಿ, ಲೈವ್ ಬಸ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಅಥವಾ ರದ್ದತಿ ಮತ್ತು ಮರುಪಾವತಿ ನಿರ್ವಹಿಸಿ.',
      'Find Ticket': 'ಟಿಕೆಟ್ ಹುಡುಕಿ',
      'Upcoming Journeys': 'ಮುಂಬರುವ ಪ್ರಯಾಣಗಳು',
      'Completed Journeys': 'ಪೂರ್ಣಗೊಂಡ ಪ್ರಯಾಣಗಳು',
      'Cancelled & Refunds': 'ರದ್ದು ಮತ್ತು ಮರುಪಾವತಿ',
      'All Bookings': 'ಎಲ್ಲಾ ಬುಕಿಂಗ್‌ಗಳು',
      '🎫 E-Ticket & QR': '🎫 ಇ-ಟಿಕೆಟ್ ಮತ್ತು QR',
      '🧾 Tax Invoice': '🧾 ತೆರಿಗೆ ರಶೀದಿ',
      '📍 Live Track': '📍 ಲೈವ್ ಟ್ರ್ಯಾಕ್',
      '📅 Reschedule': '📅 ದಿನಾಂಕ ಬದಲಿಸಿ',
      'Cancel / Refund': 'ರದ್ದು / ಮರುಪಾವತಿ',
      'Upcoming': 'ಮುಂಬರುವ',
      'Completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      'Cancelled': 'ರದ್ದಾಗಿದೆ',
      'Partially Cancelled': 'ಭಾಗಶಃ ರದ್ದು',
      'Confirmed': 'ದೃಢಪಟ್ಟಿದೆ',
      'Login': 'ಲಾಗಿನ್',
      'Register': 'ನೋಂದಣಿ',
      'Forgot Password': 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ',
      'Login to SwiftBus': 'ಸ್ವಿಫ್ಟ್‌ಬಸ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ',
      'Verify & Create Account': 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಖಾತೆ ರಚಿಸಿ',
      'Reset Password': 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ',
      'Personal Profile': 'ವೈಯಕ್ತಿಕ ಪ್ರೊಫೈಲ್',
      'Saved Passengers': 'ಉಳಿಸಿದ ಪ್ರಯಾಣಿಕರು',
      'Saved Routes': 'ಉಳಿಸಿದ ಮಾರ್ಗಗಳು',
      'My Bus Hire Quotes': 'ನನ್ನ ಬಸ್ ಬಾಡಿಗೆ ವಿನಂತಿಗಳು',
      'Payment & Refund History': 'ಪಾವತಿ ಮತ್ತು ಮರುಪಾವತಿ ಇತಿಹಾಸ',
      'Change Password': 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ',
      'Logout': 'ಲಾಗೌಟ್',
      'Total Trips': 'ಒಟ್ಟು ಪ್ರಯಾಣಗಳು',
      'Wallet Cashback': 'ವಾಲೆಟ್ ಬ್ಯಾಲೆನ್ಸ್',
      'Bus Hire Quotes': 'ಬಸ್ ಬಾಡಿಗೆ ವಿನಂತಿಗಳು',
      'Save Profile Changes': 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
      'Save Passenger': 'ಪ್ರಯಾಣಿಕರನ್ನು ಉಳಿಸಿ',
      'Update Password': 'ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಿ',
      'Full Name': 'ಪೂರ್ಣ ಹೆಸರು',
      'Mobile Number': 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      'Email Address': 'ಇಮೇಲ್ ವಿಳಾಸ',
      'Gender': 'ಲಿಂಗ',
      'Date of Birth': 'ಜನ್ಮ ದಿನಾಂಕ',
      'Male': 'ಪುರುಷ',
      'Female': 'ಮಹಿಳೆ',
      'Other': 'ಇತರೆ',
      '🎧 24/7 Customer Care': '🎧 24/7 ಗ್ರಾಹಕ ಸೇವೆ',
      'Help Center & Customer Support': 'ಸಹಾಯ ಕೇಂದ್ರ ಮತ್ತು ಗ್ರಾಹಕ ಬೆಂಬಲ',
      'Resolve booking, payment, or cancellation queries, raise a support ticket, or rate your recent bus trip.': 'ಬುಕಿಂಗ್, ಪಾವತಿ ಅಥವಾ ರದ್ದತಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಪರಿಹರಿಸಿ ಅಥವಾ ಸಪೋರ್ಟ್ ಟಿಕೆಟ್ ಸಲ್ಲಿಸಿ.',
      'Raise Support Ticket': 'ಸಪೋರ್ಟ್ ಟಿಕೆಟ್ ಸಲ್ಲಿಸಿ',
      'Customer Feedback & Reviews': 'ಗ್ರಾಹಕರ ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ವಿಮರ್ಶೆಗಳು',
      '🎫 Booking Complaints': '🎫 ಬುಕಿಂಗ್ ದೂರುಗಳು',
      '💳 Payment Complaints': '💳 ಪಾವತಿ ದೂರುಗಳು',
      '↩️ Cancellation Queries': '↩️ ರದ್ದತಿ ಪ್ರಶ್ನೆಗಳು',
      'Report Booking Issue': 'ಬುಕಿಂಗ್ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
      'Report Payment Issue': 'ಪಾವತಿ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
      'Ask About Refunds': 'ಮರುಪಾವತಿ ಕುರಿತು ಕೇಳಿ',
      'Submit a Support Ticket': 'ಸಪೋರ್ಟ್ ಟಿಕೆಟ್ ಸಲ್ಲಿಸಿ',
      'My Support Tickets': 'ನನ್ನ ಸಪೋರ್ಟ್ ಟಿಕೆಟ್‌ಗಳು',
      'Submit Support Ticket': 'ಟಿಕೆಟ್ ಕಳುಹಿಸಿ',
      'Share Journey Feedback & Bus Rating': 'ಪ್ರಯಾಣದ ಅನುಭವ ಮತ್ತು ರೇಟಿಂಗ್ ಹಂಚಿಕೊಳ್ಳಿ',
      'Submit Review': 'ವಿಮರ್ಶೆ ಸಲ್ಲಿಸಿ',
      'Recent Customer Reviews': 'ಇತ್ತೀಚಿನ ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳು',
      'Send Us a Message': 'ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      'Send Message': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
      'Customer Site ↗': 'ಗ್ರಾಹಕ ತಾಣ ↗',
      'Admin Logout': 'ಅಡ್ಮಿನ್ ಲಾಗೌಟ್',
      'Staff Login Required': 'ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್ ಅಗತ್ಯವಿದೆ',
      'SwiftBus Admin Sign In': 'ಸ್ವಿಫ್ಟ್‌ಬಸ್ ಅಡ್ಮಿನ್ ಸೈನ್ ಇನ್',
      'Unlock Admin Console': 'ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ',
      'Admin Dashboard': 'ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      '📊 Dashboard': '📊 ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      '👥 Users': '👥 ಬಳಕೆದಾರರು',
      '🏢 Operators': '🏢 ಆಪರೇಟರ್‌ಗಳು',
      '🚌 Buses & Primo': '🚌 ಬಸ್‌ಗಳು ಮತ್ತು ಪ್ರೀಮೋ',
      '🗺️ Routes': '🗺️ ಮಾರ್ಗಗಳು',
      '🕒 Schedules': '🕒 ವೇಳಾಪಟ್ಟಿ',
      '💺 Seats': '💺 ಸೀಟುಗಳು',
      '🎫 Bookings': '🎫 ಬುಕಿಂಗ್‌ಗಳು',
      '🚐 Bus Hire Quotes': '🚐 ಬಸ್ ಬಾಡಿಗೆ',
      '🎧 Support Tickets': '🎧 ಸಪೋರ್ಟ್ ಟಿಕೆಟ್‌ಗಳು',
      '💳 Payments & Refunds': '💳 ಪಾವತಿ ಮತ್ತು ಮರುಪಾವತಿ',
      '🏷️ Coupons & Offers': '🏷️ ಕೂಪನ್‌ಗಳು ಮತ್ತು ಆಫರ್‌ಗಳು',
      '⭐ Reviews': '⭐ ವಿಮರ್ಶೆಗಳು',
      '📈 Reports': '📈 ವರದಿಗಳು',
      '📰 CMS & Banners': '📰 CMS ಮತ್ತು ಬ್ಯಾನರ್‌ಗಳು',
      '📜 Activity Log': '📜 ಚಟುವಟಿಕೆ ಲಾಗ್',
      '⚙️ Settings': '⚙️ ಸೆಟ್ಟಿಂಗ್‌ಗಳು'
    },

    ml: {
      'Book Intercity Bus Tickets in Seconds': 'സെക്കൻഡുകൾക്കുള്ളിൽ ഇന്റർസിറ്റി ബസ് ടിക്കറ്റുകൾ ബുക്ക് ചെയ്യൂ',
      'Compare AC Sleepers, Luxury Volvos, and Express Seaters across verified operators with live GPS tracking, 10-min seat hold, and zero booking hassles.': 'തത്സമയ GPS ട്രാക്കിംഗും 10-മിനിറ്റ് സീറ്റ് ഹോൾഡും ഉപയോഗിച്ച് അംഗീകൃത ഓപ്പറേറ്റർമാരുടെ AC സ്ലീപ്പർ, ലക്ഷ്വറി വോൾവോ, എക്സ്പ്രസ് ബസുകൾ താരതമ്യം ചെയ്യുക.',
      '⚡ Primo Coaches • Round-Trip Saver • Instant QR E-Tickets': '⚡ പ്രീമോ കോച്ചുകൾ • റൗണ്ട്-ട്രിപ്പ് ലാഭം • തൽക്ഷണ QR ഇ-ടിക്കറ്റുകൾ',
      'One Way': 'വൺ വേ',
      'Round Trip (Save 10%)': 'റൗണ്ട് ട്രിപ്പ് (10% ലാഭം)',
      'Check PNR': 'PNR പരിശോധിക്കുക',
      'Quick PNR Check (e.g. SB20269104)': 'വേഗത്തിൽ PNR പരിശോധിക്കുക (ഉദാ. SB20269104)',
      'From': 'എവിടെ നിന്ന്',
      'To': 'എവിടേക്ക്',
      'Departure city': 'പുറപ്പെടുന്ന നഗരം',
      'Destination city': 'ലക്ഷ്യ നഗരം',
      'Onward Date': 'പോകുന്ന തീയതി',
      'Return Date': 'മടക്ക തീയതി',
      'Return Date (Optional)': 'മടക്ക തീയതി (ഐച്ഛികം)',
      'Journey Date': 'യാത്രാ തീയതി',
      'Search Buses': 'ബസുകൾ തിരയുക',
      'Modify Search': 'തിരയൽ മാറ്റുക',
      'Recent:': 'സമീപകാലം:',
      'Happy Travelers': 'സന്തുഷ്ടരായ യാത്രക്കാർ',
      'Verified Operators & Buses': 'അംഗീകൃത ഓപ്പറേറ്റർമാരും ബസുകളും',
      'On-Time Primo Arrivals': 'കൃത്യസമയത്തുള്ള പ്രീമോ യാത്രകൾ',
      'Live GPS & Instant Refunds': 'തത്സമയ GPS & വേഗത്തിലുള്ള റീഫണ്ട്',
      'Special Offers & Discounts': 'പ്രത്യേക ഓഫറുകളും കിഴിവുകളും',
      'Click any promo code to copy and apply at checkout': 'ചെക്ക്ഔട്ടിൽ പകർത്തി ഉപയോഗിക്കാൻ ഏതെങ്കിലും പ്രൊമോ കോഡിൽ ക്ലിക്ക് ചെയ്യുക',
      'View All Offers →': 'എല്ലാ ഓഫറുകളും കാണുക →',
      'NEW • SWIFTBUS CHARTER': 'പുതിയത് • സ്വിഫ്റ്റ്ബസ് ചാർട്ടർ',
      'Need a Full Bus for Weddings, Tours or Corporate Trips?': 'വിവാഹങ്ങൾ, ടൂറുകൾ അല്ലെങ്കിൽ കോർപ്പറേറ്റ് യാത്രകൾക്കായി ഒരു മുഴുവൻ ബസ് ആവശ്യമുണ്ടോ?',
      'Hire 20-Seater Mini Buses, 32-Seater Executive Coaches, or 45-Seater Luxury Volvos with transparent per-km quotes.': 'സുതാര്യമായ നിരക്കുകളിൽ 20-സീറ്റർ മിനി ബസ്, 32-സീറ്റർ കോച്ച്, അല്ലെങ്കിൽ 45-സീറ്റർ ലക്ഷ്വറി വോൾവോ വാടകയ്ക്ക് എടുക്കൂ.',
      'Calculate Hire Quote →': 'വാടക നിരക്ക് കാണുക →',
      'Popular Bus Routes': 'ജനപ്രിയ ബസ് റൂട്ടുകൾ',
      'Most booked intercity corridors with instant seat selection': 'തൽക്ഷണ സീറ്റ് തിരഞ്ഞെടുക്കലോടെ ഏറ്റവും കൂടുതൽ ബുക്ക് ചെയ്യപ്പെടുന്ന റൂട്ടുകൾ',
      'Explore All Routes': 'എല്ലാ റൂട്ടുകളും കാണുക',
      'Popular Destinations': 'ജനപ്രിയ സ്ഥലങ്ങൾ',
      'Top travel hubs connected by daily AC sleeper & seater coaches': 'ദിവസേനയുള്ള AC സ്ലീപ്പർ & സീറ്റർ ബസുകളാൽ ബന്ധിപ്പിച്ച പ്രധാന നഗരങ്ങൾ',
      'Featured Bus Operators': 'പ്രമുഖ ബസ് ഓപ്പറേറ്റർമാർ',
      'Trusted fleet partners rated highly by verified travelers': 'യാത്രക്കാർ മികച്ച റേറ്റിംഗ് നൽകിയ വിശ്വസ്ത ഓപ്പറേറ്റർമാർ',
      'What Travelers Say': 'യാത്രക്കാരുടെ അഭിപ്രായങ്ങൾ',
      'Verified reviews from recent SwiftBus journeys': 'സമീപകാല സ്വിഫ്റ്റ്ബസ് യാത്രകളിലെ അവലോകനങ്ങൾ',
      'Frequently Asked Questions': 'പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ',
      'Everything you need to know about tickets, round-trips, cancellations & bus hire': 'ടിക്കറ്റുകൾ, റൗണ്ട്-ട്രിപ്പ്, റദ്ദാക്കൽ, ബസ് വാടക എന്നിവയെക്കുറിച്ചുള്ള പൂർണ്ണ വിവരങ്ങൾ',
      'Help Center': 'സഹായ കേന്ദ്രം',
      'Grab Offer →': 'ഓഫർ നേടുക →',
      'Book Round-Trip →': 'റൗണ്ട്-ട്രിപ്പ് ബുക്ക് ചെയ്യുക →',
      'Get Hire Quote →': 'ക്വോട്ട് നേടുക →',
      'Explore EV Buses →': 'EV ബസുകൾ കാണുക →',
      'Book Now →': 'ഇപ്പോൾ ബുക്ക് ചെയ്യുക →',
      '✓ Verified': '✓ അംഗീകരിച്ചത്',
      'Travel Services': 'യാത്രാ സേവനങ്ങൾ',
      'Home': 'ഹോം',
      'Search & Book Buses': 'ബസ് തിരയുക & ബുക്ക് ചെയ്യുക',
      'Bus Hire / Group Charter': 'ബസ് വാടക / ഗ്രൂപ്പ് ചാർട്ടർ',
      'Offers & Promo Codes': 'ഓഫറുകളും പ്രൊമോ കോഡുകളും',
      'My Bookings & Live Track': 'എന്റെ ബുക്കിംഗുകളും തത്സമയ ട്രാക്കും',
      'Help & Legal': 'സഹായവും നിയമങ്ങളും',
      'Help Center & FAQs': 'സഹായ കേന്ദ്രവും ചോദ്യങ്ങളും',
      'Contact Us': 'ബന്ധപ്പെടുക',
      'Privacy Policy': 'സ്വകാര്യതാ നയം',
      'Terms & Conditions': 'നിബന്ധനകളും വ്യവസ്ഥകളും',
      'Cancellation & Refund': 'റദ്ദാക്കലും റീഫണ്ടും',
      '24/7 Support & Deal Alerts': '24/7 സഹായവും ഓഫർ അലർട്ടുകളും',
      'Email or WhatsApp no.': 'ഇമെയിൽ അല്ലെങ്കിൽ WhatsApp നമ്പർ',
      'Subscribe': 'സബ്സ്ക്രൈബ്',
      'Book intercity AC sleepers, Primo luxury Volvos, Round-Trips, and Group Bus Charters with live GPS tracking and instant QR e-tickets.': 'തത്സമയ GPS ട്രാക്കിംഗും തൽക്ഷണ QR ഇ-ടിക്കറ്റുകളുമായി AC സ്ലീപ്പർ, പ്രീമോ വോൾവോ, ഗ്രൂപ്പ് ബസുകൾ ബുക്ക് ചെയ്യുക.',
      'Filters': 'ഫിൽട്ടറുകൾ',
      'Clear All': 'എല്ലാം മായ്ക്കുക',
      'Smart Highlights': 'പ്രത്യേകതകൾ',
      '⭐ Primo Top-Rated': '⭐ പ്രീമോ ടോപ്പ്-റേറ്റഡ്',
      '📍 Live GPS Tracking': '📍 തത്സമയ GPS ട്രാക്കിംഗ്',
      'Bus Type': 'ബസ് തരം',
      'AC Buses': 'AC ബസുകൾ',
      'Non-AC Buses': 'Non-AC ബസുകൾ',
      'Seat / Berth Layout': 'സീറ്റ് / ബെർത്ത് ലേഔട്ട്',
      'Sleeper': 'സ്ലീപ്പർ',
      'Seater': 'സീറ്റർ',
      'Departure Time': 'പുറപ്പെടുന്ന സമയം',
      'Arrival Time': 'എത്തുന്ന സമയം',
      'Morning (06:00 - 12:00)': 'രാവിലെ (06:00 - 12:00)',
      'Afternoon (12:00 - 18:00)': 'ഉച്ചയ്ക്ക് (12:00 - 18:00)',
      'Evening (18:00 - 21:00)': 'വൈകുന്നേരം (18:00 - 21:00)',
      'Night (21:00 - 06:00)': 'രാത്രി (21:00 - 06:00)',
      'Bus Operators': 'ബസ് ഓപ്പറേറ്റർമാർ',
      'Boarding Point': 'ബോർഡിംഗ് പോയിന്റ്',
      'Dropping Point': 'ഡ്രോപ്പിംഗ് പോയിന്റ്',
      'All Boarding Points': 'എല്ലാ ബോർഡിംഗ് പോയിന്റുകളും',
      'All Dropping Points': 'എല്ലാ ഡ്രോപ്പിംഗ് പോയിന്റുകളും',
      '♡ Save Route': '♡ റൂട്ട് സേവ് ചെയ്യുക',
      '🔔 Price Alert': '🔔 വില അലർട്ട്',
      'Recommended': 'ശുപാർശ ചെയ്തവ',
      'Price: Low to High': 'വില: കുറഞ്ഞതിൽ നിന്ന് കൂടുതൽ',
      'Price: High to Low': 'വില: കൂടിയതിൽ നിന്ന് കുറവ്',
      'Top Rated': 'മികച്ച റേറ്റിംഗ്',
      'Starts from': 'ആരംഭ വില',
      'Select Seats': 'സീറ്റ് തിരഞ്ഞെടുക്കുക',
      'Hide Seats': 'സീറ്റ് മറയ്ക്കുക',
      '📷 Bus Photos & Amenities': '📷 ബസ് ഫോട്ടോകളും സൗകര്യങ്ങളും',
      '📋 Cancellation Policy': '📋 റദ്ദാക്കൽ നയം',
      'Available': 'ലഭ്യമാണ്',
      'Booked': 'ബുക്ക് ചെയ്തത്',
      'Selected': 'തിരഞ്ഞെടുത്തത്',
      'Ladies': 'സ്ത്രീകൾ',
      'Gents': 'പുരുഷന്മാർ',
      'Lower Deck': 'ലോവർ ഡെക്ക്',
      'Upper Deck': 'അപ്പർ ഡെക്ക്',
      'Driver Seat': 'ഡ്രൈവർ സീറ്റ്',
      '🚪 Entry': '🚪 പ്രവേശനം',
      '🪜 Stairs': '🪜 പടികൾ',
      'Upper Cabin': 'അപ്പർ ക്യാബിൻ',
      'Boarding & Dropping Points': 'ബോർഡിംഗ് & ഡ്രോപ്പിംഗ് പോയിന്റുകൾ',
      'Select Boarding Point': 'ബോർഡിംഗ് പോയിന്റ് തിരഞ്ഞെടുക്കുക',
      'Select Dropping Point': 'ഡ്രോപ്പിംഗ് പോയിന്റ് തിരഞ്ഞെടുക്കുക',
      'Proceed to Passenger Details →': 'യാത്രക്കാരുടെ വിവരങ്ങളിലേക്ക് പോകുക →',
      'Confirm Onward & Pick Return Bus →': 'പോകുന്ന ബസ് ഉറപ്പാക്കി മടക്ക ബസ് തിരഞ്ഞെടുക്കുക →',
      'Passenger Details & Checkout': 'യാത്രക്കാരുടെ വിവരങ്ങളും പണമടയ്ക്കലും',
      '1. Passenger Details': '1. യാത്രക്കാരുടെ വിവരങ്ങൾ',
      '2. Contact, GST & Protection Add-ons': '2. ബന്ധപ്പെടൽ, GST & ഇൻഷുറൻസ്',
      '3. Payment Method': '3. പണമടയ്ക്കൽ രീതി',
      'Apply': 'പ്രയോഗിക്കുക',
      'Debit / Credit Card': 'ഡെബിറ്റ് / ക്രെഡിറ്റ് കാർഡ്',
      'Net Banking': 'നെറ്റ് ബാങ്കിംഗ്',
      'No buses match your selected filters': 'തിരഞ്ഞെടുത്ത ഫിൽട്ടറുകൾക്ക് അനുയോജ്യമായ ബസുകളൊന്നുമില്ല',
      '🚐 SwiftBus Charter & Group Travel': '🚐 സ്വിഫ്റ്റ്ബസ് ചാർട്ടർ & ഗ്രൂപ്പ് യാത്ര',
      'Hire a Bus for Group Trips, Weddings & Corporate Tours': 'ഗ്രൂപ്പ് യാത്രകൾക്കും വിവാഹങ്ങൾക്കും ടൂറുകൾക്കും ബസ് വാടകയ്ക്ക് എടുക്കൂ',
      'Instant transparent charter calculator with driver allowance, fuel, and verified luxury coaches.': 'ഡ്രൈവർ അലവൻസ്, ഇന്ധനം, ലക്ഷ്വറി ബസുകൾ എന്നിവയോടുകൂടിയ തൽക്ഷണ ചാർട്ടർ കാൽക്കുലേറ്റർ.',
      'Calculate Instant Quote & Request Charter': 'തൽക്ഷണ നിരക്ക് കണ്ട് ചാർട്ടർ അഭ്യർത്ഥിക്കുക',
      'Pickup City': 'പിക്കപ്പ് നഗരം',
      'Destination City': 'ലക്ഷ്യ നഗരം',
      'Trip Start Date': 'യാത്ര ആരംഭിക്കുന്ന തീയതി',
      'Trip Days': 'യാത്രാ ദിവസങ്ങൾ',
      'Est. Total Km': 'ഏകദേശ ആകെ കി.മീ',
      'Coach / Bus Type': 'ബസ് തരം',
      'Passengers Count': 'യാത്രക്കാരുടെ എണ്ണം',
      'Contact Name': 'പേര്',
      'Phone Number': 'ഫോൺ നമ്പർ',
      'Trip Purpose': 'യാത്രാ ആവശ്യം',
      'Submit Charter Request': 'ചാർട്ടർ അഭ്യർത്ഥന സമർപ്പിക്കുക',
      'Why Charter with SwiftBus?': 'എന്തുകൊണ്ട് സ്വിഫ്റ്റ്ബസ് ചാർട്ടർ?',
      'Recent Charter Quotes': 'സമീപകാല ചാർട്ടർ ക്വോട്ടുകൾ',
      '🎁 Exclusive Bus Deals': '🎁 പ്രത്യേക ബസ് ഓഫറുകൾ',
      'Offers, Promo Codes & Cashback': 'ഓഫറുകൾ, പ്രൊമോ കോഡുകൾ & ക്യാഷ്ബാക്ക്',
      'Save more on every journey with first-booking codes, festival sales, wallet cashback, and referral rewards.': 'ആദ്യ ബുക്കിംഗ് കോഡുകൾ, ഉത്സവ ഓഫറുകൾ, വാലറ്റ് ക്യാഷ്ബാക്ക് എന്നിവയിലൂടെ കൂടുതൽ ലാഭിക്കൂ.',
      'All Offers': 'എല്ലാ ഓഫറുകളും',
      'First Booking': 'ആദ്യ ബുക്കിംഗ്',
      'Festival Offers': 'ഉത്സവ ഓഫറുകൾ',
      'Cashback': 'ക്യാഷ്ബാക്ക്',
      'Referral Discounts': 'റഫറൽ കിഴിവുകൾ',
      'Invite Friends, Earn ₹150 Each': 'സുഹൃത്തുക്കളെ ക്ഷണിക്കൂ, ₹150 വീതം നേടൂ',
      'Copy Referral': 'റഫറൽ പകർത്തുക',
      'My Bookings & Ticket Management': 'എന്റെ ബുക്കിംഗുകളും ടിക്കറ്റ് മാനേജ്മെന്റും',
      'View QR E-Tickets, track live bus location, send tickets via Email/SMS, or manage cancellations & refunds.': 'QR ഇ-ടിക്കറ്റുകൾ കാണുക, തത്സമയ ബസ് ട്രാക്ക് ചെയ്യുക, അല്ലെങ്കിൽ ടിക്കറ്റ് റദ്ദാക്കലും റീഫണ്ടും ചെയ്യുക.',
      'Find Ticket': 'ടിക്കറ്റ് കണ്ടെത്തുക',
      'Upcoming Journeys': 'വരാനിരിക്കുന്ന യാത്രകൾ',
      'Completed Journeys': 'പൂർത്തിയായ യാത്രകൾ',
      'Cancelled & Refunds': 'റദ്ദാക്കിയവയും റീഫണ്ടും',
      'All Bookings': 'എല്ലാ ബുക്കിംഗുകളും',
      '🎫 E-Ticket & QR': '🎫 ഇ-ടിക്കറ്റും QR ഉം',
      '🧾 Tax Invoice': '🧾 ടാക്സ് ഇൻവോയ്സ്',
      '📍 Live Track': '📍 തത്സമയ ട്രാക്ക്',
      '📅 Reschedule': '📅 തീയതി മാറ്റുക',
      'Cancel / Refund': 'റദ്ദാക്കുക / റീഫണ്ട്',
      'Upcoming': 'വരാനിരിക്കുന്നത്',
      'Completed': 'പൂർത്തിയായി',
      'Cancelled': 'റദ്ദാക്കി',
      'Partially Cancelled': 'ഭാഗികമായി റദ്ദാക്കി',
      'Confirmed': 'ഉറപ്പാക്കി',
      'Login': 'ലോഗിൻ',
      'Register': 'രജിസ്റ്റർ',
      'Forgot Password': 'പാസ്‌വേഡ് മറന്നോ',
      'Login to SwiftBus': 'സ്വിഫ്റ്റ്ബസിലേക്ക് ലോഗിൻ ചെയ്യുക',
      'Verify & Create Account': 'പരിശോധിച്ച് അക്കൗണ്ട് ഉണ്ടാക്കുക',
      'Reset Password': 'പാസ്‌വേഡ് പുനഃസജ്ജമാക്കുക',
      'Personal Profile': 'വ്യക്തിഗത പ്രൊഫൈൽ',
      'Saved Passengers': 'സേവ് ചെയ്ത യാത്രക്കാർ',
      'Saved Routes': 'സേവ് ചെയ്ത റൂട്ടുകൾ',
      'My Bus Hire Quotes': 'എന്റെ ബസ് വാടക ക്വോട്ടുകൾ',
      'Payment & Refund History': 'പണമടയ്ക്കൽ & റീഫണ്ട് ചരിത്രം',
      'Change Password': 'പാസ്‌വേഡ് മാറ്റുക',
      'Logout': 'ലോഗൗട്ട്',
      'Total Trips': 'ആകെ യാത്രകൾ',
      'Wallet Cashback': 'വാലറ്റ് ക്യാഷ്ബാക്ക്',
      'Bus Hire Quotes': 'ബസ് വാടക ക്വോട്ടുകൾ',
      'Save Profile Changes': 'മാറ്റങ്ങൾ സേവ് ചെയ്യുക',
      'Save Passenger': 'യാത്രക്കാരനെ സേവ് ചെയ്യുക',
      'Update Password': 'പാസ്‌വേഡ് അപ്ഡേറ്റ് ചെയ്യുക',
      'Full Name': 'മുഴുവൻ പേര്',
      'Mobile Number': 'മൊബൈൽ നമ്പർ',
      'Email Address': 'ഇമെയിൽ വിലാസം',
      'Gender': 'ലിംഗം',
      'Date of Birth': 'ജനനത്തീയതി',
      'Male': 'പുരുഷൻ',
      'Female': 'സ്ത്രീ',
      'Other': 'മറ്റുള്ളവ',
      '🎧 24/7 Customer Care': '🎧 24/7 കസ്റ്റമർ കെയർ',
      'Help Center & Customer Support': 'സഹായ കേന്ദ്രവും കസ്റ്റമർ സപ്പോർട്ടും',
      'Resolve booking, payment, or cancellation queries, raise a support ticket, or rate your recent bus trip.': 'ബുക്കിംഗ്, പണമടയ്ക്കൽ അല്ലെങ്കിൽ റദ്ദാക്കൽ സംശയങ്ങൾ പരിഹരിക്കുക അല്ലെങ്കിൽ സപ്പോർട്ട് ടിക്കറ്റ് നൽകുക.',
      'Raise Support Ticket': 'സപ്പോർട്ട് ടിക്കറ്റ് സമർപ്പിക്കുക',
      'Customer Feedback & Reviews': 'യാത്രക്കാരുടെ അഭിപ്രായങ്ങളും റിവ്യൂകളും',
      '🎫 Booking Complaints': '🎫 ബുക്കിംഗ് പരാതികൾ',
      '💳 Payment Complaints': '💳 പണമടയ്ക്കൽ പരാതികൾ',
      '↩️ Cancellation Queries': '↩️ റദ്ദാക്കൽ ചോദ്യങ്ങൾ',
      'Report Booking Issue': 'ബുക്കിംഗ് പ്രശ്നം അറിയിക്കുക',
      'Report Payment Issue': 'പണമടയ്ക്കൽ പ്രശ്നം അറിയിക്കുക',
      'Ask About Refunds': 'റീഫണ്ടിനെക്കുറിച്ച് ചോദിക്കുക',
      'Submit a Support Ticket': 'സപ്പോർട്ട് ടിക്കറ്റ് സമർപ്പിക്കുക',
      'My Support Tickets': 'എന്റെ സപ്പോർട്ട് ടിക്കറ്റുകൾ',
      'Submit Support Ticket': 'ടിക്കറ്റ് സമർപ്പിക്കുക',
      'Share Journey Feedback & Bus Rating': 'യാത്രാ അനുഭവവും ബസ് റേറ്റിംഗും പങ്കിടുക',
      'Submit Review': 'റിവ്യൂ സമർപ്പിക്കുക',
      'Recent Customer Reviews': 'സമീപകാല യാത്രക്കാരുടെ റിവ്യൂകൾ',
      'Send Us a Message': 'ഞങ്ങൾക്ക് സന്ദേശം അയയ്ക്കുക',
      'Send Message': 'സന്ദേശം അയയ്ക്കുക',
      'Customer Site ↗': 'കസ്റ്റമർ സൈറ്റ് ↗',
      'Admin Logout': 'അഡ്മിൻ ലോഗൗട്ട്',
      'Staff Login Required': 'സ്റ്റാഫ് ലോഗിൻ ആവശ്യമാണ്',
      'SwiftBus Admin Sign In': 'സ്വിഫ്റ്റ്ബസ് അഡ്മിൻ സൈൻ ഇൻ',
      'Unlock Admin Console': 'അഡ്മിൻ കൺസോൾ തുറക്കുക',
      'Admin Dashboard': 'അഡ്മിൻ ഡാഷ്‌ബോർഡ്',
      '📊 Dashboard': '📊 ഡാഷ്‌ബോർഡ്',
      '👥 Users': '👥 ഉപയോക്താക്കൾ',
      '🏢 Operators': '🏢 ഓപ്പറേറ്റർമാർ',
      '🚌 Buses & Primo': '🚌 ബസുകളും പ്രീമോയും',
      '🗺️ Routes': '🗺️ റൂട്ടുകൾ',
      '🕒 Schedules': '🕒 സമയക്രമം',
      '💺 Seats': '💺 സീറ്റുകൾ',
      '🎫 Bookings': '🎫 ബുക്കിംഗുകൾ',
      '🚐 Bus Hire Quotes': '🚐 ബസ് വാടക ക്വോട്ടുകൾ',
      '🎧 Support Tickets': '🎧 സപ്പോർട്ട് ടിക്കറ്റുകൾ',
      '💳 Payments & Refunds': '💳 പണമടയ്ക്കലും റീഫണ്ടും',
      '🏷️ Coupons & Offers': '🏷️ കൂപ്പണുകളും ഓഫറുകളും',
      '⭐ Reviews': '⭐ റിവ്യൂകൾ',
      '📈 Reports': '📈 റിപ്പോർട്ടുകൾ',
      '📰 CMS & Banners': '📰 CMS & ബാനറുകൾ',
      '📜 Activity Log': '📜 ആക്ടിവിറ്റി ലോഗ്',
      '⚙️ Settings': '⚙️ ക്രമീകരണങ്ങൾ'
    }
  };

  const DYNAMIC_RULES = {
    hi: [
      [/^(\d+)\s+bus(?:es)?\s+found$/i, '$1 बसें मिलीं'],
      [/^(\d+)\s+Buses\s+•\s+Support:\s*(.+)$/i, '$1 बसें • सहायता: $2'],
      [/^Distance:\s*(\d+)\s*km\s*•\s*(.+)$/i, 'दूरी: $1 किमी • $2'],
      [/^Explore buses to (.+) →$/i, '$1 के लिए बसें देखें →'],
      [/^From (₹|\$|€)(.+)$/i, '$1$2 से शुरू'],
      [/^Max Price \((.+)\)$/i, 'अधिकतम कीमत ($1)'],
      [/^Selected Seats \((\d+)\):$/i, 'चयनित सीटें ($1):'],
      [/^⏳ Seats held for:\s*$/i, '⏳ सीट होल्ड समय: '],
      [/^Welcome,\s*(.+)$/i, 'स्वागत है, $1'],
      [/^Verified Trip • (.+)$/i, 'सत्यापित यात्रा • $1'],
      [/^Seat (\S+) • (.+)$/i, 'सीट $1 • $2']
    ],
    te: [
      [/^(\d+)\s+bus(?:es)?\s+found$/i, '$1 బస్సులు కనుగొనబడ్డాయి'],
      [/^(\d+)\s+Buses\s+•\s+Support:\s*(.+)$/i, '$1 బస్సులు • సహాయం: $2'],
      [/^Distance:\s*(\d+)\s*km\s*•\s*(.+)$/i, 'దూరం: $1 కిమీ • $2'],
      [/^Explore buses to (.+) →$/i, '$1 కు బస్సులు చూడండి →'],
      [/^From (₹|\$|€)(.+)$/i, '$1$2 నుండి'],
      [/^Max Price \((.+)\)$/i, 'గరిష్ట ధర ($1)'],
      [/^Selected Seats \((\d+)\):$/i, 'ఎంచుకున్న సీట్లు ($1):'],
      [/^⏳ Seats held for:\s*$/i, '⏳ సీట్లు హోల్డ్ సమయం: '],
      [/^Welcome,\s*(.+)$/i, 'స్వాగతం, $1'],
      [/^Verified Trip • (.+)$/i, 'ధృవీకరించబడిన ప్రయాణం • $1'],
      [/^Seat (\S+) • (.+)$/i, 'సీట్ $1 • $2']
    ],
    ta: [
      [/^(\d+)\s+bus(?:es)?\s+found$/i, '$1 பேருந்துகள் கிடைத்தன'],
      [/^(\d+)\s+Buses\s+•\s+Support:\s*(.+)$/i, '$1 பேருந்துகள் • உதவி: $2'],
      [/^Distance:\s*(\d+)\s*km\s*•\s*(.+)$/i, 'தூரம்: $1 கிமீ • $2'],
      [/^Explore buses to (.+) →$/i, '$1 செல்லும் பேருந்துகள் →'],
      [/^From (₹|\$|€)(.+)$/i, '$1$2 முதல்'],
      [/^Max Price \((.+)\)$/i, 'அதிகபட்ச விலை ($1)'],
      [/^Selected Seats \((\d+)\):$/i, 'தேர்ந்தெடுத்த இருக்கைகள் ($1):'],
      [/^⏳ Seats held for:\s*$/i, '⏳ இருக்கை பிடிப்பு நேரம்: '],
      [/^Welcome,\s*(.+)$/i, 'வரவேற்கிறோம், $1'],
      [/^Verified Trip • (.+)$/i, 'சரிபார்க்கப்பட்ட பயணம் • $1'],
      [/^Seat (\S+) • (.+)$/i, 'இருக்கை $1 • $2']
    ],
    kn: [
      [/^(\d+)\s+bus(?:es)?\s+found$/i, '$1 ಬಸ್‌ಗಳು ಕಂಡುಬಂದಿವೆ'],
      [/^(\d+)\s+Buses\s+•\s+Support:\s*(.+)$/i, '$1 ಬಸ್‌ಗಳು • ಸಹಾಯ: $2'],
      [/^Distance:\s*(\d+)\s*km\s*•\s*(.+)$/i, 'ದೂರ: $1 ಕಿಮೀ • $2'],
      [/^Explore buses to (.+) →$/i, '$1 ಗೆ ಬಸ್‌ಗಳನ್ನು ನೋಡಿ →'],
      [/^From (₹|\$|€)(.+)$/i, '$1$2 ರಿಂದ'],
      [/^Max Price \((.+)\)$/i, 'ಗರಿಷ್ಠ ಬೆಲೆ ($1)'],
      [/^Selected Seats \((\d+)\):$/i, 'ಆಯ್ಕೆಮಾಡಿದ ಸೀಟುಗಳು ($1):'],
      [/^⏳ Seats held for:\s*$/i, '⏳ ಸೀಟ್ ಹೋಲ್ಡ್ ಸಮಯ: '],
      [/^Welcome,\s*(.+)$/i, 'ಸ್ವಾಗತ, $1'],
      [/^Verified Trip • (.+)$/i, 'ಪರಿಶೀಲಿಸಿದ ಪ್ರಯಾಣ • $1'],
      [/^Seat (\S+) • (.+)$/i, 'ಸೀಟ್ $1 • $2']
    ],
    ml: [
      [/^(\d+)\s+bus(?:es)?\s+found$/i, '$1 ബസുകൾ കണ്ടെത്തി'],
      [/^(\d+)\s+Buses\s+•\s+Support:\s*(.+)$/i, '$1 ബസുകൾ • സഹായം: $2'],
      [/^Distance:\s*(\d+)\s*km\s*•\s*(.+)$/i, 'ദൂരം: $1 കി.മീ • $2'],
      [/^Explore buses to (.+) →$/i, '$1 ലേക്കുള്ള ബസുകൾ കാണുക →'],
      [/^From (₹|\$|€)(.+)$/i, '$1$2 മുതൽ'],
      [/^Max Price \((.+)\)$/i, 'പരമാവധി വില ($1)'],
      [/^Selected Seats \((\d+)\):$/i, 'തിരഞ്ഞെടുത്ത സീറ്റുകൾ ($1):'],
      [/^⏳ Seats held for:\s*$/i, '⏳ സീറ്റ് ഹോൾഡ് സമയം: '],
      [/^Welcome,\s*(.+)$/i, 'സ്വാഗതം, $1'],
      [/^Verified Trip • (.+)$/i, 'അംഗീകൃത യാത്ര • $1'],
      [/^Seat (\S+) • (.+)$/i, 'സീറ്റ് $1 • $2']
    ]
  };

  let observer = null;
  let isTranslating = false;

  function getLang() {
    const saved = localStorage.getItem('swiftbus_lang') || 'en';
    return SUPPORTED_LANGS.includes(saved) ? saved : 'en';
  }
  function setLang(lang) {
    localStorage.setItem('swiftbus_lang', SUPPORTED_LANGS.includes(lang) ? lang : 'en');
    window.location.reload();
  }

  function getCurrency() {
    const db = window.SwiftStore.get();
    return localStorage.getItem('swiftbus_currency') || db.settings.defaultCurrency || 'INR';
  }
  function setCurrency(curr) {
    localStorage.setItem('swiftbus_currency', curr);
    window.location.reload();
  }

  function translateString(str, lang) {
    if (!str || lang === 'en') return str;
    const dict = PHRASES[lang];
    if (!dict) return str;
    const trimmed = str.trim();
    if (!trimmed) return str;
    if (dict[trimmed]) {
      return str.replace(trimmed, dict[trimmed]);
    }
    const rules = DYNAMIC_RULES[lang] || [];
    for (let i = 0; i < rules.length; i++) {
      const [regex, replacement] = rules[i];
      if (regex.test(trimmed)) {
        return str.replace(trimmed, trimmed.replace(regex, replacement));
      }
    }
    return str;
  }

  function applyTranslations(rootEl = document.body) {
    const lang = getLang();
    document.documentElement.lang = lang;
    if (lang === 'en' || !rootEl || isTranslating) return;

    isTranslating = true;
    try {
      const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          const tag = p.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE') return NodeFilter.FILTER_REJECT;
          if (tag === 'OPTION' && !p.hasAttribute('value')) return NodeFilter.FILTER_REJECT;
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const nodes = [];
      let n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach((txtNode) => {
        const nextVal = translateString(txtNode.nodeValue, lang);
        if (nextVal !== txtNode.nodeValue) txtNode.nodeValue = nextVal;
      });

      rootEl.querySelectorAll('[placeholder]').forEach((el) => {
        const ph = el.getAttribute('placeholder');
        const nextPh = translateString(ph, lang);
        if (nextPh !== ph) el.setAttribute('placeholder', nextPh);
      });

      rootEl.querySelectorAll('[title]').forEach((el) => {
        const ti = el.getAttribute('title');
        const nextTi = translateString(ti, lang);
        if (nextTi !== ti) el.setAttribute('title', nextTi);
      });
    } finally {
      isTranslating = false;
    }
  }

  function startTranslationObserver() {
    const lang = getLang();
    document.documentElement.lang = lang;
    if (lang === 'en' || observer) return;

    applyTranslations(document.body);
    observer = new MutationObserver((mutations) => {
      if (isTranslating) return;
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) applyTranslations(node);
            else if (node.nodeType === Node.TEXT_NODE && node.parentElement) applyTranslations(node.parentElement);
          });
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function buildLangOptions(selectedLang) {
    return `
      <option value="en" ${selectedLang === 'en' ? 'selected' : ''}>🌐 English</option>
      <option value="hi" ${selectedLang === 'hi' ? 'selected' : ''}>🌐 हिंदी (HI)</option>
      <option value="te" ${selectedLang === 'te' ? 'selected' : ''}>🌐 తెలుగు (TE)</option>
      <option value="ta" ${selectedLang === 'ta' ? 'selected' : ''}>🌐 தமிழ் (TA)</option>
      <option value="kn" ${selectedLang === 'kn' ? 'selected' : ''}>🌐 ಕನ್ನಡ (KN)</option>
      <option value="ml" ${selectedLang === 'ml' ? 'selected' : ''}>🌐 മലയാളം (ML)</option>
    `;
  }

  function applyTheme() {
    const dark = localStorage.getItem('swiftbus_theme') === 'dark';
    document.body.classList.toggle('dark-theme', dark);
    return dark;
  }

  function toggleTheme() {
    const nextDark = !(localStorage.getItem('swiftbus_theme') === 'dark');
    localStorage.setItem('swiftbus_theme', nextDark ? 'dark' : 'light');
    applyTheme();
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = nextDark ? '☀️' : '🌙';
  }

  function formatMoney(amountInInr) {
    const curr = getCurrency();
    const cfg = { INR: { symbol: '₹', rate: 1 }, USD: { symbol: '$', rate: 0.012 }, EUR: { symbol: '€', rate: 0.011 } }[curr] || { symbol: '₹', rate: 1 };
    const val = Number(amountInInr || 0) * cfg.rate;
    if (curr === 'INR') return `${cfg.symbol}${Math.round(val).toLocaleString('en-IN')}`;
    return `${cfg.symbol}${val.toFixed(2)}`;
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    el.innerHTML = `<strong>${icon}</strong><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function generateQrSvg(text, size = 110) {
    const cells = 15;
    const cellSize = size / cells;
    let seed = 0;
    for (let i = 0; i < text.length; i++) {
      seed = (seed * 31 + text.charCodeAt(i)) % 1000003;
    }
    const isFinder = (r, c) =>
      (r < 4 && c < 4) || (r < 4 && c >= cells - 4) || (r >= cells - 4 && c < 4);

    let rects = '';
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        let filled = false;
        if (isFinder(r, c)) {
          const lr = r < 4 ? r : r - (cells - 4);
          const lc = c < 4 ? c : c - (cells - 4);
          filled = lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr >= 1 && lr <= 2 && lc >= 1 && lc <= 2 && (lr === 1 || lc === 1));
        } else {
          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          filled = seed % 2 === 0;
        }
        if (filled) {
          rects += `<rect x="${(c * cellSize).toFixed(1)}" y="${(r * cellSize).toFixed(1)}" width="${cellSize.toFixed(1)}" height="${cellSize.toFixed(1)}" fill="#0f172a"/>`;
        }
      }
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" fill="#ffffff"/>${rects}</svg>`;
  }

  function downloadCalendarIcs(booking) {
    const dateClean = booking.journeyDate.replace(/-/g, '');
    const timeClean = (booking.departureTime || '21:00').replace(':', '') + '00';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SwiftBus//Bus Booking//EN',
      'BEGIN:VEVENT',
      `UID:${booking.pnr}@swiftbus.example`,
      `DTSTART:${dateClean}T${timeClean}`,
      `SUMMARY:SwiftBus: ${booking.from} to ${booking.to} (${booking.pnr})`,
      `LOCATION:${booking.boardingPoint.name} - ${booking.boardingPoint.address}`,
      `DESCRIPTION:Operator: ${booking.operatorName} | Bus: ${booking.busName} | Seats: ${booking.passengers.map((p) => p.seatId).join(', ')}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SwiftBus-${booking.pnr}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Calendar reminder SwiftBus-${booking.pnr}.ics downloaded!`, 'success');
  }

  let activePageId = 'home';

  function renderHeader(activePage, sessionUser) {
    const header = document.getElementById('app-header');
    if (!header) return;
    const isDark = applyTheme();
    const db = window.SwiftStore.get();
    const user = sessionUser === undefined
      ? window.SwiftStore.getCurrentUser()
      : sessionUser;
    const lang = getLang();
    const curr = getCurrency();

    const navItems = [
      { id: 'home', href: '/', label: t('nav_home') },
      { id: 'search', href: '/search/', label: t('nav_search') },
      { id: 'hire', href: '/hire/', label: t('nav_hire') },
      { id: 'offers', href: '/offers/', label: t('nav_offers') },
      { id: 'bookings', href: '/bookings/', label: t('nav_bookings') },
      { id: 'account', href: '/account/', label: t('nav_account') },
      { id: 'support', href: '/support/', label: t('nav_support') }
    ];

    header.className = 'site-header';
    header.innerHTML = `
      <div class="container header-inner">
        <a href="/" class="brand-logo">
          <div class="brand-icon">🚌</div>
          <span>${escapeHtml(db.settings.siteName)}<em>.</em></span>
        </a>
        <nav class="nav-links" id="main-nav">
          ${navItems.map((n) => `<a href="${n.href}" class="nav-link ${activePage === n.id ? 'active' : ''}">${n.label}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <button type="button" class="theme-toggle-btn" id="theme-toggle-btn" title="Toggle Dark/Light Theme">${isDark ? '☀️' : '🌙'}</button>
          <select class="header-select" id="lang-select" aria-label="Language">${buildLangOptions(lang)}</select>
          <select class="header-select" id="currency-select" aria-label="Currency">
            <option value="INR" ${curr === 'INR' ? 'selected' : ''}>₹ INR</option>
            <option value="USD" ${curr === 'USD' ? 'selected' : ''}>$ USD</option>
            <option value="EUR" ${curr === 'EUR' ? 'selected' : ''}>€ EUR</option>
          </select>
          ${
            user
              ? `<a href="/account/" class="user-pill">
                   <span class="user-avatar">${escapeHtml(user.name.charAt(0).toUpperCase())}</span>
                   <span>${escapeHtml(user.name.split(' ')[0])}</span>
                 </a>`
              : `<a href="/account/" class="btn btn-primary btn-sm">${t('login_btn')}</a>`
          }
          <button class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle Menu">☰</button>
        </div>
      </div>
    `;

    document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);
    document.getElementById('lang-select').addEventListener('change', (e) => setLang(e.target.value));
    document.getElementById('currency-select').addEventListener('change', (e) => setCurrency(e.target.value));
    document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
      document.getElementById('main-nav').classList.toggle('open');
    });
  }

  function renderFooter() {
    const footer = document.getElementById('app-footer');
    if (!footer) return;
    const db = window.SwiftStore.get();
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">🚌 ${escapeHtml(db.settings.siteName)}</div>
            <p class="footer-desc">Book intercity AC sleepers, Primo luxury Volvos, Round-Trips, and Group Bus Charters with live GPS tracking and instant QR e-tickets.</p>
            <div class="social-row">
              <a href="#facebook" class="social-btn" title="Facebook" onclick="SwiftApp.showToast('Opening SwiftBus Facebook page')">f</a>
              <a href="#twitter" class="social-btn" title="X / Twitter" onclick="SwiftApp.showToast('Opening SwiftBus X profile')">𝕏</a>
              <a href="#instagram" class="social-btn" title="Instagram" onclick="SwiftApp.showToast('Opening SwiftBus Instagram')">IG</a>
              <a href="#linkedin" class="social-btn" title="LinkedIn" onclick="SwiftApp.showToast('Opening SwiftBus LinkedIn')">in</a>
            </div>
          </div>
          <div>
            <h4 class="footer-title">Travel Services</h4>
            <ul class="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/search/">Search & Book Buses</a></li>
              <li><a href="/hire/">Bus Hire / Group Charter</a></li>
              <li><a href="/offers/">Offers & Promo Codes</a></li>
              <li><a href="/bookings/">My Bookings & Live Track</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Help & Legal</h4>
            <ul class="footer-links">
              <li><a href="/support/">Help Center & FAQs</a></li>
              <li><a href="/support/#contact">Contact Us</a></li>
              <li><a href="/support/#privacy">Privacy Policy</a></li>
              <li><a href="/support/#terms">Terms & Conditions</a></li>
              <li><a href="/bookings/">Cancellation & Refund</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">24/7 Support & Deal Alerts</h4>
            <p class="footer-desc" style="margin-bottom:8px;">
              📞 ${escapeHtml(db.settings.supportPhone)}<br>
              ✉️ ${escapeHtml(db.settings.supportEmail)}
            </p>
            <form id="footer-alert-form" style="display:flex;gap:6px;">
              <input type="text" class="form-control" id="footer-alert-input" placeholder="Email or WhatsApp no." style="padding:8px 10px;font-size:0.84rem;">
              <button type="submit" class="btn btn-primary btn-sm">Subscribe</button>
            </form>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 ${escapeHtml(db.settings.siteName)} Technologies Pvt. Ltd. All rights reserved.</span>
          <span>Primo Verified • Round-Trip Saver • Multi-Currency • Dark Mode</span>
        </div>
      </div>
    `;

    const alertForm = document.getElementById('footer-alert-form');
    if (alertForm) {
      alertForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const val = document.getElementById('footer-alert-input').value.trim();
        if (!val) return showToast('Enter an email or mobile number first', 'error');
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
        try {
          const response = await fetch('/api/subscribers/', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {'Content-Type': 'application/json', ...(csrfToken ? {'X-CSRFToken': csrfToken} : {})},
            body: JSON.stringify({contact: val})
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || 'Subscription failed');
          document.getElementById('footer-alert-input').value = '';
          showToast(result.subscribed ? `Subscribed ${val} for deal alerts!` : `${val} is already subscribed.`, 'success');
        } catch (error) {
          showToast(error.message, 'error');
        }
      });
    }
  }

  async function refreshSessionHeader(userOverride) {
    if (arguments.length) {
      renderHeader(activePageId, userOverride);
      return;
    }
    try {
      const response = await fetch('/api/auth/session/', { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Unable to read login session');
      const session = await response.json();
      renderHeader(activePageId, session.authenticated ? session.user : null);
    } catch (error) {
      renderHeader(activePageId, null);
    }
  }

  function initPage(activePage) {
    activePageId = activePage;
    refreshSessionHeader();
    renderFooter();
    startTranslationObserver();
  }

  window.SwiftApp = {
    initPage,
    refreshSessionHeader,
    formatMoney,
    showToast,
    escapeHtml,
    generateQrSvg,
    downloadCalendarIcs,
    applyTranslations,
    startTranslationObserver,
    buildLangOptions,
    getLang,
    setLang,
    t,
    getCurrency
  };
})(window);
