/*
  المرحلة 9: كورنيش الخبر (العالم الشرقي)
  ------------------------------------------------------------
  الممشى البحري المرتفع والشاطئ المنخفض بينه: المد يغمر الشاطئ ثم ينحسر، فاعبره وقت الجزر. عوّامات تتمايل وقنافذ بحر.
  هوية العالم: js/themes/ (الهوية «khobar»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level9 = {
  "id": "level9",
  "name": "كورنيش الخبر",
  "theme": "khobar",
  "winTitle": "أحسنت! وصلت برج المياه على كورنيش الخبر",
  "width": 170,
  "ground": [
    {
      "from": 0,
      "to": 12,
      "top": 12
    },
    {
      "from": 13,
      "to": 22,
      "top": 14
    },
    {
      "from": 23,
      "to": 30,
      "top": 12
    },
    {
      "from": 31,
      "to": 40,
      "top": 14
    },
    {
      "from": 41,
      "to": 48,
      "top": 11
    },
    {
      "from": 49,
      "to": 58,
      "top": 14
    },
    {
      "from": 59,
      "to": 66,
      "top": 12
    },
    {
      "from": 70,
      "to": 79,
      "top": 12
    },
    {
      "from": 80,
      "to": 90,
      "top": 14
    },
    {
      "from": 91,
      "to": 98,
      "top": 11
    },
    {
      "from": 103,
      "to": 110,
      "top": 12
    },
    {
      "from": 111,
      "to": 124,
      "top": 14
    },
    {
      "from": 125,
      "to": 132,
      "top": 11
    },
    {
      "from": 133,
      "to": 140,
      "top": 14
    },
    {
      "from": 141,
      "to": 169,
      "top": 12
    }
  ],
  "blocks": [
    {
      "col": 84,
      "row": 10,
      "len": 3
    },
    {
      "col": 117,
      "row": 9,
      "len": 2
    },
    {
      "col": 45,
      "row": 7,
      "len": 2
    }
  ],
  "movers": [
    {
      "axis": "y",
      "col": 67,
      "fromRow": 12,
      "toRow": 11,
      "len": 2,
      "speed": 20
    },
    {
      "axis": "y",
      "col": 100,
      "fromRow": 12,
      "toRow": 11,
      "len": 2,
      "speed": 22
    }
  ],
  "tides": [
    {
      "from": 13,
      "to": 22,
      "low": 15.2,
      "high": 12.8,
      "period": 9
    },
    {
      "from": 31,
      "to": 40,
      "low": 15.2,
      "high": 12.8,
      "period": 9,
      "phase": 0.3
    },
    {
      "from": 49,
      "to": 58,
      "low": 15.2,
      "high": 12.6,
      "period": 8,
      "phase": 0.55
    },
    {
      "from": 80,
      "to": 90,
      "low": 15.2,
      "high": 12.6,
      "period": 8,
      "phase": 0.15
    },
    {
      "from": 111,
      "to": 124,
      "low": 15.2,
      "high": 12.5,
      "period": 10,
      "phase": 0.4
    },
    {
      "from": 133,
      "to": 140,
      "low": 15.2,
      "high": 12.5,
      "period": 7,
      "phase": 0.7
    }
  ],
  "relics": [
    {
      "col": 27,
      "row": 11
    },
    {
      "col": 46,
      "row": 5
    },
    {
      "col": 118,
      "row": 7
    }
  ],
  "coins": [
    {
      "col": 2,
      "row": 11,
      "n": 4
    },
    {
      "col": 15,
      "row": 13,
      "n": 4
    },
    {
      "col": 20,
      "row": 13,
      "n": 2
    },
    {
      "col": 24,
      "row": 11,
      "n": 4
    },
    {
      "col": 33,
      "row": 13,
      "n": 4
    },
    {
      "col": 38,
      "row": 13,
      "n": 2
    },
    {
      "col": 42,
      "row": 10,
      "n": 4
    },
    {
      "col": 51,
      "row": 13,
      "n": 4
    },
    {
      "col": 56,
      "row": 13,
      "n": 2
    },
    {
      "col": 60,
      "row": 11,
      "n": 2
    },
    {
      "col": 62,
      "row": 9,
      "n": 1
    },
    {
      "col": 63,
      "row": 11,
      "n": 1
    },
    {
      "col": 67,
      "row": 9,
      "n": 2
    },
    {
      "col": 71,
      "row": 11,
      "n": 4
    },
    {
      "col": 82,
      "row": 13,
      "n": 3
    },
    {
      "col": 85,
      "row": 9,
      "n": 3
    },
    {
      "col": 92,
      "row": 10,
      "n": 2
    },
    {
      "col": 94,
      "row": 8,
      "n": 1
    },
    {
      "col": 95,
      "row": 10,
      "n": 1
    },
    {
      "col": 100,
      "row": 9,
      "n": 2
    },
    {
      "col": 104,
      "row": 11,
      "n": 2
    },
    {
      "col": 106,
      "row": 9,
      "n": 1
    },
    {
      "col": 107,
      "row": 11,
      "n": 1
    },
    {
      "col": 113,
      "row": 13,
      "n": 3
    },
    {
      "col": 121,
      "row": 13,
      "n": 3
    },
    {
      "col": 126,
      "row": 10,
      "n": 3
    },
    {
      "col": 129,
      "row": 8,
      "n": 1
    },
    {
      "col": 135,
      "row": 13,
      "n": 3
    },
    {
      "col": 143,
      "row": 11,
      "n": 3
    },
    {
      "col": 155,
      "row": 11,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 63,
      "row": 11
    },
    {
      "col": 128,
      "row": 10
    }
  ],
  "spikes": [
    {
      "col": 28,
      "len": 1
    },
    {
      "col": 62,
      "len": 1
    },
    {
      "col": 94,
      "len": 1
    },
    {
      "col": 106,
      "len": 1
    },
    {
      "col": 129,
      "len": 1
    },
    {
      "col": 150,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [
    {
      "col": 6
    },
    {
      "col": 26
    },
    {
      "col": 44
    },
    {
      "col": 64
    },
    {
      "col": 74
    },
    {
      "col": 95
    },
    {
      "col": 107
    },
    {
      "col": 128
    },
    {
      "col": 146
    },
    {
      "col": 160
    }
  ],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 3,
      "key": "kh_palm"
    },
    {
      "col": 9,
      "key": "kh_lamp"
    },
    {
      "col": 25,
      "key": "kh_palm"
    },
    {
      "col": 43,
      "key": "kh_lamp"
    },
    {
      "col": 61,
      "key": "kh_palm"
    },
    {
      "col": 73,
      "key": "kh_lamp"
    },
    {
      "col": 93,
      "key": "kh_palm"
    },
    {
      "col": 105,
      "key": "kh_lamp"
    },
    {
      "col": 127,
      "key": "kh_palm"
    },
    {
      "col": 144,
      "key": "kh_lamp"
    },
    {
      "col": 152,
      "key": "kh_palm"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 75
  },
  "finish": {
    "col": 164
  }
};
