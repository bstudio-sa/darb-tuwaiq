/*
  المرحلة 10: ميناء الدمام (العالم الشرقي)
  ------------------------------------------------------------
  أرصفة الميناء: سيور نقل تدفعك للأمام أو للخلف، حاويات تحملها الرافعات فوق الماء، رافعات عمودية، ومراسٍ حادة وسلاطعين.
  هوية العالم: js/themes/ (الهوية «dammam»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level10 = {
  "id": "level10",
  "name": "ميناء الدمام",
  "theme": "dammam",
  "winTitle": "أحسنت! خرجت من بوابة ميناء الدمام",
  "width": 175,
  "ground": [
    {
      "from": 0,
      "to": 12,
      "top": 13
    },
    {
      "from": 13,
      "to": 24,
      "top": 13
    },
    {
      "from": 32,
      "to": 44,
      "top": 12
    },
    {
      "from": 45,
      "to": 50,
      "top": 9
    },
    {
      "from": 51,
      "to": 60,
      "top": 12
    },
    {
      "from": 68,
      "to": 84,
      "top": 13
    },
    {
      "from": 85,
      "to": 90,
      "top": 10
    },
    {
      "from": 97,
      "to": 108,
      "top": 12
    },
    {
      "from": 109,
      "to": 114,
      "top": 9
    },
    {
      "from": 121,
      "to": 132,
      "top": 12
    },
    {
      "from": 133,
      "to": 140,
      "top": 10
    },
    {
      "from": 147,
      "to": 174,
      "top": 13
    }
  ],
  "blocks": [
    {
      "col": 36,
      "row": 9,
      "len": 2
    },
    {
      "col": 39,
      "row": 7,
      "len": 2
    },
    {
      "col": 76,
      "row": 10,
      "len": 2
    },
    {
      "col": 78,
      "row": 8,
      "len": 2
    },
    {
      "col": 80,
      "row": 6,
      "len": 2
    },
    {
      "col": 126,
      "row": 9,
      "len": 2
    },
    {
      "col": 128,
      "row": 7,
      "len": 3
    }
  ],
  "movers": [
    {
      "fromCol": 25,
      "toCol": 29,
      "row": 11,
      "len": 3,
      "speed": 75
    },
    {
      "fromCol": 61,
      "toCol": 65,
      "row": 11,
      "len": 3,
      "speed": 80
    },
    {
      "axis": "y",
      "col": 93,
      "fromRow": 12,
      "toRow": 8,
      "len": 2,
      "speed": 55
    },
    {
      "fromCol": 115,
      "toCol": 118,
      "row": 9,
      "len": 2,
      "speed": 85
    },
    {
      "axis": "y",
      "col": 143,
      "fromRow": 12,
      "toRow": 8,
      "len": 2,
      "speed": 60
    }
  ],
  "conveyors": [
    {
      "from": 4,
      "to": 12,
      "dir": 1,
      "speed": 110
    },
    {
      "from": 14,
      "to": 23,
      "dir": -1,
      "speed": 90
    },
    {
      "from": 52,
      "to": 59,
      "dir": 1,
      "speed": 120
    },
    {
      "from": 69,
      "to": 75,
      "dir": -1,
      "speed": 110
    },
    {
      "from": 98,
      "to": 107,
      "dir": -1,
      "speed": 100
    },
    {
      "from": 148,
      "to": 160,
      "dir": 1,
      "speed": 130
    }
  ],
  "relics": [
    {
      "col": 55,
      "row": 11
    },
    {
      "col": 81,
      "row": 4
    },
    {
      "col": 129,
      "row": 5
    }
  ],
  "coins": [
    {
      "col": 2,
      "row": 12,
      "n": 4
    },
    {
      "col": 8,
      "row": 12,
      "n": 4
    },
    {
      "col": 15,
      "row": 12,
      "n": 4
    },
    {
      "col": 21,
      "row": 12,
      "n": 2
    },
    {
      "col": 26,
      "row": 9,
      "n": 3
    },
    {
      "col": 33,
      "row": 11,
      "n": 4
    },
    {
      "col": 46,
      "row": 8,
      "n": 3
    },
    {
      "col": 53,
      "row": 11,
      "n": 2
    },
    {
      "col": 57,
      "row": 11,
      "n": 1
    },
    {
      "col": 58,
      "row": 9,
      "n": 1
    },
    {
      "col": 62,
      "row": 9,
      "n": 3
    },
    {
      "col": 70,
      "row": 12,
      "n": 4
    },
    {
      "col": 77,
      "row": 9,
      "n": 2
    },
    {
      "col": 85,
      "row": 9,
      "n": 4
    },
    {
      "col": 93,
      "row": 7,
      "n": 2
    },
    {
      "col": 99,
      "row": 11,
      "n": 4
    },
    {
      "col": 105,
      "row": 11,
      "n": 2
    },
    {
      "col": 110,
      "row": 8,
      "n": 3
    },
    {
      "col": 116,
      "row": 7,
      "n": 2
    },
    {
      "col": 122,
      "row": 11,
      "n": 2
    },
    {
      "col": 124,
      "row": 9,
      "n": 1
    },
    {
      "col": 125,
      "row": 11,
      "n": 1
    },
    {
      "col": 134,
      "row": 9,
      "n": 4
    },
    {
      "col": 143,
      "row": 6,
      "n": 2
    },
    {
      "col": 149,
      "row": 12,
      "n": 4
    },
    {
      "col": 158,
      "row": 12,
      "n": 4
    }
  ],
  "dates": [
    {
      "col": 72,
      "row": 12
    },
    {
      "col": 137,
      "row": 9
    }
  ],
  "spikes": [
    {
      "col": 42,
      "len": 1
    },
    {
      "col": 58,
      "len": 1
    },
    {
      "col": 82,
      "len": 1
    },
    {
      "col": 104,
      "len": 1
    },
    {
      "col": 124,
      "len": 1
    },
    {
      "col": 154,
      "len": 1
    },
    {
      "col": 165,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [
    {
      "col": 10
    },
    {
      "col": 20
    },
    {
      "col": 40
    },
    {
      "col": 56
    },
    {
      "col": 72
    },
    {
      "col": 88
    },
    {
      "col": 100
    },
    {
      "col": 112
    },
    {
      "col": 124
    },
    {
      "col": 138
    },
    {
      "col": 152
    },
    {
      "col": 166
    }
  ],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 2,
      "key": "dm_bollard"
    },
    {
      "col": 17,
      "key": "dm_crane"
    },
    {
      "col": 34,
      "key": "dm_bollard"
    },
    {
      "col": 57,
      "key": "dm_bollard"
    },
    {
      "col": 73,
      "key": "dm_crane"
    },
    {
      "col": 101,
      "key": "dm_bollard"
    },
    {
      "col": 124,
      "key": "dm_bollard"
    },
    {
      "col": 150,
      "key": "dm_crane"
    },
    {
      "col": 162,
      "key": "dm_bollard"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 83
  },
  "finish": {
    "col": 169
  }
};
