/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facility, RoomType, GalleryImage } from "./types";

export const TEMPLE_NAME = "શ્રી સ્વામિનારાયણ મંદિર, રામપુરા, સુરત";
export const TEMPLE_NAME_ENG = "Shree Swaminarayan Mandir, Rampura, Surat";
export const TEMPLE_LOCATION = "નગોરીવાડ, રામપુરા, સુરત, ગુજરાત - ૩૯૫૦૦૩";
export const TEMPLE_LOCATION_ENG = "Nagoriwad, Rampura, Surat, Gujarat 395003";

export const FACILITIES: Facility[] = [
  {
    id: "food",
    nameName: "ભોજનશાળા (પ્રસાદ ભવન)",
    engName: "Food Facility / Dining",
    icon: "Utensils",
    description: "યાત્રિકો માટે સાત્વિક અને સ્વાદિષ્ટ ગરમ ભોજન પ્રસાદ નિયત સમયે ઉપલબ્ધ છે."
  },
  {
    id: "hot_water",
    nameName: "ગરમ પાણીની સુવિધા",
    engName: "Hot Water Facility",
    icon: "Thermometer",
    description: "ઠંડીની ઋતુ અને વહેલી સવારના સ્નાન માટે ગરમ પાણીની સુવિધા ઉપલબ્ધ છે."
  },
  {
    id: "cctv",
    nameName: "CCTV કેમેરા સુરક્ષા",
    engName: "CCTV Surveillance",
    icon: "ShieldAlert",
    description: "સમગ્ર મંદિર અને ધર્મશાળા પરિસરમાં ૨૪/૭ સીસીટીવી કેમેરા સુરક્ષા કાર્યરત છે."
  },
  {
    id: "water",
    nameName: "શુદ્ધ પીવાનું પાણી",
    engName: "Purified Drinking Water",
    icon: "Droplets",
    description: "આરોગ્યપ્રદ ઠંડુ અને શુદ્ધ પાણી (R.O. Water) ૨૪ કલાક ઉપલબ્ધ છે."
  },
  {
    id: "toilet",
    nameName: "અટેચ્ડ મોર્ડન શૌચાલય",
    engName: "Attached Restrooms",
    icon: "Home",
    description: "દરેક રૂમમાં આધુનિક સ્વચ્છ પશ્ચિમી/ભારતીય અટેચ્ડ શૌચાલયની વ્યવસ્થા છે."
  }
];

export const ROOM_TYPES: RoomType[] = [
  {
    id: "2_bed_non_ac",
    name: "૨ બેડ નોન-એસી રૂમ (2 Bed Non AC)",
    price: "₹૫૦૦",
    capacity: "૨ સભ્યો + ૧ બાળક",
    description: "સ્વચ્છ બે સિંગલ બેડ, આરામદાયક ગાદલા, અટેચ્ડ બાથરૂમ અને પંખા સાથેનો બજેટ-ફ્રેન્ડલી ભક્તિમય રૂમ.",
    features: [
      "૨ સિંગલ બેડ (ગાદલા અને ઓશીકા સાથે)",
      "અટેચ્ડ ટોઇલેટ અને શૌચાલય",
      "૨૪ કલાક પાણી અને વીજળી",
      "દૈનિક સાફ-સફાઈ અને પ્રાઈવસી",
      "ગરમ પાણીની મર્યાદિત ડોલ સુવિધા"
    ],
    image: "https://cdn.yatradham.org/media/catalog/product/u/n/unnamed_25.jpg"
  },
  {
    id: "2_bed_ac",
    name: "૨ બેડ એસી લક્ઝરી રૂમ (2 Bed AC)",
    price: "₹૮૦૦",
    capacity: "૨ સભ્યો + ૨ બાળકો",
    description: "વાતાનુકૂલિત (AC) રૂમ, બે આરામદાયક બેડ, ડબલ ગ્લેઝ બારીઓ, અટેચ્ડ આધુનિક શૌચાલય અને પ્રીમિયમ સગવડો.",
    features: [
      "હાઈ ક્લાસ એર કન્ડીશનીંગ (AC)",
      "પ્રીમિયમ ડબલ/ટ્વીન બેડ સેટઅપ",
      "આધુનિક અટેચ્ડ પશ્ચિમી ટોઇલેટ",
      "ઠંડુ-ગરમ નળનું પાણી",
      "કબાટ અને બેઠક માટે ખુરશીઓ"
    ],
    image: "https://cdn.yatradham.org/media/catalog/product/2/0/2023-06-27_1.jpg"
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "img1",
    title: "ભવ્ય પ્રવેશદ્વાર અને નકશીકામ",
    category: "exterior",
    url: "https://cdn.yatradham.org/media/catalog/product/u/n/unnamed_2__2_1.jpg",
    caption: "શ્રી સ્વામિનારાયણ મંદિર રામપુરા - સુરતનો ભવ્ય નજારો"
  },
  {
    id: "img2",
    title: "મંદિરમાં ઝગમગતી આરતી અને દિવડા",
    category: "rituals",
    url: "https://cdn.yatradham.org/media/catalog/product/u/n/unnamed_2__2_1.jpg",
    caption: "પ્રભુ ચરણોમાં પ્રગટતી ભક્તિમય મંગળા આરતીના દિવ્ય દીપક"
  },
  {
    id: "img3",
    title: "પરિસરમાં રંગોળી અને શરણાગતિ",
    category: "exterior",
    url: "https://cdn.yatradham.org/media/catalog/product/s/h/shree_swaminarayan_mandir_surat_rampura_dharamshala.jpg",
    caption: "દિપાવલી અને ઉત્સવોમાં મંદિરના પ્રાંગણમાં શણગારેલી રંગોળી"
  },
  {
    id: "img4",
    title: "થાકોડા અને પ્રસાદ સેવા",
    category: "rituals",
    url: "https://cdn.yatradham.org/media/catalog/product/u/n/unnamed_2__2_1.jpg",
    caption: "પ્રભુને ધરાવવામાં આવતો પરંપરાગત શુદ્ધ ઘીનો મોહનથાળ અને લાડુ પ્રસાદ"
  },
  {
    id: "img5",
    title: "ધર્મશાળા સ્વચ્છ નિવાસ",
    category: "exterior",
    url: "https://cdn.yatradham.org/media/catalog/product/2/0/2023-06-27_1.jpg",
    caption: "યાત્રિકો માટે શાંત અને આધ્યાત્મિક વાતાવરણ ધરાવતું સુરક્ષિત ધર્મશાળા પરિસર"
  },
  {
    id: "img6",
    title: "સાંજના સમયે ઝળહળતું મંદિર",
    category: "exterior",
    url: "https://cdn.yatradham.org/media/catalog/product/s/h/shree_swaminarayan_mandir_surat_rampura.jpg",
    caption: "સંધ્યા આરતી બાદ શ્વેત આરસપહાણની ભવ્ય રોશનીથી ચમકતું મંદિર"
  }
];

export const TEMPLE_TIMINGS = {
  doorsOpen: "વહેલી સવારે ૫:૩૦ કલાકે",
  shangarDarshan: "સવારે ૭:૩૦ થી ૧૦:૧૫",
  restPeriod: "બપોરે ૧૨:૧૫ થી સાંજે ૪:૦૦ (દર્શન બંધ રહેશે)",
  eveningDarshan: "સાંજે ૪:૦૦ થી રાત્રે ૮:૩૦ કલાકે",
  aaratiTimes: [
    { name: "મંગળા આરતી", time: "સવારે ૬:૦૦ કલાકે" },
    { name: "શણગાર આરતી", time: "સવારે ૭:૩૦ કલાકે" },
    { name: "રાજભોગ આરતી", time: "બપોરે ૧૧:૧૫ કલાકે" },
    { name: "સંધ્યા આરતી", time: "સાંજે ૭:૦૦ કલાકે" },
    { name: "શયન આરતી", time: "રાત્રે ૮:૧૫ કલાકે" }
  ]
};

export const DAILY_SHLOKA = {
  sanskrit: "॥ ૐ નમો ભગવતે વાસુદેવાય આદિ નારાયણાય નમઃ ॥",
  gujarati: "જીવનમાં શાંતિ, પવિત્રતા અને નિષ્ઠા જાળવવા માટે નિયમિત હરિનામ સ્મરણ અને સ્વામિનારાયણ પ્રભુનું ધ્યાન ઉત્તમ માધ્યમ છે.",
  author: "શ્રી હરિ લીલામૃત"
};
