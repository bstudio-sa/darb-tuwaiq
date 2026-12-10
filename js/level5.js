/*
  المرحلة 5: بساتين القطيف (العالم الشرقي)
  ------------------------------------------------------------
  بساتين نخيل وليمون ولوز وتوت تقطعها السواقي، وأسوار مزارع، وأخشاب عرائش يُقفز إليها من تحت.
  هوية العالم: js/themes/ (الهوية «qatif»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level5 = {
  "id": "level5",
  "name": "بساتين القطيف",
  "theme": "qatif",
  "winTitle": "أحسنت! عبرت بساتين القطيف",
  "width": 150,
  "ground": [
    {
      "from": 0,
      "to": 14,
      "top": 14
    },
    {
      "from": 17,
      "to": 28,
      "top": 14
    },
    {
      "from": 29,
      "to": 34,
      "top": 12
    },
    {
      "from": 38,
      "to": 50,
      "top": 13
    },
    {
      "from": 51,
      "to": 56,
      "top": 11
    },
    {
      "from": 61,
      "to": 74,
      "top": 13
    },
    {
      "from": 75,
      "to": 80,
      "top": 11
    },
    {
      "from": 84,
      "to": 95,
      "top": 12
    },
    {
      "from": 96,
      "to": 100,
      "top": 10
    },
    {
      "from": 105,
      "to": 118,
      "top": 12
    },
    {
      "from": 119,
      "to": 124,
      "top": 10
    },
    {
      "from": 128,
      "to": 149,
      "top": 13
    }
  ],
  "blocks": [
    {
      "col": 121,
      "row": 7,
      "len": 3
    }
  ],
  "beams": [
    {
      "col": 44,
      "row": 10,
      "len": 2
    },
    {
      "col": 87,
      "row": 9,
      "len": 2
    },
    {
      "col": 90,
      "row": 7,
      "len": 2
    }
  ],
  "crumbles": [
    {
      "col": 58,
      "row": 11,
      "len": 2
    },
    {
      "col": 102,
      "row": 9,
      "len": 2
    }
  ],
  "relics": [
    {
      "col": 40,
      "row": 12
    },
    {
      "col": 91,
      "row": 5
    },
    {
      "col": 122,
      "row": 5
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
      "col": 15,
      "row": 11,
      "n": 2
    },
    {
      "col": 20,
      "row": 13,
      "n": 4
    },
    {
      "col": 30,
      "row": 11,
      "n": 3
    },
    {
      "col": 36,
      "row": 10,
      "n": 2
    },
    {
      "col": 42,
      "row": 12,
      "n": 3
    },
    {
      "col": 52,
      "row": 10,
      "n": 3
    },
    {
      "col": 58,
      "row": 10,
      "n": 2
    },
    {
      "col": 63,
      "row": 12,
      "n": 3
    },
    {
      "col": 66,
      "row": 10,
      "n": 1
    },
    {
      "col": 76,
      "row": 10,
      "n": 3
    },
    {
      "col": 82,
      "row": 9,
      "n": 2
    },
    {
      "col": 86,
      "row": 11,
      "n": 3
    },
    {
      "col": 97,
      "row": 9,
      "n": 3
    },
    {
      "col": 102,
      "row": 8,
      "n": 2
    },
    {
      "col": 107,
      "row": 11,
      "n": 3
    },
    {
      "col": 110,
      "row": 9,
      "n": 1
    },
    {
      "col": 113,
      "row": 11,
      "n": 2
    },
    {
      "col": 120,
      "row": 9,
      "n": 3
    },
    {
      "col": 126,
      "row": 8,
      "n": 2
    },
    {
      "col": 130,
      "row": 12,
      "n": 4
    },
    {
      "col": 138,
      "row": 12,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 72,
      "row": 12
    },
    {
      "col": 116,
      "row": 11
    }
  ],
  "spikes": [
    {
      "col": 24,
      "len": 1
    },
    {
      "col": 66,
      "len": 1
    },
    {
      "col": 110,
      "len": 1
    },
    {
      "col": 135,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [
    {
      "col": 8
    },
    {
      "col": 44
    },
    {
      "col": 64
    },
    {
      "col": 86
    },
    {
      "col": 108
    },
    {
      "col": 132
    }
  ],
  "palms": [
    2,
    18,
    68,
    131
  ],
  "houses": [],
  "decor": [
    {
      "col": 5,
      "key": "qt_lemontree"
    },
    {
      "col": 12,
      "key": "qt_almond"
    },
    {
      "col": 21,
      "key": "qt_mulberry"
    },
    {
      "col": 33,
      "key": "qt_lemontree"
    },
    {
      "col": 47,
      "key": "qt_almond"
    },
    {
      "col": 54,
      "key": "qt_lemontree"
    },
    {
      "col": 78,
      "key": "qt_mulberry"
    },
    {
      "col": 92,
      "key": "qt_lemontree"
    },
    {
      "col": 99,
      "key": "qt_almond"
    },
    {
      "col": 112,
      "key": "qt_mulberry"
    },
    {
      "col": 123,
      "key": "qt_lemontree"
    },
    {
      "col": 140,
      "key": "qt_almond"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 70
  },
  "finish": {
    "col": 144
  }
};
