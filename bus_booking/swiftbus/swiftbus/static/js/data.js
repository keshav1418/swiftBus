/* ==========================================================================
   SwiftBus - Expanded Real-World Seed Data & LocalStorage Persistence (v3)
   ========================================================================== */

(function (window) {
  const STORAGE_KEY = 'swiftbus_db_v5';

  const CITY_STOPS = {
    Bangalore: [
      { name: 'Majestic Bus Stand', address: 'Platform 4, Kempegowda Bus Station, Bangalore', lat: 12.9767, lng: 77.5713 },
      { name: 'Anand Rao Circle', address: 'Race Course Road, Near Anand Rao Circle, Bangalore', lat: 12.9791, lng: 77.5795 },
      { name: 'Yeshwanthpur Metro', address: 'Tumkur Road, Near Govardhan Theatre, Bangalore', lat: 13.0285, lng: 77.5409 },
      { name: 'Hebbal Flyover', address: 'Near Esteem Mall Bus Bay, NH-44, Bangalore', lat: 13.0358, lng: 77.5970 },
      { name: 'Madiwala Silk Board', address: 'Opp. Madiwala Police Station, Hosur Rd, Bangalore', lat: 12.9177, lng: 77.6238 },
      { name: 'Marathahalli Bridge', address: 'Outer Ring Road Multiplex Stop, Bangalore', lat: 12.9591, lng: 77.6974 },
      { name: 'KR Puram Railway Station', address: 'Old Madras Road Hanging Bridge, Bangalore', lat: 13.0012, lng: 77.6952 },
      { name: 'Electronic City Phase 1', address: 'Infosys Gate / Toll Plaza, Hosur Rd, Bangalore', lat: 12.8452, lng: 77.6602 }
    ],
    Hyderabad: [
      { name: 'MGBS Imlibun', address: 'Mahatma Gandhi Bus Station, Platform 12, Hyderabad', lat: 17.3782, lng: 78.4810 },
      { name: 'Lakdikapul Metro', address: 'Near Telephone Bhavan, Lakdikapul, Hyderabad', lat: 17.4048, lng: 78.4638 },
      { name: 'Ameerpet Metro', address: 'Near Big Bazaar Bus Bay, Ameerpet, Hyderabad', lat: 17.4375, lng: 78.4482 },
      { name: 'Kukatpally KPHB', address: 'JNTU / KPHB Metro Pillar 710, Hyderabad', lat: 17.4948, lng: 78.3996 },
      { name: 'Miyapur X Roads', address: 'Mumbai Highway Bus Stop, Miyapur, Hyderabad', lat: 17.4968, lng: 78.3614 },
      { name: 'Gachibowli Circle', address: 'ORR Exit 19, Gachibowli, Hyderabad', lat: 17.4401, lng: 78.3489 },
      { name: 'LB Nagar Ring Road', address: 'Near Kamineni Hospital Flyover, Hyderabad', lat: 17.3457, lng: 78.5522 },
      { name: 'Shamshabad Airport Rd', address: 'ORR Exit 14, Shamshabad, Hyderabad', lat: 17.2543, lng: 78.4011 }
    ],
    Mumbai: [
      { name: 'Borivali National Park', address: 'Western Express Highway, Borivali East, Mumbai', lat: 19.2288, lng: 72.8634 },
      { name: 'Andheri Bisleri', address: 'Western Express Highway, Andheri East, Mumbai', lat: 19.1197, lng: 72.8544 },
      { name: 'Bandra Kalanagar', address: 'Western Express Highway Junction, Bandra, Mumbai', lat: 19.0607, lng: 72.8520 },
      { name: 'Dadar East TT', address: 'Near Swami Narayan Temple, Dadar East, Mumbai', lat: 19.0178, lng: 72.8478 },
      { name: 'Sion Circle', address: 'Sion East Highway Bus Stop, Mumbai', lat: 19.0434, lng: 72.8634 },
      { name: 'Chembur Maitri Park', address: 'Sion-Trombay Road, Chembur, Mumbai', lat: 19.0522, lng: 72.9005 },
      { name: 'Vashi Plaza', address: 'Sector 17, Vashi, Navi Mumbai', lat: 19.0760, lng: 72.9986 },
      { name: 'Panvel McDonalds', address: 'Mumbai-Pune Expressway Entry, Panvel', lat: 18.9894, lng: 73.1175 }
    ],
    Pune: [
      { name: 'Wakad Bridge', address: 'Hinjewadi Flyover, Wakad, Pune', lat: 18.5987, lng: 73.7688 },
      { name: 'Hinjewadi Phase 1', address: 'Infosys Circle, Hinjewadi, Pune', lat: 18.5913, lng: 73.7389 },
      { name: 'Aundh Bremen Chowk', address: 'University Road, Aundh, Pune', lat: 18.5580, lng: 73.8075 },
      { name: 'Shivajinagar', address: 'Sangamwadi Parking No. 2, Pune', lat: 18.5314, lng: 73.8446 },
      { name: 'Viman Nagar', address: 'Phoenix Marketcity Highway Bay, Pune', lat: 18.5679, lng: 73.9143 },
      { name: 'Kharadi Bypass', address: 'World Trade Center Road, Kharadi, Pune', lat: 18.5514, lng: 73.9348 },
      { name: 'Swargate Bus Stand', address: 'Jawaharlal Nehru Rd, Swargate, Pune', lat: 18.5018, lng: 73.8636 }
    ],
    Chennai: [
      { name: 'Koyambedu CMBT', address: 'Omni Bus Terminus, Koyambedu, Chennai', lat: 13.0694, lng: 80.2054 },
      { name: 'Ashok Pillar', address: '100 Feet Road, Ashok Nagar, Chennai', lat: 13.0355, lng: 80.2121 },
      { name: 'Guindy Kathipara', address: 'Near Olympia Tech Park, Guindy, Chennai', lat: 13.0068, lng: 80.2069 },
      { name: 'Porur Toll Plaza', address: 'Chennai Bypass Highway, Porur, Chennai', lat: 13.0358, lng: 80.1588 },
      { name: 'Tambaram Sanatorium', address: 'GST Road Bus Bay, Tambaram, Chennai', lat: 12.9249, lng: 80.1000 },
      { name: 'Perungalathur', address: 'Outer Ring Road Bus Stand, Chennai', lat: 12.9048, lng: 80.0955 },
      { name: 'Sriperumbudur Toll', address: 'NH-48 Express Bus Bay, Chennai', lat: 12.9675, lng: 79.9419 }
    ],
    Delhi: [
      { name: 'Kashmere Gate ISBT', address: 'Gate 2, Maharana Pratap ISBT, Delhi', lat: 28.6675, lng: 77.2282 },
      { name: 'Majnu Ka Tilla', address: 'Outer Ring Road Bus Bay, Delhi', lat: 28.6989, lng: 77.2279 },
      { name: 'RK Ashram Marg', address: 'Panchkuian Road, Connaught Place, Delhi', lat: 28.6392, lng: 77.2087 },
      { name: 'Anand Vihar ISBT', address: 'Platform 5, East Delhi ISBT', lat: 28.6469, lng: 77.3160 },
      { name: 'Dhaula Kuan', address: 'Near Metro Pillar 92, NH-48, Delhi', lat: 28.5919, lng: 77.1616 },
      { name: 'Mahipalpur Flyover', address: 'Near Aerocity Express Bay, Delhi', lat: 28.5453, lng: 77.1277 },
      { name: 'IFFCO Chowk Gurugram', address: 'NH-48 Express Bay, Gurugram', lat: 28.4773, lng: 77.0720 }
    ],
    Jaipur: [
      { name: 'Sindhi Camp ISBT', address: 'Station Road, Sindhi Camp, Jaipur', lat: 26.9225, lng: 75.7972 },
      { name: 'Narayan Singh Circle', address: 'Tonk Road Bus Bay, Jaipur', lat: 26.8982, lng: 75.8087 },
      { name: 'Durgapura Flyover', address: 'Tonk Road, Durgapura, Jaipur', lat: 26.8505, lng: 75.7941 },
      { name: 'Gopalpura Bypass', address: 'Triveni Nagar Crossing, Jaipur', lat: 26.8669, lng: 75.7834 },
      { name: '200 Feet Bypass', address: 'Ajmer Road Flyover, Vaishali Nagar, Jaipur', lat: 26.8851, lng: 75.7244 },
      { name: 'Transport Nagar', address: 'Agra Road Tunnel Junction, Jaipur', lat: 26.9062, lng: 75.8473 }
    ],
    Goa: [
      { name: 'Mapusa Bus Stand', address: 'NH-66 Highway Terminus, North Goa', lat: 15.5910, lng: 73.8087 },
      { name: 'Porvorim O Coqueiro', address: 'Chogm Road Junction, Porvorim, Goa', lat: 15.5419, lng: 73.8290 },
      { name: 'Panjim Bus Stand', address: 'Patto Centre, Panaji, Goa', lat: 15.4955, lng: 73.8336 },
      { name: 'Verna Industrial Estate', address: 'NH-66 Bypass, Verna, Goa', lat: 15.3578, lng: 73.9317 },
      { name: 'Vasco Da Gama Circle', address: 'Swatantra Path, Vasco, Goa', lat: 15.3982, lng: 73.8113 },
      { name: 'Madgaon KTC Stand', address: 'Margao Bus Terminus, South Goa', lat: 15.2832, lng: 73.9862 }
    ],
    Ahmedabad: [
      { name: 'Geeta Mandir ST Stand', address: 'Central Bus Terminus, Ahmedabad', lat: 23.0120, lng: 72.5911 },
      { name: 'Paldi Bus Stand', address: 'Paldi Cross Road, Ahmedabad', lat: 23.0124, lng: 72.5651 },
      { name: 'Iskcon Cross Road', address: 'SG Highway, Satellite, Ahmedabad', lat: 23.0279, lng: 72.5078 },
      { name: 'Adalaj Circle', address: 'Gandhinagar-Sarkhej Hwy, Ahmedabad', lat: 23.1667, lng: 72.5815 },
      { name: 'Naroda Patia', address: 'NH-8 Ring Road, Naroda, Ahmedabad', lat: 23.0686, lng: 72.6536 },
      { name: 'CTM Cross Road', address: 'Expressway Entry, CTM, Ahmedabad', lat: 22.9927, lng: 72.6317 }
    ],
    Kochi: [
      { name: 'Aluva Bypass', address: 'NH-544 Junction, Aluva, Kochi', lat: 10.1076, lng: 76.3516 },
      { name: 'Angamaly KSRTC', address: 'MC Road Signal, Angamaly, Kochi', lat: 10.1960, lng: 76.3860 },
      { name: 'Edappally Lulu Mall', address: 'NH-66 Signal Junction, Edappally, Kochi', lat: 10.0270, lng: 76.3082 },
      { name: 'Palarivattom Bypass', address: 'Civil Line Road, Palarivattom, Kochi', lat: 10.0014, lng: 76.3069 },
      { name: 'Vyttila Mobility Hub', address: 'Platform 3, Vyttila Hub, Kochi', lat: 9.9658, lng: 76.3183 },
      { name: 'Ernakulam South', address: 'MG Road Junction, Ernakulam, Kochi', lat: 9.9693, lng: 76.2907 }
    ],
    Kolkata: [
      { name: 'Esplanade Bus Terminus', address: 'Dharmatala Central Hub, Kolkata', lat: 22.5649, lng: 88.3516 },
      { name: 'Salt Lake Karunamoyee', address: 'Sector II International Bus Hub, Kolkata', lat: 22.5858, lng: 88.4200 },
      { name: 'Science City Crossing', address: 'EM Bypass Bus Bay, Kolkata', lat: 22.5396, lng: 88.3960 },
      { name: 'Ruby Hospital Crossing', address: 'EM Bypass, Kasba, Kolkata', lat: 22.5134, lng: 88.4017 },
      { name: 'Dankuni Toll Plaza', address: 'NH-16 / NH-19 Expressway, Kolkata', lat: 22.6713, lng: 88.2932 },
      { name: 'Santragachi Station', address: 'Kona Expressway Bus Stop, Howrah', lat: 22.5823, lng: 88.2837 }
    ],
    Chandigarh: [
      { name: 'Sector 43 ISBT', address: 'ISBT Sector 43 Main Terminal, Chandigarh', lat: 30.7196, lng: 76.7438 },
      { name: 'Sector 17 ISBT', address: 'Central Plaza Bus Stand, Chandigarh', lat: 30.7400, lng: 76.7830 },
      { name: 'Tribune Chowk', address: 'Dakshin Marg Flyover, Chandigarh', lat: 30.7076, lng: 76.7915 },
      { name: 'Zirakpur Flyover', address: 'Ambala-Chandigarh Hwy, Zirakpur', lat: 30.6425, lng: 76.8173 },
      { name: 'Mohali Phase 6', address: 'Verka Milk Plant Chowk, Mohali', lat: 30.7333, lng: 76.7097 },
      { name: 'Panchkula Majri Chowk', address: 'NH-5 Bus Bay, Panchkula', lat: 30.6942, lng: 76.8606 }
    ],
    Lucknow: [
      { name: 'Alambagh ISBT', address: 'Kanpur Road Bus Terminal, Lucknow', lat: 26.8130, lng: 80.9038 },
      { name: 'Charbagh Bus Stand', address: 'Station Road, Charbagh, Lucknow', lat: 26.8317, lng: 80.9191 },
      { name: 'Gomti Nagar Kamta', address: 'Faizabad Road Crossing, Lucknow', lat: 26.8758, lng: 81.0283 },
      { name: 'Polytechnic Chauraha', address: 'Indira Nagar Ring Road, Lucknow', lat: 26.8711, lng: 80.9960 },
      { name: 'Transport Nagar Metro', address: 'Shaheed Path Airport Exit, Lucknow', lat: 26.7681, lng: 80.8842 },
      { name: 'Kaiserbagh Bus Stand', address: 'Central Old City Terminus, Lucknow', lat: 26.8511, lng: 80.9310 }
    ],
    Indore: [
      { name: 'Sarwate Bus Stand', address: 'Near Railway Station, Indore', lat: 22.7155, lng: 75.8698 },
      { name: 'Vijay Nagar Square', address: 'AB Road BRTS Bay, Vijay Nagar, Indore', lat: 22.7533, lng: 75.8937 },
      { name: 'Radisson Blu Square', address: 'Ring Road Bypass, Indore', lat: 22.7478, lng: 75.9035 },
      { name: 'Teen Imli Square', address: 'Nemawar Road, Navlakha, Indore', lat: 22.6944, lng: 75.8891 },
      { name: 'Rajendra Nagar', address: 'AB Road Bus Stop, Indore', lat: 22.6716, lng: 75.8339 },
      { name: 'Dewas Naka', address: 'Lasudia Mori Bypass, Indore', lat: 22.7850, lng: 75.9041 }
    ],
    Surat: [
      { name: 'Central Bus Stand', address: 'Opposite Railway Station, Surat', lat: 21.2050, lng: 72.8406 },
      { name: 'Adajan Patiya', address: 'Rander Road, Adajan, Surat', lat: 21.1995, lng: 72.7966 },
      { name: 'Kamrej Char Rasta', address: 'NH-48 Highway Express Stop, Surat', lat: 21.2673, lng: 72.9567 },
      { name: 'Udhna Darwaja', address: 'Ring Road BRTS, Udhna, Surat', lat: 21.1818, lng: 72.8390 },
      { name: 'Vesu VIP Road', address: 'Near VR Mall Crossing, Surat', lat: 21.1436, lng: 72.7717 },
      { name: 'Kadodara Chowkdi', address: 'NH-48 Bardoli Highway, Surat', lat: 21.1674, lng: 72.9718 }
    ],
    Nagpur: [
      { name: 'Ganeshpeth Bus Stand', address: 'Central ST Terminus, Nagpur', lat: 21.1458, lng: 79.0938 },
      { name: 'Dharampeth', address: 'Amravati Road, Shankar Nagar, Nagpur', lat: 21.1431, lng: 79.0604 },
      { name: 'Chatrapati Square', address: 'Wardha Road Metro Station, Nagpur', lat: 21.1101, lng: 79.0706 },
      { name: 'Wadi Naka No 10', address: 'Amravati Highway, Wadi, Nagpur', lat: 21.1575, lng: 78.9970 },
      { name: 'Hingna T-Point', address: 'Outer Ring Road, Hingna, Nagpur', lat: 21.1132, lng: 79.0195 },
      { name: 'Kamptee Road', address: 'Automobiles Square, Nagpur', lat: 21.1822, lng: 79.1180 }
    ],
    Udaipur: [
      { name: 'Udiapol Bus Stand', address: 'Udiapol Circle, Udaipur', lat: 24.5764, lng: 73.6948 },
      { name: 'Reti Stand', address: 'Hiran Magri Highway Bay, Udaipur', lat: 24.5680, lng: 73.7045 },
      { name: 'Fatehpura Circle', address: 'Pula Link Road, Udaipur', lat: 24.6020, lng: 73.6811 },
      { name: 'Sukher Bypass', address: 'NH-8 Nathdwara Road, Udaipur', lat: 24.6290, lng: 73.7022 },
      { name: 'Pratap Nagar Chauraha', address: 'Airport Highway, Pratap Nagar, Udaipur', lat: 24.5880, lng: 73.7435 },
      { name: 'Paras Circle', address: 'Ahmedabad Highway, Udaipur', lat: 24.5580, lng: 73.6860 }
    ],
    Coimbatore: [
      { name: 'Gandhipuram Bus Stand', address: 'Central Omni Bus Stand, Coimbatore', lat: 11.0183, lng: 76.9675 },
      { name: 'Omni Bus Stand', address: 'Sathy Road, Gandhipuram, Coimbatore', lat: 11.0218, lng: 76.9690 },
      { name: 'Lakshmi Mills Junction', address: 'Avinashi Road, Coimbatore', lat: 11.0138, lng: 76.9852 },
      { name: 'Hopes College', address: 'Avinashi Road Airport Turn, Coimbatore', lat: 11.0273, lng: 77.0189 },
      { name: 'Neelambur Bypass', address: 'L&T Highway Toll, Neelambur, Coimbatore', lat: 11.0695, lng: 77.0928 },
      { name: 'Ukkadam Bus Stand', address: 'Pollachi Road Terminus, Coimbatore', lat: 10.9902, lng: 76.9628 }
    ],
    Visakhapatnam: [
      { name: 'RTC Complex Maddilapalem', address: 'Dwaraka Bus Station, Visakhapatnam', lat: 17.7294, lng: 83.3014 },
      { name: 'Maddilapalem Junction', address: 'NH-16 Highway Stop, Visakhapatnam', lat: 17.7379, lng: 83.3210 },
      { name: 'NAD Kotha Road', address: 'Airport Flyover Junction, Visakhapatnam', lat: 17.7447, lng: 83.2323 },
      { name: 'Gajuwaka Old Junction', address: 'Steel Plant Highway, Visakhapatnam', lat: 17.6905, lng: 83.2096 },
      { name: 'MVP Colony', address: 'Venkojipalem NH-16, Visakhapatnam', lat: 17.7433, lng: 83.3324 },
      { name: 'Lankelapalem', address: 'NH-16 Anakapalli Bypass, Visakhapatnam', lat: 17.6745, lng: 83.1052 }
    ],
    Mysore: [
      { name: 'Suburban Bus Stand', address: 'KSRTC Main Terminus, Mysore', lat: 12.3133, lng: 76.6572 },
      { name: 'Columbia Asia / Manipal', address: 'Ring Road Junction, Mysore', lat: 12.3452, lng: 76.6634 },
      { name: 'Hinkal Flyover', address: 'Hunsur Road Outer Ring Road, Mysore', lat: 12.3168, lng: 76.6122 },
      { name: 'Infosys Gate Hebbal', address: 'Hebbal Industrial Area, Mysore', lat: 12.3612, lng: 76.5973 },
      { name: 'Bannimantap Bus Bay', address: 'Bangalore-Mysore Hwy, Mysore', lat: 12.3270, lng: 76.6540 },
      { name: 'JSS Medical College', address: 'Sri Shivarathreeshwara Nagara, Mysore', lat: 12.3422, lng: 76.6549 }
    ]
  };

  function formatTimeOffset(startHour, startMin, addMins) {
    const total = (startHour * 60 + startMin + addMins) % (24 * 60);
    const hh = String(Math.floor(total / 60)).padStart(2, '0');
    const mm = String(total % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function getCityPoints(cityName, startHour = 21, startMin = 0, stepMin = 20) {
    const key = Object.keys(CITY_STOPS).find((k) => k.toLowerCase() === String(cityName).trim().toLowerCase());
    const baseList = key
      ? CITY_STOPS[key]
      : [
          { name: `${cityName} Central Bus Stand`, address: `Main Terminus, ${cityName}`, lat: 12.97, lng: 77.59 },
          { name: `${cityName} City Center`, address: `Station Road, ${cityName}`, lat: 12.98, lng: 77.60 },
          { name: `${cityName} Ring Road`, address: `Outer Ring Highway, ${cityName}`, lat: 13.00, lng: 77.61 },
          { name: `${cityName} Metro Hub`, address: `Express Metro Bay, ${cityName}`, lat: 13.01, lng: 77.62 },
          { name: `${cityName} Bypass Toll`, address: `NH Express Toll Bay, ${cityName}`, lat: 13.03, lng: 77.64 },
          { name: `${cityName} Airport Link`, address: `Airport Highway Exit, ${cityName}`, lat: 13.05, lng: 77.66 }
        ];
    return baseList.map((pt, idx) => ({
      name: pt.name,
      time: formatTimeOffset(startHour, startMin, idx * stepMin),
      address: pt.address,
      lat: pt.lat,
      lng: pt.lng
    }));
  }

  function buildSeats(layoutType, basePrice, seedOffset = 0) {
    const seats = [];
    if (layoutType === 'Sleeper') {
      ['lower', 'upper'].forEach((deck) => {
        const prefix = deck === 'lower' ? 'L' : 'U';
        for (let i = 1; i <= 15; i++) {
          const isBooked = (i + seedOffset + (deck === 'upper' ? 2 : 0)) % 5 === 0;
          const genderLock = i % 7 === 0 ? 'female' : i % 8 === 0 ? 'male' : 'any';
          seats.push({
            id: `${prefix}${i}`,
            deck,
            type: 'sleeper',
            price: deck === 'lower' ? basePrice + 100 : basePrice,
            booked: isBooked,
            genderLock,
            bookedByGender: isBooked ? (i % 2 === 0 ? 'female' : 'male') : null
          });
        }
      });
    } else {
      for (let i = 1; i <= 36; i++) {
        const isBooked = (i + seedOffset) % 4 === 0;
        const genderLock = i % 9 === 0 ? 'female' : i % 10 === 0 ? 'male' : 'any';
        seats.push({
          id: `S${i}`,
          deck: 'lower',
          type: 'seater',
          price: i <= 8 ? basePrice + 50 : basePrice,
          booked: isBooked,
          genderLock,
          bookedByGender: isBooked ? (i % 2 === 0 ? 'female' : 'male') : null
        });
      }
    }
    return seats;
  }

  const todayStr = new Date().toISOString().split('T')[0];

  const DEFAULT_DATA = {
    settings: {
      siteName: 'SwiftBus',
      tagline: 'India & Global Express Bus Ticketing',
      convenienceFeePercent: 4,
      gstPercent: 5,
      defaultCurrency: 'INR',
      supportEmail: 'support@swiftbus.example',
      supportPhone: '+91 80 4567 8900',
      maintenanceMode: false,
      permissions: {
        allowGuestCheckout: true,
        allowPartialCancellation: true,
        enableLiveTracking: true
      }
    },
    cities: [
      { name: 'Bangalore', state: 'Karnataka', code: 'BLR' },
      { name: 'Hyderabad', state: 'Telangana', code: 'HYD' },
      { name: 'Mumbai', state: 'Maharashtra', code: 'BOM' },
      { name: 'Pune', state: 'Maharashtra', code: 'PNQ' },
      { name: 'Chennai', state: 'Tamil Nadu', code: 'MAA' },
      { name: 'Delhi', state: 'Delhi NCR', code: 'DEL' },
      { name: 'Jaipur', state: 'Rajasthan', code: 'JAI' },
      { name: 'Goa', state: 'Goa', code: 'GOI' },
      { name: 'Ahmedabad', state: 'Gujarat', code: 'AMD' },
      { name: 'Kochi', state: 'Kerala', code: 'COK' },
      { name: 'Kolkata', state: 'West Bengal', code: 'CCU' },
      { name: 'Chandigarh', state: 'Chandigarh', code: 'IXC' },
      { name: 'Lucknow', state: 'Uttar Pradesh', code: 'LKO' },
      { name: 'Indore', state: 'Madhya Pradesh', code: 'IDR' },
      { name: 'Surat', state: 'Gujarat', code: 'STV' },
      { name: 'Nagpur', state: 'Maharashtra', code: 'NAG' },
      { name: 'Udaipur', state: 'Rajasthan', code: 'UDR' },
      { name: 'Coimbatore', state: 'Tamil Nadu', code: 'CJB' },
      { name: 'Visakhapatnam', state: 'Andhra Pradesh', code: 'VTZ' },
      { name: 'Mysore', state: 'Karnataka', code: 'MYQ' }
    ],
    operators: [
      { id: 'op1', name: 'Orange Tours & Travels', rating: 4.7, fleetSize: 145, phone: '+91 98480 11223', verified: true },
      { id: 'op2', name: 'IntrCity SmartBus', rating: 4.8, fleetSize: 230, phone: '+91 99001 44556', verified: true },
      { id: 'op3', name: 'VRL Travels', rating: 4.5, fleetSize: 380, phone: '+91 98450 77889', verified: true },
      { id: 'op4', name: 'Zingbus Express', rating: 4.6, fleetSize: 185, phone: '+91 97112 33445', verified: true },
      { id: 'op5', name: 'SRS Travels', rating: 4.2, fleetSize: 290, phone: '+91 98801 55667', verified: true },
      { id: 'op6', name: 'KPN Travels', rating: 4.3, fleetSize: 210, phone: '+91 98422 99001', verified: true },
      { id: 'op7', name: 'NueGo Electric Coach', rating: 4.9, fleetSize: 110, phone: '+91 98110 22334', verified: true },
      { id: 'op8', name: 'Parveen Travels', rating: 4.5, fleetSize: 175, phone: '+91 98400 33112', verified: true },
      { id: 'op9', name: 'Neeta Tours & Travels', rating: 4.4, fleetSize: 260, phone: '+91 98200 77441', verified: true },
      { id: 'op10', name: 'Chartered Bus', rating: 4.6, fleetSize: 130, phone: '+91 98260 55990', verified: true }
    ],
    routes: [
      {
        id: 'rt1', from: 'Bangalore', to: 'Hyderabad', distanceKm: 575, popular: true, basePrice: 680,
        boardingPoints: getCityPoints('Bangalore', 20, 45, 20),
        droppingPoints: getCityPoints('Hyderabad', 5, 15, 20)
      },
      {
        id: 'rt2', from: 'Mumbai', to: 'Pune', distanceKm: 150, popular: true, basePrice: 449,
        boardingPoints: getCityPoints('Mumbai', 6, 15, 18),
        droppingPoints: getCityPoints('Pune', 9, 45, 18)
      },
      {
        id: 'rt3', from: 'Delhi', to: 'Jaipur', distanceKm: 280, popular: true, basePrice: 599,
        boardingPoints: getCityPoints('Delhi', 6, 15, 20),
        droppingPoints: getCityPoints('Jaipur', 11, 30, 15)
      },
      {
        id: 'rt4', from: 'Bangalore', to: 'Goa', distanceKm: 560, popular: true, basePrice: 1150,
        boardingPoints: getCityPoints('Bangalore', 19, 45, 20),
        droppingPoints: getCityPoints('Goa', 7, 15, 20)
      },
      {
        id: 'rt5', from: 'Chennai', to: 'Bangalore', distanceKm: 345, popular: true, basePrice: 649,
        boardingPoints: getCityPoints('Chennai', 21, 30, 20),
        droppingPoints: getCityPoints('Bangalore', 4, 30, 18)
      },
      {
        id: 'rt6', from: 'Hyderabad', to: 'Bangalore', distanceKm: 575, popular: true, basePrice: 799,
        boardingPoints: getCityPoints('Hyderabad', 20, 30, 20),
        droppingPoints: getCityPoints('Bangalore', 5, 30, 18)
      },
      {
        id: 'rt7', from: 'Mumbai', to: 'Goa', distanceKm: 590, popular: true, basePrice: 1199,
        boardingPoints: getCityPoints('Mumbai', 19, 0, 20),
        droppingPoints: getCityPoints('Goa', 7, 0, 18)
      },
      {
        id: 'rt8', from: 'Ahmedabad', to: 'Mumbai', distanceKm: 525, popular: true, basePrice: 899,
        boardingPoints: getCityPoints('Ahmedabad', 20, 45, 18),
        droppingPoints: getCityPoints('Mumbai', 6, 0, 20)
      },
      {
        id: 'rt9', from: 'Delhi', to: 'Chandigarh', distanceKm: 245, popular: true, basePrice: 499,
        boardingPoints: getCityPoints('Delhi', 6, 45, 18),
        droppingPoints: getCityPoints('Chandigarh', 11, 15, 15)
      },
      {
        id: 'rt10', from: 'Bangalore', to: 'Kochi', distanceKm: 550, popular: false, basePrice: 1099,
        boardingPoints: getCityPoints('Bangalore', 20, 0, 20),
        droppingPoints: getCityPoints('Kochi', 6, 15, 18)
      },
      {
        id: 'rt11', from: 'Pune', to: 'Nagpur', distanceKm: 705, popular: false, basePrice: 1350,
        boardingPoints: getCityPoints('Pune', 18, 15, 20),
        droppingPoints: getCityPoints('Nagpur', 7, 45, 18)
      },
      {
        id: 'rt12', from: 'Jaipur', to: 'Udaipur', distanceKm: 395, popular: false, basePrice: 749,
        boardingPoints: getCityPoints('Jaipur', 21, 30, 18),
        droppingPoints: getCityPoints('Udaipur', 5, 30, 15)
      }
    ],
    buses: [
      // Route 1: Bangalore -> Hyderabad (5 diverse buses across times, types & prices)
      {
        id: 'bus101', routeId: 'rt1', operatorId: 'op2',
        name: 'IntrCity Volvo 9600 Multi-Axle', busNumber: 'KA-01-AB-9600',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '21:15', arrivalTime: '06:45', duration: '09h 30m',
        price: 1199, rating: 4.8, reviewCount: 412, liveTracking: true,
        amenities: ['WiFi', 'Water Bottle', 'Charging Point', 'Blanket', 'Washroom', 'CCTV'],
        seats: buildSeats('Sleeper', 1199, 1)
      },
      {
        id: 'bus102', routeId: 'rt1', operatorId: 'op1',
        name: 'Orange Scania AC Sleeper', busNumber: 'TS-09-UB-4521',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '22:00', arrivalTime: '07:15', duration: '09h 15m',
        price: 1050, rating: 4.6, reviewCount: 289, liveTracking: true,
        amenities: ['Charging Point', 'Blanket', 'Reading Light', 'GPS'],
        seats: buildSeats('Sleeper', 1050, 3)
      },
      {
        id: 'bus103', routeId: 'rt1', operatorId: 'op3',
        name: 'VRL Non-AC Seater Express', busNumber: 'KA-25-F-8890',
        ac: false, primo: false, layoutType: 'Seater',
        departureTime: '19:30', arrivalTime: '05:30', duration: '10h 00m',
        price: 680, rating: 4.2, reviewCount: 175, liveTracking: false,
        amenities: ['Charging Point', 'Emergency Exit'],
        seats: buildSeats('Seater', 680, 2)
      },
      {
        id: 'bus104', routeId: 'rt1', operatorId: 'op4',
        name: 'Zingbus Bharat Benz AC Seater', busNumber: 'KA-05-MN-2211',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '08:15', arrivalTime: '17:30', duration: '09h 15m',
        price: 890, rating: 4.7, reviewCount: 198, liveTracking: true,
        amenities: ['WiFi', 'Live Lounge', 'Water Bottle', 'Charging Point'],
        seats: buildSeats('Seater', 890, 4)
      },
      {
        id: 'bus105', routeId: 'rt1', operatorId: 'op7',
        name: 'NueGo Electric AC Lounge Coach', busNumber: 'KA-01-EV-7012',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '14:00', arrivalTime: '22:45', duration: '08h 45m',
        price: 949, rating: 4.9, reviewCount: 340, liveTracking: true,
        amenities: ['Zero Emission', 'WiFi', 'USB-C Fast Charge', 'CCTV'],
        seats: buildSeats('Seater', 949, 2)
      },

      // Route 2: Mumbai -> Pune (4 buses)
      {
        id: 'bus201', routeId: 'rt2', operatorId: 'op7',
        name: 'NueGo Electric AC Seater', busNumber: 'MH-12-EV-1102',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '07:00', arrivalTime: '10:30', duration: '03h 30m',
        price: 499, rating: 4.9, reviewCount: 520, liveTracking: true,
        amenities: ['Zero Emission', 'WiFi', 'Charging Point', 'Water Bottle'],
        seats: buildSeats('Seater', 499, 2)
      },
      {
        id: 'bus202', routeId: 'rt2', operatorId: 'op5',
        name: 'SRS AC Sleeper Coach', busNumber: 'MH-04-XY-7741',
        ac: true, primo: false, layoutType: 'Sleeper',
        departureTime: '14:30', arrivalTime: '18:15', duration: '03h 45m',
        price: 699, rating: 4.3, reviewCount: 140, liveTracking: true,
        amenities: ['Blanket', 'Charging Point'],
        seats: buildSeats('Sleeper', 699, 1)
      },
      {
        id: 'bus203', routeId: 'rt2', operatorId: 'op9',
        name: 'Neeta Volvo B11R Expressway', busNumber: 'MH-14-BT-5501',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '18:15', arrivalTime: '21:45', duration: '03h 30m',
        price: 549, rating: 4.5, reviewCount: 295, liveTracking: true,
        amenities: ['WiFi', 'Pushback Seats', 'Charging Point'],
        seats: buildSeats('Seater', 549, 3)
      },
      {
        id: 'bus204', routeId: 'rt2', operatorId: 'op4',
        name: 'Zingbus Non-AC Express Seater', busNumber: 'MH-12-GH-3309',
        ac: false, primo: false, layoutType: 'Seater',
        departureTime: '22:00', arrivalTime: '01:30', duration: '03h 30m',
        price: 449, rating: 4.1, reviewCount: 88, liveTracking: false,
        amenities: ['Charging Point', 'Reading Lamp'],
        seats: buildSeats('Seater', 449, 1)
      },

      // Route 3: Delhi -> Jaipur (3 buses)
      {
        id: 'bus301', routeId: 'rt3', operatorId: 'op2',
        name: 'IntrCity SmartBus Volvo AC', busNumber: 'DL-1P-C-4490',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '06:30', arrivalTime: '12:00', duration: '05h 30m',
        price: 749, rating: 4.9, reviewCount: 610, liveTracking: true,
        amenities: ['Washroom', 'WiFi', 'Water Bottle', 'Captain Service'],
        seats: buildSeats('Seater', 749, 3)
      },
      {
        id: 'bus302', routeId: 'rt3', operatorId: 'op7',
        name: 'NueGo Electric AC Intercity', busNumber: 'DL-51-EV-9021',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '13:30', arrivalTime: '18:45', duration: '05h 15m',
        price: 699, rating: 4.8, reviewCount: 312, liveTracking: true,
        amenities: ['Zero Emission', 'WiFi', 'USB Charging'],
        seats: buildSeats('Seater', 699, 2)
      },
      {
        id: 'bus303', routeId: 'rt3', operatorId: 'op10',
        name: 'Chartered Pink City Sleeper', busNumber: 'RJ-14-PC-1199',
        ac: true, primo: false, layoutType: 'Sleeper',
        departureTime: '22:30', arrivalTime: '04:15', duration: '05h 45m',
        price: 899, rating: 4.5, reviewCount: 164, liveTracking: true,
        amenities: ['Blanket', 'Charging Point', 'CCTV'],
        seats: buildSeats('Sleeper', 899, 4)
      },

      // Route 4: Bangalore -> Goa (2 buses)
      {
        id: 'bus401', routeId: 'rt4', operatorId: 'op3',
        name: 'VRL Coastal AC Sleeper', busNumber: 'KA-01-G-3322',
        ac: true, primo: false, layoutType: 'Sleeper',
        departureTime: '20:30', arrivalTime: '08:15', duration: '11h 45m',
        price: 1299, rating: 4.6, reviewCount: 310, liveTracking: true,
        amenities: ['Blanket', 'Charging Point', 'Reading Lamp'],
        seats: buildSeats('Sleeper', 1299, 2)
      },
      {
        id: 'bus402', routeId: 'rt4', operatorId: 'op2',
        name: 'IntrCity Beach Express Volvo', busNumber: 'KA-01-IN-8844',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '21:15', arrivalTime: '08:30', duration: '11h 15m',
        price: 1599, rating: 4.8, reviewCount: 278, liveTracking: true,
        amenities: ['Washroom', 'WiFi', 'Blanket', 'Water Bottle'],
        seats: buildSeats('Sleeper', 1599, 3)
      },

      // Route 5: Chennai -> Bangalore (2 buses)
      {
        id: 'bus501', routeId: 'rt5', operatorId: 'op6',
        name: 'KPN Multi-Axle AC Sleeper', busNumber: 'TN-01-N-5544',
        ac: true, primo: false, layoutType: 'Sleeper',
        departureTime: '22:00', arrivalTime: '05:15', duration: '07h 15m',
        price: 899, rating: 4.4, reviewCount: 245, liveTracking: true,
        amenities: ['Charging Point', 'Water Bottle', 'CCTV'],
        seats: buildSeats('Sleeper', 899, 1)
      },
      {
        id: 'bus502', routeId: 'rt5', operatorId: 'op8',
        name: 'Parveen Mercedes Benz AC Seater', busNumber: 'TN-09-PR-2090',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '07:30', arrivalTime: '14:00', duration: '06h 30m',
        price: 749, rating: 4.7, reviewCount: 318, liveTracking: true,
        amenities: ['WiFi', 'Snacks', 'Charging Point', 'Live GPS'],
        seats: buildSeats('Seater', 749, 2)
      },

      // Route 6: Hyderabad -> Bangalore (2 buses)
      {
        id: 'bus601', routeId: 'rt6', operatorId: 'op1',
        name: 'Orange Volvo 9600 AC Sleeper', busNumber: 'TS-09-OR-8812',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '21:00', arrivalTime: '06:30', duration: '09h 30m',
        price: 1149, rating: 4.7, reviewCount: 365, liveTracking: true,
        amenities: ['WiFi', 'Blanket', 'Charging Point', 'CCTV'],
        seats: buildSeats('Sleeper', 1149, 2)
      },
      {
        id: 'bus602', routeId: 'rt6', operatorId: 'op3',
        name: 'VRL AC Seater Express', busNumber: 'KA-25-VR-1900',
        ac: true, primo: false, layoutType: 'Seater',
        departureTime: '22:15', arrivalTime: '07:30', duration: '09h 15m',
        price: 799, rating: 4.4, reviewCount: 190, liveTracking: true,
        amenities: ['Charging Point', 'Reading Lamp'],
        seats: buildSeats('Seater', 799, 1)
      },

      // Route 7: Mumbai -> Goa (2 buses)
      {
        id: 'bus701', routeId: 'rt7', operatorId: 'op9',
        name: 'Neeta Konkan Luxury AC Sleeper', busNumber: 'MH-04-NT-6621',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '19:30', arrivalTime: '07:45', duration: '12h 15m',
        price: 1399, rating: 4.6, reviewCount: 410, liveTracking: true,
        amenities: ['Blanket', 'Charging Point', 'WiFi', 'CCTV'],
        seats: buildSeats('Sleeper', 1399, 3)
      },
      {
        id: 'bus702', routeId: 'rt7', operatorId: 'op4',
        name: 'Zingbus Coastal AC Sleeper', busNumber: 'MH-02-ZB-4410',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '20:30', arrivalTime: '08:30', duration: '12h 00m',
        price: 1249, rating: 4.7, reviewCount: 230, liveTracking: true,
        amenities: ['WiFi', 'Water Bottle', 'Blanket'],
        seats: buildSeats('Sleeper', 1249, 1)
      },

      // Route 8: Ahmedabad -> Mumbai (1 bus)
      {
        id: 'bus801', routeId: 'rt8', operatorId: 'op10',
        name: 'Chartered Western AC Sleeper', busNumber: 'GJ-01-CB-7788',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '21:15', arrivalTime: '07:05', duration: '09h 50m',
        price: 999, rating: 4.6, reviewCount: 275, liveTracking: true,
        amenities: ['WiFi', 'Blanket', 'Charging Point', 'Water Bottle'],
        seats: buildSeats('Sleeper', 999, 2)
      },

      // Route 9: Delhi -> Chandigarh (1 bus)
      {
        id: 'bus901', routeId: 'rt9', operatorId: 'op7',
        name: 'NueGo Electric Express AC', busNumber: 'DL-1P-EV-3100',
        ac: true, primo: true, layoutType: 'Seater',
        departureTime: '07:00', arrivalTime: '11:50', duration: '04h 50m',
        price: 549, rating: 4.9, reviewCount: 490, liveTracking: true,
        amenities: ['Zero Emission', 'WiFi', 'USB Charging', 'Water Bottle'],
        seats: buildSeats('Seater', 549, 1)
      },

      // Route 10: Bangalore -> Kochi (1 bus)
      {
        id: 'bus1001', routeId: 'rt10', operatorId: 'op8',
        name: 'Parveen Scania Multi-Axle Sleeper', busNumber: 'KL-07-PR-9001',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '20:45', arrivalTime: '07:15', duration: '10h 30m',
        price: 1299, rating: 4.8, reviewCount: 334, liveTracking: true,
        amenities: ['WiFi', 'Blanket', 'Washroom', 'Charging Point'],
        seats: buildSeats('Sleeper', 1299, 3)
      },

      // Route 11: Pune -> Nagpur (1 bus)
      {
        id: 'bus1101', routeId: 'rt11', operatorId: 'op3',
        name: 'VRL Vidarbha Volvo AC Sleeper', busNumber: 'MH-12-VR-5599',
        ac: true, primo: false, layoutType: 'Sleeper',
        departureTime: '18:30', arrivalTime: '08:30', duration: '14h 00m',
        price: 1450, rating: 4.5, reviewCount: 205, liveTracking: true,
        amenities: ['Blanket', 'Charging Point', 'Reading Lamp'],
        seats: buildSeats('Sleeper', 1450, 2)
      },

      // Route 12: Jaipur -> Udaipur (1 bus)
      {
        id: 'bus1201', routeId: 'rt12', operatorId: 'op4',
        name: 'Zingbus Mewar AC Sleeper', busNumber: 'RJ-14-ZB-8210',
        ac: true, primo: true, layoutType: 'Sleeper',
        departureTime: '22:00', arrivalTime: '06:00', duration: '08h 00m',
        price: 849, rating: 4.7, reviewCount: 178, liveTracking: true,
        amenities: ['WiFi', 'Blanket', 'Charging Point'],
        seats: buildSeats('Sleeper', 849, 2)
      }
    ],
    coupons: [
      {
        id: 'cp1', code: 'FIRST100', title: 'First Booking Flat Discount', category: 'First Booking',
        discountType: 'flat', discountValue: 100, minFare: 400, maxDiscount: 100, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #d84e55, #9f1239)',
        description: 'Save flat ₹100 on your very first bus ticket booking.'
      },
      {
        id: 'cp2', code: 'FESTIVE20', title: 'Festival Holiday 20% Off', category: 'Festival',
        discountType: 'percent', discountValue: 20, minFare: 600, maxDiscount: 300, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #f59e0b, #b45309)',
        description: 'Get 20% instant discount up to ₹300 on festive routes.'
      },
      {
        id: 'cp3', code: 'CASHBACK15', title: 'Smart Wallet Cashback', category: 'Cashback',
        discountType: 'percent', discountValue: 15, minFare: 500, maxDiscount: 200, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #2563eb, #1e3a8a)',
        description: '15% cashback up to ₹200 credited to your SwiftBus wallet.'
      },
      {
        id: 'cp4', code: 'REFER50', title: 'Refer & Earn Bonus', category: 'Referral',
        discountType: 'flat', discountValue: 150, minFare: 500, maxDiscount: 150, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #059669, #064e3b)',
        description: 'Invite a friend and unlock ₹150 off on intercity sleepers.'
      },
      {
        id: 'cp5', code: 'PRIMO200', title: 'Primo Luxury Volvo Deal', category: 'Festival',
        discountType: 'flat', discountValue: 200, minFare: 1000, maxDiscount: 200, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
        description: 'Flat ₹200 off on Primo top-rated Volvo & Scania sleeper coaches.'
      },
      {
        id: 'cp6', code: 'WEEKEND15', title: 'Weekend Getaway 15% Off', category: 'Festival',
        discountType: 'percent', discountValue: 15, minFare: 450, maxDiscount: 250, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
        description: 'Save 15% up to ₹250 on Goa, Pune, Jaipur, and Kochi routes.'
      },
      {
        id: 'cp7', code: 'NUEGOEV', title: 'Green Electric Coach Bonus', category: 'Cashback',
        discountType: 'flat', discountValue: 75, minFare: 350, maxDiscount: 75, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #10b981, #047857)',
        description: 'Zero-emission travel reward: flat ₹75 off on EV coaches.'
      },
      {
        id: 'cp8', code: 'STUDENT10', title: 'Student Saver Offer', category: 'First Booking',
        discountType: 'percent', discountValue: 10, minFare: 300, maxDiscount: 150, expiry: '2026-12-31',
        active: true, gradient: 'linear-gradient(135deg, #db2777, #831843)',
        description: 'Extra 10% savings for campus & hostel travelers.'
      }
    ],
    banners: [
      {
        id: 'bn1', badge: 'PRIMO VERIFIED COACHES',
        title: 'Save up to 20% on AC Sleeper Coaches',
        subtitle: 'Use code FESTIVE20 at checkout. Zero hidden charges, 10-min seat lock & instant QR e-tickets.',
        ctaText: 'Grab Offer', ctaLink: '/offers/', active: true
      },
      {
        id: 'bn2', badge: 'ROUND-TRIP SAVER',
        title: 'Book Onward + Return Together & Save 10%',
        subtitle: 'Lock both legs in one checkout with instant rescheduling and live GPS tracking.',
        ctaText: 'Book Round-Trip', ctaLink: '/search/', active: true
      },
      {
        id: 'bn3', badge: 'GROUP CHARTER & BUS HIRE',
        title: 'Rent 12 to 45 Seater Luxury Coaches',
        subtitle: 'Instant price quotes for corporate trips, weddings, and family tours.',
        ctaText: 'Get Hire Quote', ctaLink: '/hire/', active: true
      },
      {
        id: 'bn4', badge: 'GO GREEN ELECTRIC BUSES',
        title: 'Silent, Zero-Emission NueGo Coaches Now Live',
        subtitle: 'Use code NUEGOEV for ₹75 off on Mumbai-Pune, Delhi-Jaipur & Bangalore-Hyderabad.',
        ctaText: 'Explore EV Buses', ctaLink: '/search/', active: true
      }
    ],
    reviews: [
      { id: 'rv1', busId: 'bus101', userName: 'Ananya Sharma', rating: 5, comment: 'Spotless Volvo 9600! Punctual departure from Majestic and smooth overnight ride.', date: '2026-11-18', status: 'approved' },
      { id: 'rv2', busId: 'bus101', userName: 'Rahul Verma', rating: 4, comment: 'Comfortable sleeper berths and working WiFi throughout the journey.', date: '2026-11-22', status: 'approved' },
      { id: 'rv3', busId: 'bus201', userName: 'Sneha Kulkarni', rating: 5, comment: 'Electric bus was super quiet. Reached Pune right on time!', date: '2026-11-25', status: 'approved' },
      { id: 'rv4', busId: 'bus301', userName: 'Vikram Singh', rating: 5, comment: 'Clean onboard washroom and polite bus captain.', date: '2026-11-27', status: 'approved' },
      { id: 'rv5', busId: 'bus102', userName: 'Karthik Reddy', rating: 5, comment: 'Orange Scania AC cooling was perfect and charging ports worked at every berth.', date: '2026-11-26', status: 'approved' },
      { id: 'rv6', busId: 'bus402', userName: 'Meera Nair', rating: 5, comment: 'Best weekend trip to Goa! Live GPS tracking link helped my family track arrival.', date: '2026-11-24', status: 'approved' },
      { id: 'rv7', busId: 'bus502', userName: 'Arjun Subramanian', rating: 4, comment: 'Parveen Mercedes Benz legroom is unmatched for daytime travel.', date: '2026-11-20', status: 'approved' },
      { id: 'rv8', busId: 'bus701', userName: 'Siddharth Joshi', rating: 5, comment: 'Neeta Konkan sleeper was super clean with fresh blankets.', date: '2026-11-19', status: 'approved' },
      { id: 'rv9', busId: 'bus901', userName: 'Pooja Malhotra', rating: 5, comment: 'Zero engine noise on NueGo EV to Chandigarh. Arrived 10 mins early!', date: '2026-11-28', status: 'approved' },
      { id: 'rv10', busId: 'bus1001', userName: 'Nikhil Menon', rating: 5, comment: 'Comfortable Kochi ride with clean washroom and friendly crew.', date: '2026-11-23', status: 'approved' },
      { id: 'rv11', busId: 'bus103', userName: 'Suresh Gowda', rating: 4, comment: 'Great budget option for last-minute travel.', date: '2026-11-15', status: 'approved' },
      { id: 'rv12', busId: 'bus1201', userName: 'Aditi Rathore', rating: 5, comment: 'Smooth highway drive from Jaipur to Udaipur, highly recommended.', date: '2026-11-27', status: 'approved' }
    ],
    faqs: [
      { q: 'How do I get my bus ticket after booking?', a: 'Immediately after payment, your unique PNR and E-Ticket with a scannable QR code are generated. You can download it as PDF, print it, download a GST Tax Invoice, add to your Calendar (.ics), or send it via Email, SMS, or WhatsApp.' },
      { q: 'Can I book a Round-Trip or reschedule my journey date?', a: 'Yes! Toggle Round-Trip in the search bar to book onward and return buses together for a 10% saver discount. You can also reschedule any Upcoming booking from My Bookings.' },
      { q: 'Can I select Ladies or Gents specific seats?', a: 'Yes! On the interactive seat map, pink seats are reserved for female passengers and blue seats for male passengers, alongside general seats for anyone.' },
      { q: 'What is the cancellation and refund policy?', a: 'You can cancel full or individual passenger seats from My Bookings. Cancellations made 24+ hours before departure get 85% refund (100% with Free Reschedule/Zero-Cancel add-on).' },
      { q: 'Can I hire an entire bus for a wedding or corporate event?', a: 'Yes! Visit the Bus Hire page in the top navigation to calculate instant charter quotes for 12-Seater Tempo Travellers, 20-Seater Mini Buses, 32-Seater Executive Coaches, and 45-Seater Volvos.' },
      { q: 'What happens during the 10-minute seat hold timer?', a: 'Once you expand a bus and pick seats, SwiftBus holds your selection for 10 minutes so another traveler cannot book them while you enter passenger details.' },
      { q: 'How do I use my SwiftBus Wallet cashback?', a: 'On the Checkout modal, simply tick "Use SwiftBus Wallet" to automatically deduct your available cashback balance from the final payable amount.' },
      { q: 'Can regular passengers access the Admin Console?', a: 'No. Customer accounts are strictly for searching, booking, tracking, and managing trips. The Staff Admin Portal is restricted to authorized operations personnel.' }
    ],
    users: [
      {
        id: 'usr1', role: 'customer', name: 'Aarav Mehta', email: 'aarav@example.com', mobile: '9876543210', password: 'password123',
        gender: 'male', dob: '1996-05-14', walletBalance: 350, blocked: false,
        notifications: { email: true, sms: true, whatsapp: true },
        savedPassengers: [
          { id: 'sp1', name: 'Aarav Mehta', age: 30, gender: 'male' },
          { id: 'sp2', name: 'Priya Mehta', age: 28, gender: 'female' },
          { id: 'sp3', name: 'Kabir Mehta', age: 62, gender: 'male' }
        ],
        savedRoutes: [
          { from: 'Bangalore', to: 'Hyderabad' },
          { from: 'Mumbai', to: 'Pune' },
          { from: 'Bangalore', to: 'Goa' }
        ]
      },
      {
        id: 'usr2', role: 'customer', name: 'Sneha Kulkarni', email: 'sneha@example.com', mobile: '9822011445', password: 'password123',
        gender: 'female', dob: '1998-09-21', walletBalance: 180, blocked: false,
        notifications: { email: true, sms: false, whatsapp: true },
        savedPassengers: [{ id: 'sp4', name: 'Sneha Kulkarni', age: 28, gender: 'female' }],
        savedRoutes: [{ from: 'Mumbai', to: 'Pune' }]
      },
      {
        id: 'usr3', role: 'customer', name: 'Rohan Verma', email: 'rohan@example.com', mobile: '9810455678', password: 'password123',
        gender: 'male', dob: '1993-02-11', walletBalance: 500, blocked: false,
        notifications: { email: true, sms: true, whatsapp: false },
        savedPassengers: [{ id: 'sp5', name: 'Rohan Verma', age: 33, gender: 'male' }],
        savedRoutes: [{ from: 'Delhi', to: 'Jaipur' }]
      },
      {
        id: 'usr4', role: 'customer', name: 'Divya Nair', email: 'divya@example.com', mobile: '9847123456', password: 'password123',
        gender: 'female', dob: '1995-11-03', walletBalance: 90, blocked: false,
        notifications: { email: true, sms: true, whatsapp: true },
        savedPassengers: [{ id: 'sp6', name: 'Divya Nair', age: 31, gender: 'female' }],
        savedRoutes: [{ from: 'Bangalore', to: 'Kochi' }]
      }
    ],
    adminAccounts: [
      { id: 'adm1', name: 'Vikram Rao', email: 'admin@swiftbus.example', password: 'Admin@2026', role: 'Super Admin' },
      { id: 'adm2', name: 'Neha Kapoor', email: 'ops@swiftbus.example', password: 'Ops@2026', role: 'Operations Manager' }
    ],
    currentUserId: null,
    bookings: [
      {
        pnr: 'SB20269104', userId: 'usr1', busId: 'bus101', operatorName: 'IntrCity SmartBus',
        busName: 'IntrCity Volvo 9600 Multi-Axle', busType: 'AC Sleeper',
        from: 'Bangalore', to: 'Hyderabad', journeyDate: '2026-12-05', departureTime: '21:15', arrivalTime: '06:45',
        boardingPoint: { name: 'Majestic Bus Stand', time: '21:15', address: 'Platform 4, Kempegowda Bus Station, Bangalore', lat: 12.9767, lng: 77.5713 },
        droppingPoint: { name: 'Gachibowli Circle', time: '06:00', address: 'ORR Exit 19, Gachibowli, Hyderabad', lat: 17.4401, lng: 78.3489 },
        passengers: [
          { name: 'Aarav Mehta', age: 30, gender: 'male', seatId: 'L1', fare: 1299, status: 'Confirmed' },
          { name: 'Priya Mehta', age: 28, gender: 'female', seatId: 'L2', fare: 1299, status: 'Confirmed' }
        ],
        contact: { mobile: '9876543210', email: 'aarav@example.com', emergency: '9811122334' },
        gstDetails: { gstin: '29ABCDE1234F1Z5', company: 'Mehta Tech Labs' },
        tripInsurance: true, freeReschedule: false, walletUsed: 0,
        pricing: { baseFare: 2598, convenienceFee: 104, gst: 130, addons: 38, discount: 100, couponCode: 'FIRST100', totalPaid: 2770 },
        paymentMethod: 'UPI (aarav@okicici)', paymentStatus: 'Success', transactionId: 'TXN88412093',
        status: 'Upcoming', createdAt: '2026-11-29T10:30:00Z', refunds: []
      },
      {
        pnr: 'SB20269488', userId: 'usr1', busId: 'bus402', operatorName: 'IntrCity SmartBus',
        busName: 'IntrCity Beach Express Volvo', busType: 'AC Sleeper',
        from: 'Bangalore', to: 'Goa', journeyDate: '2026-12-12', departureTime: '21:15', arrivalTime: '08:30',
        boardingPoint: { name: 'Anand Rao Circle', time: '20:30', address: 'Race Course Road, Bangalore', lat: 12.9791, lng: 77.5795 },
        droppingPoint: { name: 'Panjim Bus Stand', time: '08:15', address: 'Patto Centre, Panaji, Goa', lat: 15.4955, lng: 73.8336 },
        passengers: [
          { name: 'Aarav Mehta', age: 30, gender: 'male', seatId: 'U3', fare: 1599, status: 'Confirmed' }
        ],
        contact: { mobile: '9876543210', email: 'aarav@example.com', emergency: '9811122334' },
        gstDetails: { gstin: '', company: '' },
        tripInsurance: true, freeReschedule: true, walletUsed: 0,
        pricing: { baseFare: 1599, convenienceFee: 64, gst: 80, addons: 68, discount: 200, couponCode: 'PRIMO200', totalPaid: 1611 },
        paymentMethod: 'UPI (aarav@okicici)', paymentStatus: 'Success', transactionId: 'TXN89400122',
        status: 'Upcoming', createdAt: '2026-11-30T09:15:00Z', refunds: []
      },
      {
        pnr: 'SB20267712', userId: 'usr1', busId: 'bus201', operatorName: 'NueGo Electric Coach',
        busName: 'NueGo Electric AC Seater', busType: 'AC Seater',
        from: 'Mumbai', to: 'Pune', journeyDate: '2026-11-10', departureTime: '07:00', arrivalTime: '10:30',
        boardingPoint: { name: 'Dadar East TT', time: '07:00', address: 'Near Swami Narayan Temple, Dadar East', lat: 19.0178, lng: 72.8478 },
        droppingPoint: { name: 'Shivajinagar', time: '10:30', address: 'Sangamwadi Parking No. 2, Pune', lat: 18.5314, lng: 73.8446 },
        passengers: [
          { name: 'Aarav Mehta', age: 30, gender: 'male', seatId: 'S5', fare: 549, status: 'Confirmed' }
        ],
        contact: { mobile: '9876543210', email: 'aarav@example.com', emergency: '9811122334' },
        gstDetails: { gstin: '', company: '' },
        tripInsurance: false, freeReschedule: false, walletUsed: 0,
        pricing: { baseFare: 549, convenienceFee: 22, gst: 27, addons: 0, discount: 0, couponCode: '', totalPaid: 598 },
        paymentMethod: 'Credit Card (**** 4242)', paymentStatus: 'Success', transactionId: 'TXN77120941',
        status: 'Completed', createdAt: '2026-11-05T14:15:00Z', refunds: []
      },
      {
        pnr: 'SB20266520', userId: 'usr2', busId: 'bus301', operatorName: 'IntrCity SmartBus',
        busName: 'IntrCity SmartBus Volvo AC', busType: 'AC Seater',
        from: 'Delhi', to: 'Jaipur', journeyDate: '2026-11-22', departureTime: '06:30', arrivalTime: '12:00',
        boardingPoint: { name: 'Kashmere Gate ISBT', time: '06:30', address: 'Gate 2, Maharana Pratap ISBT, Delhi', lat: 28.6675, lng: 77.2282 },
        droppingPoint: { name: 'Sindhi Camp ISBT', time: '12:15', address: 'Station Road, Sindhi Camp, Jaipur', lat: 26.9225, lng: 75.7972 },
        passengers: [
          { name: 'Sneha Kulkarni', age: 28, gender: 'female', seatId: 'S11', fare: 749, status: 'Confirmed' },
          { name: 'Riya Deshmukh', age: 27, gender: 'female', seatId: 'S12', fare: 749, status: 'Confirmed' }
        ],
        contact: { mobile: '9822011445', email: 'sneha@example.com', emergency: '' },
        gstDetails: { gstin: '', company: '' },
        tripInsurance: true, freeReschedule: false, walletUsed: 0,
        pricing: { baseFare: 1498, convenienceFee: 60, gst: 75, addons: 38, discount: 150, couponCode: 'REFER50', totalPaid: 1521 },
        paymentMethod: 'NetBanking (HDFC)', paymentStatus: 'Success', transactionId: 'TXN66520110',
        status: 'Completed', createdAt: '2026-11-18T11:20:00Z', refunds: []
      },
      {
        pnr: 'SB20265801', userId: 'usr1', busId: 'bus501', operatorName: 'KPN Travels',
        busName: 'KPN Multi-Axle AC Sleeper', busType: 'AC Sleeper',
        from: 'Chennai', to: 'Bangalore', journeyDate: '2026-11-02', departureTime: '22:00', arrivalTime: '05:15',
        boardingPoint: { name: 'Koyambedu CMBT', time: '22:00', address: 'Omni Bus Terminus, Koyambedu, Chennai', lat: 13.0694, lng: 80.2054 },
        droppingPoint: { name: 'Majestic Bus Stand', time: '05:15', address: 'Kempegowda Bus Station, Bangalore', lat: 12.9767, lng: 77.5713 },
        passengers: [
          { name: 'Aarav Mehta', age: 30, gender: 'male', seatId: 'U6', fare: 899, status: 'Cancelled' }
        ],
        contact: { mobile: '9876543210', email: 'aarav@example.com', emergency: '' },
        gstDetails: { gstin: '', company: '' },
        tripInsurance: false, freeReschedule: false, walletUsed: 0,
        pricing: { baseFare: 899, convenienceFee: 36, gst: 45, addons: 0, discount: 0, couponCode: '', totalPaid: 980 },
        paymentMethod: 'UPI (aarav@okicici)', paymentStatus: 'Success', transactionId: 'TXN58019933',
        status: 'Cancelled', createdAt: '2026-10-30T16:40:00Z',
        refunds: [{ seats: ['U6'], chargeAmount: 135, refundAmount: 764, status: 'Processed', refundTxnId: 'RFND449012', date: '2026-11-01T08:15:00Z' }]
      },
      {
        pnr: 'SB20268310', userId: 'usr3', busId: 'bus801', operatorName: 'Chartered Bus',
        busName: 'Chartered Western AC Sleeper', busType: 'AC Sleeper',
        from: 'Ahmedabad', to: 'Mumbai', journeyDate: '2026-12-08', departureTime: '21:15', arrivalTime: '07:05',
        boardingPoint: { name: 'Paldi Bus Stand', time: '21:15', address: 'Paldi Cross Road, Ahmedabad', lat: 23.0124, lng: 72.5651 },
        droppingPoint: { name: 'Borivali East', time: '06:30', address: 'National Park Gate, Mumbai', lat: 19.2288, lng: 72.8634 },
        passengers: [
          { name: 'Rohan Verma', age: 33, gender: 'male', seatId: 'L4', fare: 1099, status: 'Confirmed' }
        ],
        contact: { mobile: '9810455678', email: 'rohan@example.com', emergency: '' },
        gstDetails: { gstin: '', company: '' },
        tripInsurance: true, freeReschedule: false, walletUsed: 0,
        pricing: { baseFare: 1099, convenienceFee: 44, gst: 55, addons: 19, discount: 100, couponCode: 'FIRST100', totalPaid: 1117 },
        paymentMethod: 'Credit Card (**** 8819)', paymentStatus: 'Success', transactionId: 'TXN83104455',
        status: 'Upcoming', createdAt: '2026-11-29T18:05:00Z', refunds: []
      }
    ],
    busHireQuotes: [
      {
        id: 'HIRE-9012', userId: 'usr1', contactName: 'Aarav Mehta', phone: '9876543210',
        from: 'Bangalore', to: 'Coorg', startDate: '2026-12-18', days: 3,
        vehicleType: '32-Seater Executive AC Coach', passengers: 28, estimatedCost: 42500,
        purpose: 'Corporate Offsite', status: 'Approved', createdAt: '2026-11-28T09:15:00Z'
      },
      {
        id: 'HIRE-9145', userId: 'usr1', contactName: 'Aarav Mehta', phone: '9876543210',
        from: 'Mumbai', to: 'Lonavala', startDate: '2026-12-26', days: 2,
        vehicleType: '20-Seater Mini Bus AC', passengers: 18, estimatedCost: 15800,
        purpose: 'Wedding / Family Event', status: 'Pending Review', createdAt: '2026-11-30T11:10:00Z'
      },
      {
        id: 'HIRE-8870', userId: 'usr3', contactName: 'Rohan Verma', phone: '9810455678',
        from: 'Delhi', to: 'Shimla', startDate: '2026-12-22', days: 4,
        vehicleType: '45-Seater Luxury Volvo Multi-Axle', passengers: 42, estimatedCost: 61200,
        purpose: 'Outstation Group Tour', status: 'Approved', createdAt: '2026-11-26T15:30:00Z'
      },
      {
        id: 'HIRE-8711', userId: 'usr4', contactName: 'Divya Nair', phone: '9847123456',
        from: 'Kochi', to: 'Munnar', startDate: '2026-12-14', days: 2,
        vehicleType: '12-Seater Tempo Traveller AC', passengers: 11, estimatedCost: 11400,
        purpose: 'Outstation Group Tour', status: 'Pending Review', createdAt: '2026-11-29T16:45:00Z'
      }
    ],
    priceAlerts: [
      { from: 'Bangalore', to: 'Goa', date: '2026-12-24', createdAt: '2026-11-29T14:00:00Z' }
    ],
    supportTickets: [
      {
        id: 'TKT-4091', userId: 'usr1', category: 'Boarding Issue', pnr: 'SB20269104',
        subject: 'Confirm Platform Number at Majestic',
        description: 'Will the IntrCity bus arrive at Platform 4 or Omni Bus Bay?',
        status: 'Resolved', reply: 'Bus arrives at Platform 4, Majestic. Boarding pass SMS is sent 45 mins prior.',
        createdAt: '2026-11-29T12:00:00Z'
      },
      {
        id: 'TKT-4120', userId: 'usr1', category: 'Payment Complaint', pnr: 'SB20269488',
        subject: 'GST Invoice Company Name Verification',
        description: 'Need confirmation that tax invoice includes SAC code 996411 for corporate reimbursement.',
        status: 'Resolved', reply: 'Yes! Click Tax Invoice on My Bookings to download the SAC 996411 compliant PDF.',
        createdAt: '2026-11-30T10:15:00Z'
      },
      {
        id: 'TKT-4155', userId: 'usr2', category: 'Cancellation Query', pnr: 'SB20266520',
        subject: 'Partial Seat Cancellation Timeline',
        description: 'How long does UPI refund take if we cancel 1 of 2 seats?',
        status: 'Open', reply: '',
        createdAt: '2026-11-30T14:20:00Z'
      },
      {
        id: 'TKT-4189', userId: 'usr3', category: 'Booking Complaint', pnr: 'SB20268310',
        subject: 'Request Wheelchair Assistance at Paldi',
        description: 'Passenger traveling with elderly parent, please notify boarding staff at Paldi.',
        status: 'Open', reply: '',
        createdAt: '2026-11-30T16:50:00Z'
      }
    ],
    activityLog: [
      { time: '2026-11-30T16:50:00Z', action: 'Support Ticket Raised', detail: 'TKT-4189: Wheelchair assistance requested (PNR SB20268310)' },
      { time: '2026-11-30T11:10:00Z', action: 'Bus Hire Requested', detail: 'HIRE-9145 (Mumbai → Lonavala, 20-Seater Mini Bus AC)' },
      { time: '2026-11-30T09:15:00Z', action: 'Booking Confirmed', detail: 'PNR SB20269488 (Bangalore → Goa) • ₹1,611' },
      { time: '2026-11-29T18:05:00Z', action: 'Booking Confirmed', detail: 'PNR SB20268310 (Ahmedabad → Mumbai) • ₹1,117' },
      { time: '2026-11-29T10:30:00Z', action: 'Booking Confirmed', detail: 'PNR SB20269104 (Bangalore → Hyderabad) • ₹2,770' },
      { time: '2026-11-28T09:15:00Z', action: 'Bus Hire Approved', detail: 'HIRE-9012 (32-Seater Executive AC Coach)' },
      { time: '2026-11-01T08:15:00Z', action: 'Ticket Cancelled', detail: 'PNR SB20265801 seat [U6] refunded ₹764' }
    ],
    recentSearches: [
      { from: 'Bangalore', to: 'Hyderabad', date: todayStr },
      { from: 'Mumbai', to: 'Pune', date: todayStr },
      { from: 'Delhi', to: 'Jaipur', date: todayStr }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = clone(DEFAULT_DATA);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw);
      return { ...clone(DEFAULT_DATA), ...parsed };
    } catch (e) {
      return clone(DEFAULT_DATA);
    }
  }

  function saveDB(db) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  const Store = {
    get() {
      return loadDB();
    },
    update(mutator) {
      const db = loadDB();
      const res = mutator(db);
      saveDB(db);
      return res !== undefined ? res : db;
    },
    log(action, detail) {
      return Store.update((s) => {
        if (!s.activityLog) s.activityLog = [];
        s.activityLog.unshift({ time: new Date().toISOString(), action, detail });
        s.activityLog = s.activityLog.slice(0, 50);
      });
    },
    reset() {
      const init = clone(DEFAULT_DATA);
      saveDB(init);
      return init;
    },
    getCurrentUser() {
      const db = loadDB();
      if (!db.currentUserId) return null;
      return db.users.find((u) => u.id === db.currentUserId) || null;
    },
    buildSeats,
    getCityPoints
  };

  window.SwiftStore = Store;
})(window);
