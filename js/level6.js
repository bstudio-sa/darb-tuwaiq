/*
  المرحلة 6: مرفأ الصيادين (العالم الشرقي)
  ------------------------------------------------------------
  أرصفة خشبية وقوارب صيد تتحرك وتتمايل فوق الماء، وأسماك تقفز من بين المراسي، وسلاطعين على الأرصفة.
  هوية العالم: js/themes/ (الهوية «qatif_port»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level6 = {
  "id": "level6",
  "name": "مرفأ الصيادين",
  "theme": "qatif_port",
  "winTitle": "أحسنت! عبرت مرفأ الصيادين",
  "width": 160,
  "ground": [
    {
      "from": 0,
      "to": 12,
      "top": 13
    },
    {
      "from": 20,
      "to": 30,
      "top": 13
    },
    {
      "from": 35,
      "to": 44,
      "top": 12
    },
    {
      "from": 53,
      "to": 66,
      "top": 13
    },
    {
      "from": 72,
      "to": 84,
      "top": 12
    },
    {
      "from": 93,
      "to": 104,
      "top": 13
    },
    {
      "from": 109,
      "to": 120,
      "top": 11
    },
    {
      "from": 128,
      "to": 159,
      "top": 13
    }
  ],
  "blocks": [
    {
      "col": 78,
      "row": 8,
      "len": 2
    }
  ],
  "movers": [
    {
      "fromCol": 13,
      "toCol": 17,
      "row": 12,
      "len": 2,
      "speed": 70
    },
    {
      "axis": "y",
      "col": 46,
      "fromRow": 12,
      "toRow": 11,
      "len": 2,
      "speed": 22
    },
    {
      "axis": "y",
      "col": 49,
      "fromRow": 11,
      "toRow": 12,
      "len": 2,
      "speed": 22
    },
    {
      "fromCol": 85,
      "toCol": 90,
      "row": 11,
      "len": 2,
      "speed": 80
    },
    {
      "axis": "y",
      "col": 122,
      "fromRow": 11,
      "toRow": 10,
      "len": 2,
      "speed": 24
    },
    {
      "axis": "y",
      "col": 125,
      "fromRow": 12,
      "toRow": 11,
      "len": 2,
      "speed": 24
    }
  ],
  "jumpers": [
    {
      "col": 32,
      "top": 8,
      "period": 2.8
    },
    {
      "col": 48,
      "top": 7,
      "period": 3.2,
      "phase": 0.5
    },
    {
      "col": 69,
      "top": 8,
      "period": 2.6,
      "phase": 0.3
    },
    {
      "col": 106,
      "top": 7,
      "period": 3,
      "phase": 0.6
    }
  ],
  "relics": [
    {
      "col": 26,
      "row": 12
    },
    {
      "col": 79,
      "row": 6
    },
    {
      "col": 88,
      "row": 8
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 12,
      "n": 4
    },
    {
      "col": 9,
      "row": 12,
      "n": 3
    },
    {
      "col": 14,
      "row": 10,
      "n": 3
    },
    {
      "col": 22,
      "row": 12,
      "n": 1
    },
    {
      "col": 23,
      "row": 10,
      "n": 1
    },
    {
      "col": 24,
      "row": 12,
      "n": 2
    },
    {
      "col": 31,
      "row": 10,
      "n": 3
    },
    {
      "col": 36,
      "row": 11,
      "n": 4
    },
    {
      "col": 46,
      "row": 9,
      "n": 2
    },
    {
      "col": 50,
      "row": 9,
      "n": 2
    },
    {
      "col": 55,
      "row": 12,
      "n": 4
    },
    {
      "col": 62,
      "row": 12,
      "n": 3
    },
    {
      "col": 68,
      "row": 9,
      "n": 3
    },
    {
      "col": 74,
      "row": 11,
      "n": 4
    },
    {
      "col": 87,
      "row": 9,
      "n": 3
    },
    {
      "col": 95,
      "row": 12,
      "n": 4
    },
    {
      "col": 101,
      "row": 10,
      "n": 1
    },
    {
      "col": 102,
      "row": 12,
      "n": 1
    },
    {
      "col": 106,
      "row": 9,
      "n": 2
    },
    {
      "col": 111,
      "row": 10,
      "n": 4
    },
    {
      "col": 117,
      "row": 10,
      "n": 2
    },
    {
      "col": 123,
      "row": 8,
      "n": 2
    },
    {
      "col": 126,
      "row": 9,
      "n": 2
    },
    {
      "col": 130,
      "row": 12,
      "n": 4
    },
    {
      "col": 140,
      "row": 12,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 63,
      "row": 12
    },
    {
      "col": 118,
      "row": 10
    }
  ],
  "spikes": [
    {
      "col": 23,
      "len": 1
    },
    {
      "col": 101,
      "len": 1
    },
    {
      "col": 137,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [
    {
      "col": 5
    },
    {
      "col": 24
    },
    {
      "col": 40
    },
    {
      "col": 58
    },
    {
      "col": 80
    },
    {
      "col": 98
    },
    {
      "col": 114
    },
    {
      "col": 134
    },
    {
      "col": 146
    }
  ],
  "palms": [
    1,
    56,
    131
  ],
  "houses": [],
  "decor": [
    {
      "col": 4,
      "key": "qt_net"
    },
    {
      "col": 23,
      "key": "qt_net"
    },
    {
      "col": 38,
      "key": "qt_basket"
    },
    {
      "col": 57,
      "key": "qt_net"
    },
    {
      "col": 76,
      "key": "qt_basket"
    },
    {
      "col": 96,
      "key": "qt_net"
    },
    {
      "col": 112,
      "key": "qt_basket"
    },
    {
      "col": 132,
      "key": "qt_net"
    },
    {
      "col": 145,
      "key": "qt_basket"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 60
  },
  "finish": {
    "col": 154
  }
};
