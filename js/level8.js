/*
  المرحلة 8: واجهة إثراء (العالم الشرقي)
  ------------------------------------------------------------
  في الظهران حول مبنى إثراء: ساحات حجرية، كتل بأحزمة فولاذية، مصاعد زجاجية تطلع وتنزل، وحواف زجاج يُقفز إليها من تحت.
  هوية العالم: js/themes/ (الهوية «ithra»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level8 = {
  "id": "level8",
  "name": "واجهة إثراء",
  "theme": "ithra",
  "winTitle": "أحسنت! وصلت مدخل إثراء في الظهران",
  "width": 160,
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
      "from": 29,
      "to": 36,
      "top": 12
    },
    {
      "from": 37,
      "to": 44,
      "top": 9
    },
    {
      "from": 51,
      "to": 58,
      "top": 11
    },
    {
      "from": 59,
      "to": 70,
      "top": 14
    },
    {
      "from": 71,
      "to": 76,
      "top": 11
    },
    {
      "from": 84,
      "to": 92,
      "top": 8
    },
    {
      "from": 93,
      "to": 100,
      "top": 12
    },
    {
      "from": 107,
      "to": 114,
      "top": 10
    },
    {
      "from": 115,
      "to": 124,
      "top": 13
    },
    {
      "from": 131,
      "to": 138,
      "top": 9
    },
    {
      "from": 139,
      "to": 159,
      "top": 13
    }
  ],
  "blocks": [
    {
      "col": 40,
      "row": 5,
      "len": 3
    },
    {
      "col": 87,
      "row": 4,
      "len": 3
    },
    {
      "col": 134,
      "row": 5,
      "len": 2
    }
  ],
  "beams": [
    {
      "col": 47,
      "row": 10,
      "len": 2
    },
    {
      "col": 78,
      "row": 12,
      "len": 2
    },
    {
      "col": 80,
      "row": 10,
      "len": 2
    },
    {
      "col": 128,
      "row": 11,
      "len": 2
    }
  ],
  "movers": [
    {
      "axis": "y",
      "col": 24,
      "fromRow": 13,
      "toRow": 10,
      "len": 3,
      "speed": 55
    },
    {
      "axis": "y",
      "col": 45,
      "fromRow": 12,
      "toRow": 8,
      "len": 2,
      "speed": 50
    },
    {
      "axis": "y",
      "col": 102,
      "fromRow": 13,
      "toRow": 9,
      "len": 3,
      "speed": 60
    },
    {
      "axis": "y",
      "col": 126,
      "fromRow": 13,
      "toRow": 8,
      "len": 2,
      "speed": 55
    }
  ],
  "relics": [
    {
      "col": 63,
      "row": 13
    },
    {
      "col": 41,
      "row": 3
    },
    {
      "col": 88,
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
      "col": 10,
      "row": 13,
      "n": 3
    },
    {
      "col": 16,
      "row": 11,
      "n": 3
    },
    {
      "col": 19,
      "row": 9,
      "n": 1
    },
    {
      "col": 25,
      "row": 9,
      "n": 3
    },
    {
      "col": 31,
      "row": 11,
      "n": 4
    },
    {
      "col": 38,
      "row": 8,
      "n": 4
    },
    {
      "col": 48,
      "row": 9,
      "n": 2
    },
    {
      "col": 53,
      "row": 10,
      "n": 2
    },
    {
      "col": 55,
      "row": 8,
      "n": 1
    },
    {
      "col": 56,
      "row": 10,
      "n": 1
    },
    {
      "col": 61,
      "row": 13,
      "n": 4
    },
    {
      "col": 67,
      "row": 13,
      "n": 1
    },
    {
      "col": 68,
      "row": 11,
      "n": 1
    },
    {
      "col": 69,
      "row": 13,
      "n": 1
    },
    {
      "col": 72,
      "row": 10,
      "n": 4
    },
    {
      "col": 79,
      "row": 9,
      "n": 2
    },
    {
      "col": 85,
      "row": 7,
      "n": 4
    },
    {
      "col": 94,
      "row": 11,
      "n": 3
    },
    {
      "col": 97,
      "row": 9,
      "n": 1
    },
    {
      "col": 103,
      "row": 8,
      "n": 3
    },
    {
      "col": 109,
      "row": 9,
      "n": 4
    },
    {
      "col": 117,
      "row": 12,
      "n": 2
    },
    {
      "col": 119,
      "row": 10,
      "n": 1
    },
    {
      "col": 120,
      "row": 12,
      "n": 1
    },
    {
      "col": 127,
      "row": 10,
      "n": 2
    },
    {
      "col": 132,
      "row": 8,
      "n": 4
    },
    {
      "col": 141,
      "row": 12,
      "n": 4
    },
    {
      "col": 150,
      "row": 12,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 66,
      "row": 13
    },
    {
      "col": 121,
      "row": 12
    }
  ],
  "spikes": [
    {
      "col": 19,
      "len": 1
    },
    {
      "col": 55,
      "len": 1
    },
    {
      "col": 68,
      "len": 1
    },
    {
      "col": 97,
      "len": 1
    },
    {
      "col": 119,
      "len": 1
    },
    {
      "col": 146,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [
    {
      "col": 8
    },
    {
      "col": 33
    },
    {
      "col": 64
    },
    {
      "col": 74
    },
    {
      "col": 96
    },
    {
      "col": 118
    },
    {
      "col": 144
    },
    {
      "col": 153
    }
  ],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 5,
      "key": "it_planter"
    },
    {
      "col": 17,
      "key": "it_bench"
    },
    {
      "col": 32,
      "key": "it_planter"
    },
    {
      "col": 53,
      "key": "it_bench"
    },
    {
      "col": 62,
      "key": "it_planter"
    },
    {
      "col": 73,
      "key": "it_planter"
    },
    {
      "col": 95,
      "key": "it_bench"
    },
    {
      "col": 111,
      "key": "it_planter"
    },
    {
      "col": 122,
      "key": "it_bench"
    },
    {
      "col": 142,
      "key": "it_planter"
    },
    {
      "col": 152,
      "key": "it_bench"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 64
  },
  "finish": {
    "col": 154
  }
};
