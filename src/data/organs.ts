import type { Organ } from '@/types/organ';

export const organs: Organ[] = [
  {
    id: 'brain',
    name: 'Beyin',
    emoji: '🧠',
    shortDescription: 'Zihinsel performans ve odak için beslenme rehberi',
    description:
      'Beyin sağlığı, dengeli ve çeşitli bir beslenme düzeniyle desteklenebilir. Omega-3 yağ asitleri, B vitaminleri ve antioksidan açısından zengin besinler, genel sağlıklı beslenme içinde önemli bir yer tutabilir.',
    color: '#7E57C2',
  },
  {
    id: 'eye',
    name: 'Göz',
    emoji: '👁️',
    shortDescription: 'Görme sağlığını destekleyebilecek besinler',
    description:
      'Göz sağlığı, A ve C vitaminleri, lutein ve zeaksantin gibi besin ögeleriyle desteklenebilir. Renkli sebze ve meyveler, genel sağlıklı beslenmenin önemli bir parçası olabilir.',
    color: '#42A5F5',
  },
  {
    id: 'heart',
    name: 'Kalp',
    emoji: '❤️',
    shortDescription: 'Kalp-damar sağlığına katkı sağlayabilecek besinler',
    description:
      'Kalp sağlığı, doymamış yağ asitleri, lif, potasyum ve omega-3 açısından zengin bir beslenme düzeniyle desteklenebilir. Tuz ve işlenmiş gıda tüketiminin sınırlanması genel sağlıklı beslenme için önemlidir.',
    color: '#E57373',
  },
  {
    id: 'muscle',
    name: 'Kaslar',
    emoji: '💪',
    shortDescription: 'Kas yapısını destekleyebilecek besin kaynakları',
    description:
      'Kas sağlığı, yeterli protein alımı ve düzenli fiziksel aktiviteyle desteklenebilir. Demir, magnezyum ve B vitaminleri de genel sağlıklı beslenme içinde önemli rol oynayabilir.',
    color: '#FF8A65',
  },
  {
    id: 'bone',
    name: 'Kemikler',
    emoji: '🦴',
    shortDescription: 'Kemik sağlığını destekleyebilecek besinler',
    description:
      'Kemik sağlığı, kalsiyum ve D vitamini açısından yeterli beslenmeyle desteklenebilir. Süt ürünleri, yeşil yapraklı sebzeler ve güneş ışığı, genel sağlıklı bir yaşam tarzının parçası olabilir.',
    color: '#A1887F',
  },
  {
    id: 'skin',
    name: 'Cilt',
    emoji: '✨',
    shortDescription: 'Cilt sağlığını destekleyebilecek besinler',
    description:
      'Cilt sağlığı, antioksidanlar, C ve E vitaminleri ve sağlıklı yağlarla desteklenebilir. Bol su tüketimi ve dengeli beslenme, genel sağlıklı beslenme alışkanlıklarının temelini oluşturur.',
    color: '#F06292',
  },
  {
    id: 'immunity',
    name: 'Bağışıklık',
    emoji: '🛡️',
    shortDescription: 'Bağışıklık sistemini destekleyebilecek besinler',
    description:
      'Bağışıklık sistemi, C ve D vitaminleri, çinko ve probiyotik açısından zengin besinlerle desteklenebilir. Uyku, stres yönetimi ve dengeli beslenme birlikte genel sağlığa katkı sağlayabilir.',
    color: '#66BB6A',
  },
  {
    id: 'digestion',
    name: 'Sindirim',
    emoji: '🌿',
    shortDescription: 'Sindirim sistemini destekleyebilecek besinler',
    description:
      'Sindirim sağlığı, lif, probiyotik ve yeterli sıvı alımıyla desteklenebilir. Çeşitli sebze, meyve ve tam tahıllar, genel sağlıklı beslenme düzeninin önemli bileşenleridir.',
    color: '#FFA726',
  },
];
