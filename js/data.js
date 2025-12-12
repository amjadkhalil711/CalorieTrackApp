/**
 * Yemeni Cities & Landmarks Dataset
 * 
 * Schema Documentation:
 * 
 * Each city object contains:
 * - id: Unique identifier
 * - name: City name in Arabic
 * - description: Short description of the city (Arabic)
 * - coordinates: Object with latitude and longitude for the city center
 *   - lat: Latitude
 *   - lng: Longitude
 * - heroImage: Path to the hero image for the city
 * - landmarks: Array of landmark objects, each containing:
 *   - id: Unique landmark identifier
 *   - name: Landmark name (Arabic)
 *   - description: Description of the landmark (Arabic)
 *   - type: Type of landmark - طبيعي (Natural), تاريخي (Historical), سياحي (Tourist)
 *   - coordinates: Object with precise latitude/longitude for Google Maps deep links
 *     - lat: Latitude
 *     - lng: Longitude
 * 
 * Usage:
 * import { yemeniCities } from './js/data.js';
 * const city = yemeniCities.find(c => c.id === 'sanaa');
 * const landmark = city.landmarks[0];
 * const mapsUrl = `https://maps.google.com/?q=${landmark.coordinates.lat},${landmark.coordinates.lng}`;
 */

export const yemeniCities = [
  {
    id: 'sanaa',
    name: 'صنعاء',
    description: 'عاصمة اليمن التاريخية وأكبر مدنها، تشتهر بعمارتها الإسلامية التقليدية والبيوت البرج.',
    coordinates: {
      lat: 15.3694,
      lng: 44.2076
    },
    heroImage: 'https://images.unsplash.com/photo-1609137144813-7ddbf53f5f9b?w=600',
    landmarks: [
      {
        id: 'sanaa_great_mosque',
        name: 'الجامع الكبير',
        description: 'أحد أقدم المساجس الإسلامية في اليمن، يعود تاريخه إلى عهد الرسول الكريم.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3542,
          lng: 44.2014
        }
      },
      {
        id: 'sanaa_old_city',
        name: 'البلدة القديمة بصنعاء',
        description: 'منطقة تراثية عالمية تضم مئات البيوت التقليدية ذات الطراز المعماري الفريد.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3634,
          lng: 44.2075
        }
      },
      {
        id: 'sanaa_aseeri_palace',
        name: 'قصر العسيري',
        description: 'قصر تاريخي يعكس العمارة اليمنية التقليدية ويضم مجموعة من الآثار.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3625,
          lng: 44.2088
        }
      },
      {
        id: 'sanaa_national_museum',
        name: 'المتحف الوطني اليمني',
        description: 'متحف يحتوي على مجموعة نادرة من التحف والقطع الأثرية من مختلف العصور.',
        type: 'سياحي',
        coordinates: {
          lat: 15.3555,
          lng: 44.2000
        }
      }
    ]
  },
  {
    id: 'aden',
    name: 'عدن',
    description: 'ميناء استراتيجي هام على خليج عدن، تشتهر بموانيها وأهميتها التجارية التاريخية.',
    coordinates: {
      lat: 12.8, 
      lng: 45.0333
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'aden_crater',
        name: 'فوهة عدن',
        description: 'تكوين جيولوجي فريد عبارة عن حفرة بركانية قديمة محاطة بالجدران البازلتية الشاهقة.',
        type: 'طبيعي',
        coordinates: {
          lat: 12.7797,
          lng: 45.0233
        }
      },
      {
        id: 'aden_cistern',
        name: 'صهاريج عدن',
        description: 'خزانات مائية تاريخية تحت الأرض استخدمت لجمع المياه وتخزينها للاستهلاك الآدمي.',
        type: 'تاريخي',
        coordinates: {
          lat: 12.8044,
          lng: 45.0367
        }
      },
      {
        id: 'aden_sirah_island',
        name: 'جزيرة سيرة',
        description: 'جزيرة تاريخية تضم بقايا الحصن والقلاع التاريخية وتوفر إطلالات بحرية خلابة.',
        type: 'تاريخي',
        coordinates: {
          lat: 12.8144,
          lng: 45.0433
        }
      },
      {
        id: 'aden_gold_mohur',
        name: 'شاطئ الذهب',
        description: 'شاطئ رملي جميل يتميز برماله الذهبية ومياهه الصافية.',
        type: 'سياحي',
        coordinates: {
          lat: 12.7969,
          lng: 45.0183
        }
      },
      {
        id: 'aden_port',
        name: 'ميناء عدن',
        description: 'ميناء تاريخي هام على الطريق البحري التجاري بين الشرق والغرب.',
        type: 'تاريخي',
        coordinates: {
          lat: 12.8083,
          lng: 45.0417
        }
      }
    ]
  },
  {
    id: 'taiz',
    name: 'تعز',
    description: 'مدينة جبلية تاريخية تشتهر بموقعها المرتفع وطقسها المعتدل وثروتها الزراعية.',
    coordinates: {
      lat: 13.5769,
      lng: 43.9748
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'taiz_qahira_fortress',
        name: 'قلعة القاهرة',
        description: 'حصن جبلي تاريخي يطل على تعز ويعكس العمارة العسكرية الإسلامية.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.5769,
          lng: 43.9748
        }
      },
      {
        id: 'taiz_al_kabir_mosque',
        name: 'جامع المعتضد بالله',
        description: 'مسجد تاريخي كبير يضم معمارية إسلامية رائعة وزخارف فنية.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.5737,
          lng: 43.9722
        }
      },
      {
        id: 'taiz_souk',
        name: 'سوق تعز التقليدي',
        description: 'سوق عريق يبيع المنتجات التقليدية والحرف اليدوية والتوابل.',
        type: 'سياحي',
        coordinates: {
          lat: 13.5746,
          lng: 43.9756
        }
      },
      {
        id: 'taiz_sabaya_valley',
        name: 'وادي السبايا',
        description: 'وادي خضراء محاط بالجبال يتميز بالمناظر الطبيعية الساحرة والزراعة.',
        type: 'طبيعي',
        coordinates: {
          lat: 13.5900,
          lng: 43.9500
        }
      }
    ]
  },
  {
    id: 'ibb',
    name: 'إب',
    description: 'مدينة جبلية خضراء تشتهر بمناخها المعتدل وكثافة الغطاء النباتي والزراعة الموسمية.',
    coordinates: {
      lat: 13.9731,
      lng: 44.1848
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'ibb_green_valley',
        name: 'الوادي الأخضر',
        description: 'منطقة زراعية خصبة محاطة بالجبال الخضراء وتشتهر بزراعة القات والخضروات.',
        type: 'طبيعي',
        coordinates: {
          lat: 13.9731,
          lng: 44.1848
        }
      },
      {
        id: 'ibb_historical_castle',
        name: 'قلعة إب التاريخية',
        description: 'قلعة قديمة على قمة جبل تاريخي يطل على المدينة ويعكس الحقب الزمنية المختلفة.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.9700,
          lng: 44.1830
        }
      },
      {
        id: 'ibb_jibla',
        name: 'جبلة',
        description: 'بلدة تاريخية بالقرب من إب تشتهر بعمارتها التقليدية والقلاع.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.9400,
          lng: 44.0600
        }
      },
      {
        id: 'ibb_coffee_farms',
        name: 'مزارع البن بإب',
        description: 'مزارع قهوة موكا الشهيرة التي تنتج أجود أنواع القهوة العربية.',
        type: 'سياحي',
        coordinates: {
          lat: 13.9600,
          lng: 44.1700
        }
      }
    ]
  },
  {
    id: 'dhamar',
    name: 'ذمار',
    description: 'مدينة جبلية قديمة معروفة بثروتها الزراعية وموقعها الاستراتيجي على طريق القوافل التاريخية.',
    coordinates: {
      lat: 14.5487,
      lng: 44.4044
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'dhamar_main_mosque',
        name: 'الجامع الكبير بذمار',
        description: 'مسجد تاريخي يعود إلى القرون الإسلامية الأولى.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.5500,
          lng: 44.4050
        }
      },
      {
        id: 'dhamar_old_buildings',
        name: 'العمائر التقليدية القديمة',
        description: 'مجموعة من البيوت التقليدية ذات الطراز المعماري الفريد.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.5487,
          lng: 44.4044
        }
      },
      {
        id: 'dhamar_surrounding_plains',
        name: 'السهول المحيطة بذمار',
        description: 'أراضي زراعية خصبة تنتج محاصيل موسمية متنوعة.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.5600,
          lng: 44.3900
        }
      }
    ]
  },
  {
    id: 'hodeidah',
    name: 'الحديدة',
    description: 'ميناء ساحلي هام على البحر الأحمر، تعتبر من أهم الموانئ التجارية في اليمن.',
    coordinates: {
      lat: 14.8,
      lng: 42.95
    },
    heroImage: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600',
    landmarks: [
      {
        id: 'hodeidah_port',
        name: 'ميناء الحديدة',
        description: 'ميناء تاريخي مهم على البحر الأحمر كان محطة استراتيجية للتجارة.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.8000,
          lng: 42.9500
        }
      },
      {
        id: 'hodeidah_beaches',
        name: 'شواطئ الحديدة',
        description: 'شواطئ رملية جميلة على البحر الأحمر مع مياه صافية.',
        type: 'سياحي',
        coordinates: {
          lat: 14.8100,
          lng: 42.9400
        }
      },
      {
        id: 'hodeidah_old_town',
        name: 'مدينة الحديدة القديمة',
        description: 'منطقة تاريخية تحتوي على أسواق وعمائر تراثية.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.8050,
          lng: 42.9550
        }
      },
      {
        id: 'hodeidah_coral_reefs',
        name: 'الشعاب المرجانية',
        description: 'نظام بيئي بحري فريد يضم شعاب مرجانية ملونة وثروة سمكية.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.7900,
          lng: 42.9300
        }
      }
    ]
  },
  {
    id: 'mukalla',
    name: 'المكلا',
    description: 'ميناء ساحلي جميل على المحيط الهندي، تشتهر بشاطئها الرملي الذهبي والثقافة التجارية.',
    coordinates: {
      lat: 14.5306,
      lng: 49.1242
    },
    heroImage: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600',
    landmarks: [
      {
        id: 'mukalla_corniche',
        name: 'كورنيش المكلا',
        description: 'شاطئ ساحر يمتد على المحيط الهندي مع إطلالات خلابة.',
        type: 'سياحي',
        coordinates: {
          lat: 14.5306,
          lng: 49.1242
        }
      },
      {
        id: 'mukalla_souks',
        name: 'أسواق المكلا',
        description: 'أسواق تقليدية تبيع البخور والسلع الحرفية والتوابل.',
        type: 'سياحي',
        coordinates: {
          lat: 14.5280,
          lng: 49.1220
        }
      },
      {
        id: 'mukalla_museums',
        name: 'متحف المكلا',
        description: 'متحف يعرض الآثار والمخطوطات والقطع التراثية.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.5250,
          lng: 49.1180
        }
      },
      {
        id: 'mukalla_port',
        name: 'ميناء المكلا',
        description: 'ميناء استراتيجي تاريخي على طريق التجارة البحرية.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.5330,
          lng: 49.1280
        }
      }
    ]
  },
  {
    id: 'socotra',
    name: 'سقطرى',
    description: 'جزيرة نادرة في المحيط الهندي تشتهر بنباتاتها الفريدة والمناظر الطبيعية الخلابة.',
    coordinates: {
      lat: 12.5,
      lng: 53.9
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'socotra_dragon_trees',
        name: 'أشجار التنين',
        description: 'نباتات نادرة تشبه الفطر تتواجد فقط في سقطرى، تعتبر ثروة طبيعية نادرة.',
        type: 'طبيعي',
        coordinates: {
          lat: 12.5000,
          lng: 53.9000
        }
      },
      {
        id: 'socotra_phew_beach',
        name: 'شاطئ فحج',
        description: 'شاطئ رملي طويل به كهوف طبيعية وتشكيلات صخرية فريدة.',
        type: 'طبيعي',
        coordinates: {
          lat: 12.4500,
          lng: 53.8500
        }
      },
      {
        id: 'socotra_qalansiyah',
        name: 'جزيرة قالنسيه',
        description: 'جزيرة صغيرة بالقرب من سقطرى تضم كهوف طبيعية جميلة.',
        type: 'طبيعي',
        coordinates: {
          lat: 12.2500,
          lng: 53.5000
        }
      },
      {
        id: 'socotra_homhil_plateau',
        name: 'هضبة حم هيل',
        description: 'منطقة مرتفعة توفر مناظر بانورامية لكامل الجزيرة.',
        type: 'طبيعي',
        coordinates: {
          lat: 12.4000,
          lng: 53.8000
        }
      },
      {
        id: 'socotra_species_sanctuary',
        name: 'محمية الأنواع النادرة',
        description: 'منطقة محمية تضم نباتات وحيوانات نادرة موجودة فقط في سقطرى.',
        type: 'طبيعي',
        coordinates: {
          lat: 12.5100,
          lng: 53.9100
        }
      }
    ]
  },
  {
    id: 'marib',
    name: 'مأرب',
    description: 'مدينة أثرية تاريخية تعود إلى حضارة سبأ القديمة، تشتهر بآثارها الضخمة.',
    coordinates: {
      lat: 15.3667,
      lng: 45.3167
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'marib_great_dam',
        name: 'سد مأرب العظيم',
        description: 'بقايا سد أثري عملاق يعتبر إنجازا هندسيا قديما شهيرا.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3667,
          lng: 45.3167
        }
      },
      {
        id: 'marib_temple_sabá',
        name: 'معبد أوام (معبد القمر)',
        description: 'معبد سبئي قديم يعود إلى حضارة سبأ، يضم نقوشات وزخارف تاريخية.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3500,
          lng: 45.3000
        }
      },
      {
        id: 'marib_bilqis_palace',
        name: 'قصر بلقيس',
        description: 'قصر أثري تاريخي يرتبط بحضارة سبأ والملكة بلقيس.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3750,
          lng: 45.3300
        }
      },
      {
        id: 'marib_walls',
        name: 'أسوار مأرب القديمة',
        description: 'بقايا أسوار قديمة تحيط بمدينة مأرب الأثرية.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3600,
          lng: 45.3150
        }
      },
      {
        id: 'marib_museum',
        name: 'متحف مأرب',
        description: 'متحف يعرض القطع الأثرية والنقوشات من حضارة سبأ.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.3680,
          lng: 45.3180
        }
      }
    ]
  },
  {
    id: 'shabwah',
    name: 'شبوة',
    description: 'محافظة تاريخية تقع في الجنوب الشرقي، تشتهر بالصحراء والمناطق الأثرية.',
    coordinates: {
      lat: 14.7833,
      lng: 47.4833
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'shabwah_shabwa_ruins',
        name: 'آثار شبوة القديمة',
        description: 'مدينة أثرية قديمة تعود إلى فترة ما قبل الإسلام.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.7833,
          lng: 47.4833
        }
      },
      {
        id: 'shabwah_desert',
        name: 'صحراء شبوة',
        description: 'صحراء شاسعة توفر مناظر صحراوية طبيعية خلابة.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.9000,
          lng: 47.6000
        }
      },
      {
        id: 'shabwah_wadis',
        name: 'أودية شبوة',
        description: 'وديان طبيعية توفر حياة صحراوية مع كثير من النباتات الصحراوية.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.8000,
          lng: 47.5000
        }
      }
    ]
  },
  {
    id: 'hadramawt',
    name: 'حضرموت',
    description: 'محافظة تاريخية عظيمة تشتهر بوادي حضرموت الشهير والمدن التراثية الجميلة.',
    coordinates: {
      lat: 15.1333,
      lng: 48.5167
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'hadramawt_wadi',
        name: 'وادي حضرموت',
        description: 'وادي عظيم يعتبر أعمق وأكبر وادٍ في العالم، محاط بجبال خضراء.',
        type: 'طبيعي',
        coordinates: {
          lat: 15.1333,
          lng: 48.5167
        }
      },
      {
        id: 'hadramawt_sayun',
        name: 'مدينة سيئون',
        description: 'مدينة تاريخية في قلب وادي حضرموت تشتهر بعمارتها التقليدية.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.1433,
          lng: 48.6667
        }
      },
      {
        id: 'hadramawt_tarim',
        name: 'مدينة تريم',
        description: 'مدينة عريقة تشتهر بمساجدها ومدارسها الدينية والعمارة الحضرمية الفريدة.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.1333,
          lng: 48.4167
        }
      },
      {
        id: 'hadramawt_almukalla_road',
        name: 'الطريق من تريم إلى المكلا',
        description: 'طريق سياحي جميل يربط المدن التاريخية بالساحل.',
        type: 'سياحي',
        coordinates: {
          lat: 14.8000,
          lng: 48.8000
        }
      },
      {
        id: 'hadramawt_palm_gardens',
        name: 'حدائق النخيل',
        description: 'مزارع نخيل غناء توفر ظلا وبيئة طبيعية خضراء في الوادي.',
        type: 'طبيعي',
        coordinates: {
          lat: 15.1400,
          lng: 48.5200
        }
      }
    ]
  },
  {
    id: 'mahra',
    name: 'المهرة',
    description: 'محافظة ساحلية في أقصى الجنوب الشرقي، تتميز بطبيعتها الخلابة والثقافة المحلية الفريدة.',
    coordinates: {
      lat: 14.5,
      lng: 51.9
    },
    heroImage: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600',
    landmarks: [
      {
        id: 'mahra_ghaidah',
        name: 'مدينة الغيضة',
        description: 'عاصمة المهرة، ميناء ساحلي جميل على المحيط الهندي.',
        type: 'سياحي',
        coordinates: {
          lat: 14.4051,
          lng: 51.2598
        }
      },
      {
        id: 'mahra_beaches',
        name: 'شواطئ المهرة',
        description: 'شواطئ رملية بكر غير مأهولة بسكان مع مياه صافية.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.5000,
          lng: 51.9000
        }
      },
      {
        id: 'mahra_mountains',
        name: 'جبال المهرة',
        description: 'سلاسل جبلية طبيعية توفر مناظر بانورامية جميلة.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.6000,
          lng: 52.0000
        }
      }
    ]
  },
  {
    id: 'abyan',
    name: 'أبين',
    description: 'محافظة ساحلية تقع بين عدن والمكلا، تتميز بشواطئها الجميلة والمناطق الزراعية.',
    coordinates: {
      lat: 13.1333,
      lng: 47.1667
    },
    heroImage: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600',
    landmarks: [
      {
        id: 'abyan_zinjibar',
        name: 'مدينة زنجبار (عاصمة أبين)',
        description: 'ميناء ساحلي تاريخي وعاصمة محافظة أبين.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.1500,
          lng: 47.2000
        }
      },
      {
        id: 'abyan_beaches',
        name: 'شواطئ أبين',
        description: 'شواطئ طويلة رملية جميلة على البحر العربي.',
        type: 'سياحي',
        coordinates: {
          lat: 13.1000,
          lng: 47.2500
        }
      },
      {
        id: 'abyan_agricultural_plains',
        name: 'السهول الزراعية',
        description: 'مناطق زراعية خصبة تنتج المحاصيل الموسمية.',
        type: 'طبيعي',
        coordinates: {
          lat: 13.2500,
          lng: 47.3000
        }
      }
    ]
  },
  {
    id: 'lahj',
    name: 'لحج',
    description: 'محافظة ساحلية تاريخية بين تعز وعدن، تشتهر بثروتها الطبيعية والحضارة التراثية.',
    coordinates: {
      lat: 13.0,
      lng: 45.3333
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'lahj_tuban',
        name: 'مدينة الطويلة (عاصمة لحج)',
        description: 'عاصمة لحج القديمة، مدينة تاريخية على ساحل البحر.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.0200,
          lng: 45.3500
        }
      },
      {
        id: 'lahj_coast',
        name: 'الساحل اللحجي',
        description: 'ساحل جميل يمتد على البحر العربي.',
        type: 'سياحي',
        coordinates: {
          lat: 13.0000,
          lng: 45.3333
        }
      },
      {
        id: 'lahj_wadi',
        name: 'وادي لحج',
        description: 'وادي خصب يمتد في الداخل ويضم مناطق زراعية.',
        type: 'طبيعي',
        coordinates: {
          lat: 13.1500,
          lng: 45.4000
        }
      }
    ]
  },
  {
    id: 'dhale',
    name: 'الضالع',
    description: 'محافظة جبلية تقع بين تعز وإب، تتميز بمناخ بارد نسبياً وزراعة القات.',
    coordinates: {
      lat: 13.75,
      lng: 43.75
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'dhale_city',
        name: 'مدينة الضالع',
        description: 'مدينة جبلية تاريخية على قمة جبل مرتفع.',
        type: 'تاريخي',
        coordinates: {
          lat: 13.75,
          lng: 43.75
        }
      },
      {
        id: 'dhale_green_mountains',
        name: 'الجبال الخضراء',
        description: 'سلاسل جبلية خضراء تحيط بالضالع مع نباتات كثيفة.',
        type: 'طبيعي',
        coordinates: {
          lat: 13.8000,
          lng: 43.7000
        }
      },
      {
        id: 'dhale_qat_farms',
        name: 'مزارع القات',
        description: 'مزارع قات موسمية توفر محاصيل موسمية مهمة.',
        type: 'سياحي',
        coordinates: {
          lat: 13.7500,
          lng: 43.7500
        }
      }
    ]
  },
  {
    id: 'bayda',
    name: 'البيضاء',
    description: 'محافظة جبلية وسط البلاد، تشتهر بمناطقها الزراعية والمناخ البارد.',
    coordinates: {
      lat: 14.1,
      lng: 45.7
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'bayda_city',
        name: 'مدينة البيضاء',
        description: 'عاصمة محافظة البيضاء، مدينة جبلية ذات موقع استراتيجي.',
        type: 'تاريخي',
        coordinates: {
          lat: 14.1,
          lng: 45.7
        }
      },
      {
        id: 'bayda_highlands',
        name: 'مرتفعات البيضاء',
        description: 'مناطق جبلية مرتفعة توفر مناظر طبيعية خلابة.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.2000,
          lng: 45.6000
        }
      },
      {
        id: 'bayda_agricultural_land',
        name: 'الأراضي الزراعية',
        description: 'مناطق زراعية واسعة تنتج محاصيل متنوعة.',
        type: 'طبيعي',
        coordinates: {
          lat: 14.0500,
          lng: 45.8000
        }
      }
    ]
  },
  {
    id: 'hajjah',
    name: 'حجة',
    description: 'محافظة ساحلية شمالية تشتهر بمرتفعاتها الجبلية الخضراء والثقافة الريفية.',
    coordinates: {
      lat: 15.65,
      lng: 43.65
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'hajjah_city',
        name: 'مدينة حجة',
        description: 'عاصمة محافظة حجة، مدينة جبلية تاريخية.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.65,
          lng: 43.65
        }
      },
      {
        id: 'hajjah_mountains',
        name: 'جبال حجة',
        description: 'سلاسل جبلية خضراء بمناظر طبيعية رائعة.',
        type: 'طبيعي',
        coordinates: {
          lat: 15.7000,
          lng: 43.6000
        }
      },
      {
        id: 'hajjah_traditional_villages',
        name: 'القرى التقليدية',
        description: 'قرى تقليدية تحافظ على العادات والتراث القديم.',
        type: 'سياحي',
        coordinates: {
          lat: 15.6500,
          lng: 43.5000
        }
      }
    ]
  },
  {
    id: 'amran',
    name: 'عمران',
    description: 'محافظة جبلية شمالية وسط اليمن، تتميز بمرتفعاتها الجبلية والمناطق الأثرية.',
    coordinates: {
      lat: 15.6833,
      lng: 44.0167
    },
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    landmarks: [
      {
        id: 'amran_city',
        name: 'مدينة عمران',
        description: 'عاصمة محافظة عمران، مدينة جبلية قديمة.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.6833,
          lng: 44.0167
        }
      },
      {
        id: 'amran_jabal_nabi_shuaib',
        name: 'جبل النبي شعيب',
        description: 'أعلى قمة جبلية في اليمن والجزيرة العربية بارتفاع حوالي 3700 متر.',
        type: 'طبيعي',
        coordinates: {
          lat: 15.9167,
          lng: 43.5833
        }
      },
      {
        id: 'amran_fortress',
        name: 'حصن عمران',
        description: 'قلعة تاريخية تعود إلى فترات إسلامية قديمة.',
        type: 'تاريخي',
        coordinates: {
          lat: 15.6850,
          lng: 44.0150
        }
      }
    ]
  }
];

/**
 * Helper function to get a specific city by ID
 * @param {string} cityId - The city ID
 * @returns {object|null} - The city object or null if not found
 */
export const getCityById = (cityId) => {
  return yemeniCities.find(city => city.id === cityId) || null;
};

/**
 * Helper function to get all landmarks for a specific city
 * @param {string} cityId - The city ID
 * @returns {array} - Array of landmarks or empty array
 */
export const getCityLandmarks = (cityId) => {
  const city = getCityById(cityId);
  return city ? city.landmarks : [];
};

/**
 * Helper function to get Google Maps URL for a landmark
 * @param {object} landmark - The landmark object with coordinates
 * @returns {string} - Google Maps deep link URL
 */
export const getLandmarkMapsUrl = (landmark) => {
  if (!landmark || !landmark.coordinates) return '';
  return `https://maps.google.com/?q=${landmark.coordinates.lat},${landmark.coordinates.lng}`;
};

/**
 * Helper function to get all landmarks of a specific type across all cities
 * @param {string} type - Landmark type: 'طبيعي', 'تاريخي', or 'سياحي'
 * @returns {array} - Array of landmarks of the specified type
 */
export const getLandmarksByType = (type) => {
  const landmarks = [];
  yemeniCities.forEach(city => {
    city.landmarks.forEach(landmark => {
      if (landmark.type === type) {
        landmarks.push({
          ...landmark,
          cityId: city.id,
          cityName: city.name
        });
      }
    });
  });
  return landmarks;
};

/**
 * Helper function to search cities and landmarks by name (Arabic)
 * @param {string} query - Search query (Arabic)
 * @returns {array} - Array of matching cities and landmarks
 */
export const searchYemenData = (query) => {
  const results = [];
  
  yemeniCities.forEach(city => {
    if (city.name.includes(query) || city.description.includes(query)) {
      results.push({
        type: 'city',
        data: city
      });
    }
    
    city.landmarks.forEach(landmark => {
      if (landmark.name.includes(query) || landmark.description.includes(query)) {
        results.push({
          type: 'landmark',
          data: landmark,
          cityId: city.id,
          cityName: city.name
        });
      }
    });
  });
  
  return results;
};
