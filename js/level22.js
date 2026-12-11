/*
  المرحلة 22: الحرّة البركانية (عالم المدينة المنورة)
  ------------------------------------------------------------
  صخور بازلتية سوداء وأعمدة سداسية ومخاريط خامدة (بلا حمم): ادفع الصخرة إلى الجرف واصعد عليها، وضع صخرة على مفتاح وقف أنت على الآخر لتفتح الممر، والصخرة الثقيلة ذات الخط الذهبي تحتاج ثِقل البازلت.
  هوية العالم: js/themes/ (الهوية «md_harra»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level22 = {
  "id": "level22",
  "name": "الحرّة البركانية",
  "theme": "md_harra",
  "winTitle": "أحسنت! عبرت الحرّة البركانية",
  "width": 170,
  "ground": [
    {
      "from": 0,
      "to": 14,
      "top": 14
    },
    {
      "from": 15,
      "to": 22,
      "top": 12
    },
    {
      "from": 23,
      "to": 30,
      "top": 13
    },
    {
      "from": 31,
      "to": 39,
      "top": 14
    },
    {
      "from": 40,
      "to": 60,
      "top": 7
    },
    {
      "from": 61,
      "to": 72,
      "top": 11
    },
    {
      "from": 73,
      "to": 90,
      "top": 14
    },
    {
      "from": 91,
      "to": 115,
      "top": 14
    },
    {
      "from": 116,
      "to": 124,
      "top": 12
    },
    {
      "from": 128,
      "to": 136,
      "top": 12
    },
    {
      "from": 140,
      "to": 150,
      "top": 10
    },
    {
      "from": 151,
      "to": 169,
      "top": 12
    }
  ],
  "blocks": [
    {
      "col": 80,
      "row": 11,
      "len": 1
    },
    {
      "col": 82,
      "row": 9,
      "len": 1
    },
    {
      "col": 84,
      "row": 7,
      "len": 6
    },
    {
      "col": 132,
      "row": 8,
      "len": 2
    },
    {
      "col": 135,
      "row": 5,
      "len": 2
    },
    {
      "col": 141,
      "row": 6,
      "len": 1
    }
  ],
  "crumbles": [
    {
      "col": 125,
      "row": 12,
      "len": 3
    },
    {
      "col": 137,
      "row": 11,
      "len": 3
    },
    {
      "col": 58,
      "row": 7,
      "len": 2
    }
  ],
  "winds": [
    {
      "from": 140,
      "to": 169,
      "dir": -1,
      "force": 100
    }
  ],
  "puzzles": {
    "rocks": [
      {
        "col": 33
      },
      {
        "col": 93
      },
      {
        "col": 64,
        "heavy": true
      }
    ],
    "plates": [
      {
        "id": "a",
        "col": 96
      },
      {
        "id": "b",
        "col": 99,
        "latch": true
      },
      {
        "id": "h1",
        "col": 68
      }
    ],
    "gates": [
      {
        "col": 105,
        "row": 8,
        "h": 6,
        "link": [
          "a",
          "b"
        ]
      },
      {
        "col": 85,
        "row": 0,
        "h": 7,
        "link": "h1"
      }
    ],
    "resets": [
      {
        "col": 31
      },
      {
        "col": 91
      },
      {
        "col": 62
      }
    ]
  },
  "relics": [
    {
      "col": 45,
      "row": 6
    },
    {
      "col": 88,
      "row": 5
    },
    {
      "col": 136,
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
      "col": 9,
      "row": 13,
      "n": 3
    },
    {
      "col": 16,
      "row": 11,
      "n": 3
    },
    {
      "col": 24,
      "row": 12,
      "n": 3
    },
    {
      "col": 27,
      "row": 10,
      "n": 1
    },
    {
      "col": 34,
      "row": 13,
      "n": 3
    },
    {
      "col": 41,
      "row": 6,
      "n": 3
    },
    {
      "col": 47,
      "row": 6,
      "n": 3
    },
    {
      "col": 50,
      "row": 4,
      "n": 1
    },
    {
      "col": 53,
      "row": 6,
      "n": 3
    },
    {
      "col": 62,
      "row": 10,
      "n": 3
    },
    {
      "col": 66,
      "row": 10,
      "n": 2
    },
    {
      "col": 86,
      "row": 6,
      "n": 3
    },
    {
      "col": 74,
      "row": 13,
      "n": 3
    },
    {
      "col": 80,
      "row": 13,
      "n": 3
    },
    {
      "col": 92,
      "row": 13,
      "n": 2
    },
    {
      "col": 100,
      "row": 13,
      "n": 3
    },
    {
      "col": 108,
      "row": 13,
      "n": 3
    },
    {
      "col": 113,
      "row": 11,
      "n": 1
    },
    {
      "col": 114,
      "row": 13,
      "n": 1
    },
    {
      "col": 117,
      "row": 11,
      "n": 3
    },
    {
      "col": 126,
      "row": 11,
      "n": 3
    },
    {
      "col": 129,
      "row": 11,
      "n": 3
    },
    {
      "col": 133,
      "row": 7,
      "n": 2
    },
    {
      "col": 138,
      "row": 10,
      "n": 2
    },
    {
      "col": 140,
      "row": 9,
      "n": 1
    },
    {
      "col": 142,
      "row": 9,
      "n": 3
    },
    {
      "col": 148,
      "row": 9,
      "n": 2
    },
    {
      "col": 153,
      "row": 11,
      "n": 3
    },
    {
      "col": 160,
      "row": 11,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 55,
      "row": 6
    },
    {
      "col": 110,
      "row": 13
    }
  ],
  "spikes": [
    {
      "col": 12,
      "len": 1
    },
    {
      "col": 27,
      "len": 1
    },
    {
      "col": 50,
      "len": 1
    },
    {
      "col": 113,
      "len": 1
    },
    {
      "col": 146,
      "len": 1
    },
    {
      "col": 158,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 5,
      "key": "md_bush"
    },
    {
      "col": 19,
      "key": "md_cairn"
    },
    {
      "col": 26,
      "key": "md_bush"
    },
    {
      "col": 44,
      "key": "md_bush"
    },
    {
      "col": 56,
      "key": "md_bush"
    },
    {
      "col": 86,
      "key": "md_bush"
    },
    {
      "col": 118,
      "key": "md_bush"
    },
    {
      "col": 155,
      "key": "md_bush"
    },
    {
      "col": 162,
      "key": "md_cairn"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 76
  },
  "finish": {
    "col": 164
  }
};
