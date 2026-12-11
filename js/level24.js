/*
  المرحلة 24: أسرار الحِجر (عالم المدينة المنورة)
  ------------------------------------------------------------
  جبال الحجر الرملي وواجهة نبطية منحوتة تقف كمعلم يُحترم (لا قتال قربها ولا لمس لها). الألغاز في ممرات خيالية مجاورة: قف على أحجار الرموز لتقلبها حتى تطابق اللوحة فينفتح الممر.
  هوية العالم: js/themes/ (الهوية «al_hegra»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level24 = {
  "id": "level24",
  "name": "أسرار الحِجر",
  "theme": "al_hegra",
  "winTitle": "أحسنت! كشفت أسرار الحِجر",
  "width": 176,
  "ground": [
    {
      "from": 0,
      "to": 14,
      "top": 14
    },
    {
      "from": 15,
      "to": 24,
      "top": 13
    },
    {
      "from": 25,
      "to": 58,
      "top": 13
    },
    {
      "from": 59,
      "to": 66,
      "top": 12
    },
    {
      "from": 67,
      "to": 80,
      "top": 13
    },
    {
      "from": 81,
      "to": 92,
      "top": 13
    },
    {
      "from": 97,
      "to": 104,
      "top": 12
    },
    {
      "from": 108,
      "to": 115,
      "top": 12
    },
    {
      "from": 121,
      "to": 130,
      "top": 11
    },
    {
      "from": 131,
      "to": 140,
      "top": 13
    },
    {
      "from": 144,
      "to": 152,
      "top": 12
    },
    {
      "from": 153,
      "to": 175,
      "top": 13
    }
  ],
  "blocks": [
    {
      "col": 147,
      "row": 9,
      "len": 2
    },
    {
      "col": 150,
      "row": 6,
      "len": 2
    },
    {
      "col": 84,
      "row": 9,
      "len": 2
    }
  ],
  "crumbles": [
    {
      "col": 93,
      "row": 12,
      "len": 3
    },
    {
      "col": 105,
      "row": 12,
      "len": 2
    },
    {
      "col": 141,
      "row": 13,
      "len": 2
    }
  ],
  "winds": [
    {
      "from": 108,
      "to": 140,
      "dir": -1,
      "force": 90
    }
  ],
  "puzzles": {
    "symbols": [
      {
        "col": 70,
        "set": "h1",
        "target": 2,
        "n": 4
      },
      {
        "col": 73,
        "set": "h1",
        "target": 0,
        "n": 4
      },
      {
        "col": 76,
        "set": "h1",
        "target": 3,
        "n": 4
      },
      {
        "col": 123,
        "set": "h2",
        "target": 1,
        "n": 5
      },
      {
        "col": 126,
        "set": "h2",
        "target": 4,
        "n": 5
      },
      {
        "col": 129,
        "set": "h2",
        "target": 2,
        "n": 5
      }
    ],
    "tablets": [
      {
        "col": 68,
        "set": "h1"
      },
      {
        "col": 121,
        "set": "h2"
      }
    ],
    "gates": [
      {
        "col": 82,
        "row": 8,
        "h": 5,
        "link": "h1"
      }
    ],
    "bridges": [
      {
        "col": 116,
        "row": 7,
        "len": 4,
        "link": "h2"
      }
    ],
    "resets": [
      {
        "col": 66
      },
      {
        "col": 131
      }
    ]
  },
  "relics": [
    {
      "col": 20,
      "row": 12
    },
    {
      "col": 118,
      "row": 5
    },
    {
      "col": 151,
      "row": 4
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
      "row": 13,
      "n": 3
    },
    {
      "col": 16,
      "row": 12,
      "n": 1
    },
    {
      "col": 17,
      "row": 10,
      "n": 1
    },
    {
      "col": 18,
      "row": 12,
      "n": 2
    },
    {
      "col": 26,
      "row": 12,
      "n": 4
    },
    {
      "col": 32,
      "row": 12,
      "n": 3
    },
    {
      "col": 60,
      "row": 11,
      "n": 4
    },
    {
      "col": 78,
      "row": 12,
      "n": 2
    },
    {
      "col": 86,
      "row": 12,
      "n": 2
    },
    {
      "col": 88,
      "row": 10,
      "n": 1
    },
    {
      "col": 89,
      "row": 12,
      "n": 1
    },
    {
      "col": 85,
      "row": 8,
      "n": 2
    },
    {
      "col": 94,
      "row": 11,
      "n": 3
    },
    {
      "col": 98,
      "row": 11,
      "n": 2
    },
    {
      "col": 100,
      "row": 9,
      "n": 1
    },
    {
      "col": 101,
      "row": 11,
      "n": 1
    },
    {
      "col": 106,
      "row": 11,
      "n": 2
    },
    {
      "col": 109,
      "row": 11,
      "n": 3
    },
    {
      "col": 112,
      "row": 9,
      "n": 1
    },
    {
      "col": 117,
      "row": 6,
      "n": 3
    },
    {
      "col": 122,
      "row": 10,
      "n": 2
    },
    {
      "col": 132,
      "row": 12,
      "n": 4
    },
    {
      "col": 142,
      "row": 12,
      "n": 2
    },
    {
      "col": 145,
      "row": 11,
      "n": 3
    },
    {
      "col": 148,
      "row": 8,
      "n": 2
    },
    {
      "col": 154,
      "row": 12,
      "n": 4
    },
    {
      "col": 162,
      "row": 12,
      "n": 4
    },
    {
      "col": 168,
      "row": 12,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 62,
      "row": 11
    },
    {
      "col": 136,
      "row": 12
    }
  ],
  "spikes": [
    {
      "col": 12,
      "len": 1
    },
    {
      "col": 17,
      "len": 1
    },
    {
      "col": 88,
      "len": 1
    },
    {
      "col": 100,
      "len": 1
    },
    {
      "col": 112,
      "len": 1
    },
    {
      "col": 158,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [
    {
      "col": 86
    },
    {
      "col": 98
    },
    {
      "col": 111
    },
    {
      "col": 133
    },
    {
      "col": 156
    },
    {
      "col": 166
    }
  ],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 5,
      "key": "al_lamp"
    },
    {
      "col": 45,
      "key": "al_farid"
    },
    {
      "col": 69,
      "key": "al_lamp"
    },
    {
      "col": 123,
      "key": "al_lamp"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 95
  },
  "finish": {
    "col": 170
  }
};
