/*
  المرحلة 21: بساتين العجوة (عالم المدينة المنورة)
  ------------------------------------------------------------
  مزارع نخيل العجوة بالمدينة المنورة: مفتاح بوابة الري يملأ الحوض فيطفو لوح يوصلك للمدرج العالي، وسلة خوص تدفعها إلى مفتاح يفتح بستانًا مخفيًا، وقناة ثانية تتحول من طين بطيء إلى ماء تسبح فيه.
  هوية العالم: js/themes/ (الهوية «md_ajwa»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level21 = {
  "id": "level21",
  "name": "بساتين العجوة",
  "theme": "md_ajwa",
  "winTitle": "أحسنت! وصلت عريش المزرعة في بساتين العجوة",
  "width": 165,
  "ground": [
    {
      "from": 0,
      "to": 16,
      "top": 14
    },
    {
      "from": 17,
      "to": 20,
      "top": 13
    },
    {
      "from": 21,
      "to": 24,
      "top": 10
    },
    {
      "from": 25,
      "to": 33,
      "top": 16
    },
    {
      "from": 34,
      "to": 44,
      "top": 8
    },
    {
      "from": 45,
      "to": 52,
      "top": 10
    },
    {
      "from": 53,
      "to": 60,
      "top": 12
    },
    {
      "from": 61,
      "to": 90,
      "top": 14
    },
    {
      "from": 91,
      "to": 100,
      "top": 13
    },
    {
      "from": 101,
      "to": 112,
      "top": 16
    },
    {
      "from": 113,
      "to": 164,
      "top": 13
    }
  ],
  "blocks": [
    {
      "col": 65,
      "row": 12,
      "len": 1
    },
    {
      "col": 67,
      "row": 10,
      "len": 1
    },
    {
      "col": 69,
      "row": 9,
      "len": 1
    },
    {
      "col": 70,
      "row": 9,
      "len": 10
    }
  ],
  "beams": [
    {
      "col": 120,
      "row": 10,
      "len": 2
    },
    {
      "col": 123,
      "row": 7,
      "len": 2
    },
    {
      "col": 126,
      "row": 4,
      "len": 2
    },
    {
      "col": 140,
      "row": 9,
      "len": 2
    },
    {
      "col": 143,
      "row": 6,
      "len": 2
    }
  ],
  "crumbles": [
    {
      "col": 55,
      "row": 9,
      "len": 2
    }
  ],
  "water": [
    {
      "from": 25,
      "to": 33,
      "surface": 15.4,
      "flow": {
        "link": "w1",
        "low": 15.4,
        "high": 10.2
      }
    },
    {
      "from": 101,
      "to": 112,
      "surface": 15.6,
      "flow": {
        "link": "w2",
        "low": 15.6,
        "high": 13.2
      }
    }
  ],
  "floaters": [
    {
      "col": 28,
      "len": 2,
      "water": 0
    },
    {
      "col": 104,
      "len": 2,
      "water": 1
    },
    {
      "col": 108,
      "len": 2,
      "water": 1
    }
  ],
  "puzzles": {
    "plates": [
      {
        "id": "w1",
        "col": 22,
        "latch": true
      },
      {
        "id": "g1",
        "col": 59
      },
      {
        "id": "w2",
        "col": 98,
        "latch": true
      }
    ],
    "gates": [
      {
        "col": 71,
        "row": 6,
        "h": 3,
        "link": "g1"
      }
    ],
    "rocks": [
      {
        "col": 56
      }
    ],
    "resets": [
      {
        "col": 51
      }
    ]
  },
  "relics": [
    {
      "col": 12,
      "row": 13
    },
    {
      "col": 77,
      "row": 7
    },
    {
      "col": 127,
      "row": 2
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 13,
      "n": 4
    },
    {
      "col": 9,
      "row": 11,
      "n": 1
    },
    {
      "col": 10,
      "row": 13,
      "n": 1
    },
    {
      "col": 18,
      "row": 12,
      "n": 3
    },
    {
      "col": 22,
      "row": 9,
      "n": 2
    },
    {
      "col": 26,
      "row": 14,
      "n": 3
    },
    {
      "col": 35,
      "row": 7,
      "n": 4
    },
    {
      "col": 41,
      "row": 7,
      "n": 3
    },
    {
      "col": 46,
      "row": 9,
      "n": 1
    },
    {
      "col": 47,
      "row": 7,
      "n": 1
    },
    {
      "col": 48,
      "row": 9,
      "n": 2
    },
    {
      "col": 54,
      "row": 11,
      "n": 4
    },
    {
      "col": 62,
      "row": 13,
      "n": 2
    },
    {
      "col": 66,
      "row": 13,
      "n": 2
    },
    {
      "col": 72,
      "row": 8,
      "n": 4
    },
    {
      "col": 82,
      "row": 13,
      "n": 1
    },
    {
      "col": 83,
      "row": 11,
      "n": 1
    },
    {
      "col": 84,
      "row": 13,
      "n": 2
    },
    {
      "col": 87,
      "row": 13,
      "n": 2
    },
    {
      "col": 92,
      "row": 12,
      "n": 3
    },
    {
      "col": 102,
      "row": 13,
      "n": 3
    },
    {
      "col": 109,
      "row": 13,
      "n": 3
    },
    {
      "col": 114,
      "row": 12,
      "n": 3
    },
    {
      "col": 121,
      "row": 9,
      "n": 2
    },
    {
      "col": 124,
      "row": 6,
      "n": 2
    },
    {
      "col": 130,
      "row": 12,
      "n": 3
    },
    {
      "col": 136,
      "row": 12,
      "n": 2
    },
    {
      "col": 138,
      "row": 10,
      "n": 1
    },
    {
      "col": 141,
      "row": 8,
      "n": 2
    },
    {
      "col": 144,
      "row": 5,
      "n": 2
    },
    {
      "col": 148,
      "row": 12,
      "n": 3
    },
    {
      "col": 155,
      "row": 12,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 50,
      "row": 9
    },
    {
      "col": 133,
      "row": 12
    }
  ],
  "spikes": [
    {
      "col": 9,
      "len": 1
    },
    {
      "col": 47,
      "len": 1
    },
    {
      "col": 83,
      "len": 1
    },
    {
      "col": 118,
      "len": 1
    },
    {
      "col": 138,
      "len": 1
    },
    {
      "col": 152,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 2,
      "key": "md_palm"
    },
    {
      "col": 8,
      "key": "md_palm"
    },
    {
      "col": 15,
      "key": "md_well"
    },
    {
      "col": 36,
      "key": "md_palm"
    },
    {
      "col": 42,
      "key": "md_palm"
    },
    {
      "col": 57,
      "key": "md_palm"
    },
    {
      "col": 84,
      "key": "md_palm"
    },
    {
      "col": 95,
      "key": "md_well"
    },
    {
      "col": 116,
      "key": "md_palm"
    },
    {
      "col": 132,
      "key": "md_palm"
    },
    {
      "col": 146,
      "key": "md_palm"
    },
    {
      "col": 152,
      "key": "md_palm"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 86
  },
  "finish": {
    "col": 158
  }
};
