/*
  المرحلة 25: ينبع التاريخية (عالم المدينة المنورة)
  ------------------------------------------------------------
  أزقة ينبع القديمة في المساء: المس الفانوس ليشتعل فيظهر ممر خشبي مضيء فوق الماء لثوانٍ، وبعض الممرات تحتاج فانوسين معًا، وقروش مخفية لا تراها إلا في الضوء، وشبكة صيد تخفي زقاقًا جانبيًا.
  هوية العالم: js/themes/ (الهوية «yb_old»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level25 = {
  "id": "level25",
  "name": "ينبع التاريخية",
  "theme": "yb_old",
  "winTitle": "أحسنت! أضأت أزقة ينبع ووصلت المرفأ",
  "width": 172,
  "ground": [
    {
      "from": 0,
      "to": 30,
      "top": 14
    },
    {
      "from": 40,
      "to": 58,
      "top": 13
    },
    {
      "from": 59,
      "to": 66,
      "top": 11
    },
    {
      "from": 78,
      "to": 96,
      "top": 13
    },
    {
      "from": 97,
      "to": 110,
      "top": 13
    },
    {
      "from": 111,
      "to": 122,
      "top": 12
    },
    {
      "from": 123,
      "to": 134,
      "top": 13
    },
    {
      "from": 142,
      "to": 150,
      "top": 12
    },
    {
      "from": 151,
      "to": 171,
      "top": 14
    }
  ],
  "blocks": [
    {
      "col": 62,
      "row": 8,
      "len": 2
    },
    {
      "col": 136,
      "row": 7,
      "len": 2
    },
    {
      "col": 139,
      "row": 5,
      "len": 2
    },
    {
      "col": 100,
      "row": 10,
      "len": 2
    },
    {
      "col": 103,
      "row": 8,
      "len": 2
    }
  ],
  "beams": [
    {
      "col": 44,
      "row": 10,
      "len": 2
    },
    {
      "col": 47,
      "row": 8,
      "len": 2
    },
    {
      "col": 116,
      "row": 9,
      "len": 2
    },
    {
      "col": 145,
      "row": 9,
      "len": 2
    }
  ],
  "movers": [
    {
      "fromCol": 135,
      "toCol": 139,
      "row": 13,
      "len": 2,
      "speed": 60
    }
  ],
  "foliage": [
    {
      "from": 108,
      "to": 113,
      "top": 10,
      "bottom": 13
    }
  ],
  "puzzles": {
    "lanterns": [
      {
        "id": "l1",
        "col": 28,
        "dur": 6
      },
      {
        "id": "l2",
        "col": 64,
        "row": 11,
        "dur": 9
      },
      {
        "id": "l3",
        "col": 57,
        "dur": 9
      },
      {
        "id": "l4",
        "col": 138,
        "row": 13,
        "dur": 7
      },
      {
        "col": 8
      },
      {
        "col": 85
      },
      {
        "col": 125
      }
    ],
    "bridges": [
      {
        "col": 31,
        "row": 12,
        "len": 9,
        "link": "l1"
      },
      {
        "col": 67,
        "row": 11,
        "len": 11,
        "link": [
          "l2",
          "l3"
        ]
      },
      {
        "col": 135,
        "row": 11,
        "len": 7,
        "link": "l4"
      }
    ],
    "resets": [
      {
        "col": 26
      }
    ]
  },
  "night": {
    "alpha": 0.55,
    "color": 1313828,
    "lights": [
      {
        "col": 10,
        "row": 9,
        "r": 1.4
      },
      {
        "col": 50,
        "row": 8,
        "r": 1.4
      },
      {
        "col": 88,
        "row": 8,
        "r": 1.4
      },
      {
        "col": 128,
        "row": 8,
        "r": 1.4
      },
      {
        "col": 160,
        "row": 9,
        "r": 1.6
      }
    ]
  },
  "relics": [
    {
      "col": 18,
      "row": 13
    },
    {
      "col": 110,
      "row": 12
    },
    {
      "col": 140,
      "row": 3
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 13,
      "n": 3
    },
    {
      "col": 12,
      "row": 13,
      "n": 2
    },
    {
      "col": 14,
      "row": 11,
      "n": 1
    },
    {
      "col": 15,
      "row": 13,
      "n": 1
    },
    {
      "col": 20,
      "row": 13,
      "n": 3
    },
    {
      "col": 33,
      "row": 10,
      "n": 3
    },
    {
      "col": 42,
      "row": 12,
      "n": 3
    },
    {
      "col": 45,
      "row": 9,
      "n": 2
    },
    {
      "col": 52,
      "row": 10,
      "n": 1
    },
    {
      "col": 53,
      "row": 12,
      "n": 2
    },
    {
      "col": 68,
      "row": 9,
      "n": 3
    },
    {
      "col": 74,
      "row": 9,
      "n": 3
    },
    {
      "col": 80,
      "row": 12,
      "n": 2
    },
    {
      "col": 82,
      "row": 10,
      "n": 1
    },
    {
      "col": 83,
      "row": 12,
      "n": 1
    },
    {
      "col": 90,
      "row": 12,
      "n": 3
    },
    {
      "col": 101,
      "row": 9,
      "n": 2
    },
    {
      "col": 104,
      "row": 7,
      "n": 2
    },
    {
      "col": 112,
      "row": 11,
      "n": 3
    },
    {
      "col": 118,
      "row": 11,
      "n": 2
    },
    {
      "col": 120,
      "row": 9,
      "n": 1
    },
    {
      "col": 121,
      "row": 11,
      "n": 1
    },
    {
      "col": 126,
      "row": 12,
      "n": 3
    },
    {
      "col": 137,
      "row": 6,
      "n": 2
    },
    {
      "col": 144,
      "row": 11,
      "n": 3
    },
    {
      "col": 153,
      "row": 13,
      "n": 2
    },
    {
      "col": 156,
      "row": 11,
      "n": 1
    },
    {
      "col": 162,
      "row": 13,
      "n": 2
    },
    {
      "col": 26,
      "row": 13,
      "n": 3,
      "hidden": true
    },
    {
      "col": 55,
      "row": 12,
      "n": 3,
      "hidden": true
    },
    {
      "col": 65,
      "row": 10,
      "n": 2,
      "hidden": true
    },
    {
      "col": 84,
      "row": 12,
      "n": 3,
      "hidden": true
    },
    {
      "col": 124,
      "row": 12,
      "n": 3,
      "hidden": true
    },
    {
      "col": 158,
      "row": 13,
      "n": 3,
      "hidden": true
    }
  ],
  "dates": [
    {
      "col": 55,
      "row": 12
    },
    {
      "col": 147,
      "row": 11
    }
  ],
  "spikes": [
    {
      "col": 14,
      "len": 1
    },
    {
      "col": 52,
      "len": 1
    },
    {
      "col": 82,
      "len": 1
    },
    {
      "col": 94,
      "len": 1
    },
    {
      "col": 120,
      "len": 1
    },
    {
      "col": 131,
      "len": 1
    },
    {
      "col": 156,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 4,
      "key": "yb_crate"
    },
    {
      "col": 16,
      "key": "yb_boat"
    },
    {
      "col": 43,
      "key": "yb_crate"
    },
    {
      "col": 90,
      "key": "yb_crate"
    },
    {
      "col": 126,
      "key": "yb_crate"
    },
    {
      "col": 152,
      "key": "yb_boat"
    },
    {
      "col": 164,
      "key": "yb_crate"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 86
  },
  "finish": {
    "col": 166
  }
};
