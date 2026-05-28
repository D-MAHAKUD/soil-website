import type { SupportedLanguage } from './types';

/**
 * Static soil data — crop recommendations, fertilizers, NPK, descriptions,
 * and reference images, derived from the dataset/data_core.csv analysis.
 */

export interface SoilInfo {
  id: string;
  name: Record<SupportedLanguage, string>;
  image: string;
  color: string;           // CSS accent color for UI
  crops: Record<SupportedLanguage, string[]>;
  fertilizers: string[];
  npk: { n: number; p: number; k: number };
  description: Record<SupportedLanguage, string>;
  characteristics: Record<SupportedLanguage, string[]>;
}

export const SOIL_CLASSES = ['Black', 'Clayey', 'Loamy', 'Red', 'Sandy'] as const;

export const SOIL_DATA: Record<string, SoilInfo> = {
  Black: {
    id: 'black',
    name: { English: 'Black Soil', Hindi: 'काली मिट्टी', Odia: 'କଳା ମାଟି' },
    image: '/soils/black.png',
    color: '#3d3a38',
    crops: {
      English: ['Cotton', 'Sugarcane', 'Tobacco', 'Oil Seeds', 'Wheat'],
      Hindi: ['कपास', 'गन्ना', 'तंबाकू', 'तिलहन', 'गेहूं'],
      Odia: ['କପାସ', 'ଆଖୁ', 'ତମାଖୁ', 'ତୈଳବୀଜ', 'ଗହମ'],
    },
    fertilizers: ['DAP', 'Urea', '14-35-14', '28-28'],
    npk: { n: 18, p: 19, k: 4 },
    description: {
      English: 'Black soil, also called regur or black cotton soil, is formed from volcanic basalt rock. It is rich in iron, magnesium, and aluminium. Known for its exceptional moisture-holding capacity, it swells when wet and shrinks with deep cracks when dry.',
      Hindi: 'काली मिट्टी, जिसे रेगुर या काली कपास मिट्टी भी कहते हैं, ज्वालामुखीय बेसाल्ट चट्टान से बनती है। यह लोहा, मैग्नीशियम और एल्यूमीनियम से समृद्ध होती है। नमी धारण करने की अपनी असाधारण क्षमता के लिए जानी जाती है।',
      Odia: 'କଳା ମାଟି, ଯାହାକୁ ରେଗୁର ବା କଳା କପାସ ମାଟି ମଧ୍ୟ କୁହାଯାଏ, ଆଗ୍ନେୟଗିରି ବେସାଲ୍ଟ ଶିଳାରୁ ଗଠିତ। ଏହା ଲୌହ, ମ୍ୟାଗ୍ନେସିୟମ ଏବଂ ଆଲୁମିନିୟମରେ ସମୃଦ୍ଧ। ଆର୍ଦ୍ରତା ଧାରଣର ଅସାଧାରଣ କ୍ଷମତା ପାଇଁ ଜଣାଶୁଣା।',
    },
    characteristics: {
      English: ['High moisture retention', 'Cracks deeply when dry', 'Rich in minerals', 'Ideal for rain-fed farming'],
      Hindi: ['उच्च नमी धारण', 'सूखने पर गहरी दरारें', 'खनिजों से समृद्ध', 'वर्षा आधारित खेती के लिए आदर्श'],
      Odia: ['ଉଚ୍ଚ ଆର୍ଦ୍ରତା ଧାରଣ', 'ଶୁଖିଲେ ଗଭୀର ଫାଟ', 'ଖଣିଜରେ ସମୃଦ୍ଧ', 'ବର୍ଷା ଆଧାରିତ ଚାଷ ପାଇଁ ଆଦର୍ଶ'],
    },
  },
  Clayey: {
    id: 'clayey',
    name: { English: 'Clayey Soil', Hindi: 'चिकनी मिट्टी', Odia: 'ଚିକଣା ମାଟି' },
    image: '/soils/clayey.png',
    color: '#7a7062',
    crops: {
      English: ['Paddy', 'Wheat', 'Sugarcane', 'Pulses', 'Oil Seeds'],
      Hindi: ['धान', 'गेहूं', 'गन्ना', 'दालें', 'तिलहन'],
      Odia: ['ଧାନ', 'ଗହମ', 'ଆଖୁ', 'ଡାଲି', 'ତୈଳବୀଜ'],
    },
    fertilizers: ['Urea', 'DAP', '17-17-17', '10-26-26'],
    npk: { n: 19, p: 18, k: 4 },
    description: {
      English: 'Clayey soil has very fine particles that pack tightly together, making it dense and heavy. It holds water and nutrients extremely well but drains poorly. When properly managed with organic matter, it becomes highly productive.',
      Hindi: 'चिकनी मिट्टी में बहुत महीन कण होते हैं जो कसकर एक साथ जमे रहते हैं, जिससे यह घनी और भारी होती है। यह पानी और पोषक तत्वों को बहुत अच्छे से रोके रखती है लेकिन निकासी कम होती है।',
      Odia: 'ଚିକଣା ମାଟିରେ ଅତି ସୂକ୍ଷ୍ମ କଣିକା ଥାଏ ଯାହା ଘନ ଭାବରେ ଏକତ୍ରିତ ହୁଏ, ଏହାକୁ ଘନ ଏବଂ ଭାରୀ କରେ। ଏହା ପାଣି ଏବଂ ପୋଷକ ତତ୍ୱକୁ ଭଲ ଭାବରେ ଧରି ରଖେ କିନ୍ତୁ ନିଷ୍କାସନ କମ ହୁଏ।',
    },
    characteristics: {
      English: ['Very fine grain texture', 'Holds water tightly', 'Heavy and dense', 'Slow to drain'],
      Hindi: ['बहुत महीन कण बनावट', 'पानी मजबूती से रोकती है', 'भारी और घनी', 'धीमी निकासी'],
      Odia: ['ଅତି ସୂକ୍ଷ୍ମ ଶସ୍ୟ ବିନ୍ୟାସ', 'ପାଣି ଦୃଢ଼ ଭାବରେ ଧରେ', 'ଭାରୀ ଏବଂ ଘନ', 'ଧୀର ନିଷ୍କାସନ'],
    },
  },
  Loamy: {
    id: 'loamy',
    name: { English: 'Loamy Soil', Hindi: 'दोमट मिट्टी', Odia: 'ଦୋମଟ ମାଟି' },
    image: '/soils/loamy.png',
    color: '#6b4e37',
    crops: {
      English: ['Wheat', 'Sugarcane', 'Maize', 'Cotton', 'Barley'],
      Hindi: ['गेहूं', 'गन्ना', 'मक्का', 'कपास', 'जौ'],
      Odia: ['ଗହମ', 'ଆଖୁ', 'ମକା', 'କପାସ', 'ଯବ'],
    },
    fertilizers: ['Urea', 'DAP', '17-17-17', '28-28'],
    npk: { n: 18, p: 19, k: 4 },
    description: {
      English: 'Loamy soil is a balanced mix of sand, silt, and clay — often called the ideal agricultural soil. It retains moisture while allowing good drainage, supports root growth, and has excellent nutrient-holding capacity.',
      Hindi: 'दोमट मिट्टी रेत, गाद और मिट्टी का संतुलित मिश्रण है — इसे अक्सर आदर्श कृषि मिट्टी कहा जाता है। यह नमी बनाए रखती है और अच्छी जल निकासी भी देती है।',
      Odia: 'ଦୋମଟ ମାଟି ବାଲି, ପଙ୍କ ଏବଂ ମାଟିର ସନ୍ତୁଳିତ ମିଶ୍ରଣ — ଏହାକୁ ପ୍ରାୟତଃ ଆଦର୍ଶ କୃଷି ମାଟି କୁହାଯାଏ। ଏହା ଆର୍ଦ୍ରତା ଧରି ରଖେ ଏବଂ ଭଲ ନିଷ୍କାସନ ମଧ୍ୟ ପ୍ରଦାନ କରେ।',
    },
    characteristics: {
      English: ['Balanced texture', 'Great drainage and retention', 'Nutrient-rich', 'Best for most crops'],
      Hindi: ['संतुलित बनावट', 'अच्छी निकासी और धारण', 'पोषक तत्वों से भरपूर', 'अधिकांश फसलों के लिए सर्वोत्तम'],
      Odia: ['ସନ୍ତୁଳିତ ବିନ୍ୟାସ', 'ଭଲ ନିଷ୍କାସନ ଏବଂ ଧାରଣ', 'ପୋଷକ ତତ୍ୱରେ ସମୃଦ୍ଧ', 'ଅଧିକାଂଶ ଫସଲ ପାଇଁ ସର୍ବୋତ୍ତମ'],
    },
  },
  Red: {
    id: 'red',
    name: { English: 'Red Soil', Hindi: 'लाल मिट्टी', Odia: 'ଲାଲ ମାଟି' },
    image: '/soils/red.png',
    color: '#a0522d',
    crops: {
      English: ['Ground Nuts', 'Millets', 'Tobacco', 'Paddy', 'Maize'],
      Hindi: ['मूंगफली', 'बाजरा', 'तंबाकू', 'धान', 'मक्का'],
      Odia: ['ବାଦାମ', 'ବାଜରା', 'ତମାଖୁ', 'ଧାନ', 'ମକା'],
    },
    fertilizers: ['DAP', '20-20', '28-28', 'Urea'],
    npk: { n: 19, p: 19, k: 4 },
    description: {
      English: 'Red soil is formed by the weathering of crystalline and metamorphic rocks. Its distinctive colour comes from iron oxide. Found extensively in eastern and southern India, it is well-drained, porous, and suitable for dry farming with proper fertilisation.',
      Hindi: 'लाल मिट्टी रवेदार और कायांतरित चट्टानों के अपक्षय से बनती है। इसका विशिष्ट रंग लौह ऑक्साइड से आता है। पूर्वी और दक्षिणी भारत में व्यापक रूप से पाई जाती है।',
      Odia: 'ଲାଲ ମାଟି ସ୍ଫଟିକ ଏବଂ ରୂପାନ୍ତରିତ ଶିଳାର ଅପକ୍ଷୟ ଦ୍ୱାରା ଗଠିତ। ଏହାର ବିଶିଷ୍ଟ ରଙ୍ଗ ଲୌହ ଅକ୍ସାଇଡ଼ରୁ ଆସେ। ପୂର୍ବ ଏବଂ ଦକ୍ଷିଣ ଭାରତରେ ବ୍ୟାପକ ଭାବରେ ମିଳେ।',
    },
    characteristics: {
      English: ['Iron-rich reddish colour', 'Well-drained and porous', 'Needs fertilisation', 'Suitable for dry farming'],
      Hindi: ['लौह-समृद्ध लाल रंग', 'अच्छी जल निकासी', 'उर्वरक की आवश्यकता', 'शुष्क खेती के लिए उपयुक्त'],
      Odia: ['ଲୌହ-ସମୃଦ୍ଧ ଲାଲ ରଙ୍ଗ', 'ଭଲ ନିଷ୍କାସନ', 'ସାର ଆବଶ୍ୟକ', 'ଶୁଷ୍କ ଚାଷ ପାଇଁ ଉପଯୁକ୍ତ'],
    },
  },
  Sandy: {
    id: 'sandy',
    name: { English: 'Sandy Soil', Hindi: 'रेतीली मिट्टी', Odia: 'ବାଲୁକା ମାଟି' },
    image: '/soils/sandy.png',
    color: '#c4a96a',
    crops: {
      English: ['Barley', 'Millets', 'Ground Nuts', 'Pulses', 'Maize'],
      Hindi: ['जौ', 'बाजरा', 'मूंगफली', 'दालें', 'मक्का'],
      Odia: ['ଯବ', 'ବାଜରା', 'ବାଦାମ', 'ଡାଲି', 'ମକା'],
    },
    fertilizers: ['Urea', '28-28', '17-17-17', 'DAP'],
    npk: { n: 19, p: 19, k: 4 },
    description: {
      English: 'Sandy soil has large, coarse particles with lots of air space between them. It drains water very quickly and warms up early in the growing season. While easy to work with, it requires frequent watering and fertilisation as nutrients leach out rapidly.',
      Hindi: 'रेतीली मिट्टी में बड़े, मोटे कण होते हैं जिनके बीच हवा की जगह अधिक होती है। इसमें पानी बहुत तेज़ी से निकल जाता है। काम करने में आसान है लेकिन बार-बार पानी और खाद की ज़रूरत होती है।',
      Odia: 'ବାଲୁକା ମାଟିରେ ବଡ଼, ମୋଟା କଣିକା ଥାଏ ଯେଉଁଥିରେ ଅଧିକ ବାୟୁ ସ୍ଥାନ ଥାଏ। ଏଥିରେ ପାଣି ଶୀଘ୍ର ନିଷ୍କାସିତ ହୁଏ। କାମ କରିବା ସହଜ କିନ୍ତୁ ବାରମ୍ବାର ଜଳସେଚନ ଏବଂ ସାର ଆବଶ୍ୟକ।',
    },
    characteristics: {
      English: ['Large coarse particles', 'Drains very quickly', 'Warms up fast', 'Needs frequent watering'],
      Hindi: ['बड़े मोटे कण', 'बहुत तेज़ निकासी', 'जल्दी गर्म होती है', 'बार-बार पानी की ज़रूरत'],
      Odia: ['ବଡ଼ ମୋଟା କଣିକା', 'ଅତି ଶୀଘ୍ର ନିଷ୍କାସନ', 'ଶୀଘ୍ର ଗରମ ହୁଏ', 'ବାରମ୍ବାର ଜଳସେଚନ ଆବଶ୍ୟକ'],
    },
  },
};
