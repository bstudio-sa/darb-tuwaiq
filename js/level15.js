/*
  المرحلة 15: جبال الهدا (عالم مكة المكرمة)
  ------------------------------------------------------------
  جبال الهدا الشاهقة والضباب: عربات التلفريك هي الطريق الوحيد عبر الأودية الواسعة (انتظرها في المحطة)، وقرود البابون تمشي على المرتفعات وتدفعك دفعة خفيفة بلا ضرر.
  هوية العالم: js/themes/ (الهوية «taif_hada»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level15 = {
  "id": "level15",
  "name": "جبال الهدا",
  "theme": "taif_hada",
  "winTitle": "أحسنت! وصلت قمة الهدا بالتلفريك",
  "width": 172,
  "ground": [
    {
      "from": 0,
      "to": 12,
      "top": 14
    },
    {
      "from": 13,
      "to": 20,
      "top": 13
    },
    {
      "from": 21,
      "to": 30,
      "top": 12
    },
    {
      "from": 46,
      "to": 58,
      "top": 8
    },
    {
      "from": 59,
      "to": 64,
      "top": 10
    },
    {
      "from": 65,
      "to": 72,
      "top": 12
    },
    {
      "from": 76,
      "to": 88,
      "top": 11
    },
    {
      "from": 89,
      "to": 94,
      "top": 9
    },
    {
      "from": 114,
      "to": 124,
      "top": 12
    },
    {
      "from": 125,
      "to": 130,
      "top": 11
    },
    {
      "from": 134,
      "to": 142,
      "top": 11
    },
    {
      "from": 143,
      "to": 150,
      "top": 9
    },
    {
      "from": 162,
      "to": 171,
      "top": 6
    }
  ],
  "blocks": [
    {
      "col": 80,
      "row": 7,
      "len": 2
    },
    {
      "col": 83,
      "row": 4,
      "len": 2
    },
    {
      "col": 136,
      "row": 7,
      "len": 2
    },
    {
      "col": 53,
      "row": 5,
      "len": 1
    }
  ],
  "movers": [
    {
      "axis": "path",
      "x1": 31,
      "y1": 12,
      "x2": 44,
      "y2": 8,
      "len": 2,
      "speed": 95,
      "pause": 1.1
    },
    {
      "axis": "path",
      "x1": 95,
      "y1": 9,
      "x2": 112,
      "y2": 12,
      "len": 2,
      "speed": 95,
      "pause": 1.1
    },
    {
      "axis": "path",
      "x1": 151,
      "y1": 9,
      "x2": 160,
      "y2": 6,
      "len": 2,
      "speed": 85,
      "pause": 1.2
    }
  ],
  "crumbles": [
    {
      "col": 131,
      "row": 11,
      "len": 3
    },
    {
      "col": 73,
      "row": 12,
      "len": 2
    }
  ],
  "creatures": [
    {
      "type": "baboon",
      "from": 48,
      "to": 56
    },
    {
      "type": "baboon",
      "from": 78,
      "to": 86
    },
    {
      "type": "baboon",
      "from": 116,
      "to": 122
    }
  ],
  "relics": [
    {
      "col": 50,
      "row": 7
    },
    {
      "col": 84,
      "row": 2
    },
    {
      "col": 137,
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
      "n": 2
    },
    {
      "col": 14,
      "row": 12,
      "n": 3
    },
    {
      "col": 17,
      "row": 10,
      "n": 1
    },
    {
      "col": 22,
      "row": 11,
      "n": 4
    },
    {
      "col": 28,
      "row": 11,
      "n": 2
    },
    {
      "col": 36,
      "row": 9,
      "n": 3
    },
    {
      "col": 47,
      "row": 7,
      "n": 3
    },
    {
      "col": 55,
      "row": 7,
      "n": 1
    },
    {
      "col": 56,
      "row": 5,
      "n": 1
    },
    {
      "col": 60,
      "row": 9,
      "n": 3
    },
    {
      "col": 66,
      "row": 11,
      "n": 3
    },
    {
      "col": 69,
      "row": 9,
      "n": 1
    },
    {
      "col": 74,
      "row": 11,
      "n": 2
    },
    {
      "col": 77,
      "row": 10,
      "n": 4
    },
    {
      "col": 81,
      "row": 6,
      "n": 2
    },
    {
      "col": 86,
      "row": 10,
      "n": 2
    },
    {
      "col": 90,
      "row": 8,
      "n": 3
    },
    {
      "col": 100,
      "row": 8,
      "n": 3
    },
    {
      "col": 108,
      "row": 10,
      "n": 3
    },
    {
      "col": 115,
      "row": 11,
      "n": 3
    },
    {
      "col": 118,
      "row": 9,
      "n": 1
    },
    {
      "col": 126,
      "row": 10,
      "n": 3
    },
    {
      "col": 131,
      "row": 10,
      "n": 3
    },
    {
      "col": 135,
      "row": 10,
      "n": 4
    },
    {
      "col": 141,
      "row": 10,
      "n": 1
    },
    {
      "col": 144,
      "row": 8,
      "n": 3
    },
    {
      "col": 147,
      "row": 6,
      "n": 1
    },
    {
      "col": 155,
      "row": 6,
      "n": 3
    },
    {
      "col": 163,
      "row": 5,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 62,
      "row": 9
    },
    {
      "col": 121,
      "row": 11
    }
  ],
  "spikes": [
    {
      "col": 17,
      "len": 1
    },
    {
      "col": 56,
      "len": 1
    },
    {
      "col": 69,
      "len": 1
    },
    {
      "col": 118,
      "len": 1
    },
    {
      "col": 140,
      "len": 1
    },
    {
      "col": 147,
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
      "key": "ta_cairn"
    },
    {
      "col": 24,
      "key": "ta_cairn"
    },
    {
      "col": 68,
      "key": "ta_cairn"
    },
    {
      "col": 128,
      "key": "ta_cairn"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 78
  },
  "finish": {
    "col": 167
  }
};
