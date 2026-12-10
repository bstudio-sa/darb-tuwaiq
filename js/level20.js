/*
  المرحلة 20: ساحل القنفذة (عالم مكة المكرمة)
  ------------------------------------------------------------
  الختام على ساحل القنفذة: المد يغمر الممرات الرملية فتسبح، والجزر يكشفها فتمشي عليها؛ جذوع طافية ترتفع مع المد وتوصلك لجزر عالية؛ غابات مانجروف وجزر صغيرة وطيور بلشون، وغروب يلوّن السماء قرب النهاية.
  هوية العالم: js/themes/ (الهوية «qunfudhah»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level20 = {
  "id": "level20",
  "name": "ساحل القنفذة",
  "theme": "qunfudhah",
  "winTitle": "أحسنت! وصلت عريش الصياد مع الغروب وأكملت عالم مكة المكرمة",
  "width": 200,
  "ground": [
    {
      "from": 0,
      "to": 18,
      "top": 12
    },
    {
      "from": 19,
      "to": 30,
      "top": 14
    },
    {
      "from": 31,
      "to": 34,
      "top": 16
    },
    {
      "from": 35,
      "to": 44,
      "top": 14
    },
    {
      "from": 45,
      "to": 58,
      "top": 15
    },
    {
      "from": 59,
      "to": 72,
      "top": 11
    },
    {
      "from": 73,
      "to": 87,
      "top": 16
    },
    {
      "from": 88,
      "to": 91,
      "top": 9
    },
    {
      "from": 92,
      "to": 103,
      "top": 16
    },
    {
      "from": 104,
      "to": 107,
      "top": 8
    },
    {
      "from": 108,
      "to": 118,
      "top": 16
    },
    {
      "from": 119,
      "to": 140,
      "top": 11
    },
    {
      "from": 141,
      "to": 150,
      "top": 14
    },
    {
      "from": 151,
      "to": 155,
      "top": 16
    },
    {
      "from": 156,
      "to": 166,
      "top": 14
    },
    {
      "from": 167,
      "to": 175,
      "top": 15
    },
    {
      "from": 176,
      "to": 199,
      "top": 12
    }
  ],
  "blocks": [
    {
      "col": 40,
      "row": 10,
      "len": 1
    },
    {
      "col": 55,
      "row": 11,
      "len": 2
    }
  ],
  "beams": [
    {
      "col": 62,
      "row": 8,
      "len": 2
    },
    {
      "col": 66,
      "row": 6,
      "len": 2
    },
    {
      "col": 122,
      "row": 8,
      "len": 2
    },
    {
      "col": 170,
      "row": 11,
      "len": 2
    },
    {
      "col": 44,
      "row": 11,
      "len": 2
    }
  ],
  "water": [
    {
      "from": 19,
      "to": 58,
      "surface": 15.5,
      "tide": {
        "low": 15.6,
        "high": 11.6,
        "period": 12,
        "phase": 0
      }
    },
    {
      "from": 73,
      "to": 118,
      "surface": 13,
      "tide": {
        "low": 13.6,
        "high": 10.4,
        "period": 12,
        "phase": 0.25
      }
    },
    {
      "from": 141,
      "to": 175,
      "surface": 15.5,
      "tide": {
        "low": 15.6,
        "high": 12.2,
        "period": 11,
        "phase": 0.5
      }
    }
  ],
  "bubbles": [
    {
      "col": 85
    },
    {
      "col": 110
    }
  ],
  "floaters": [
    {
      "col": 39,
      "len": 2,
      "water": 0
    },
    {
      "col": 80,
      "len": 2,
      "water": 1
    },
    {
      "col": 97,
      "len": 2,
      "water": 1
    },
    {
      "col": 112,
      "len": 2,
      "water": 1
    },
    {
      "col": 160,
      "len": 2,
      "water": 2
    }
  ],
  "jellies": [
    {
      "col": 78,
      "top": 13,
      "bottom": 15,
      "period": 5
    },
    {
      "col": 100,
      "top": 13,
      "bottom": 15,
      "period": 4.5,
      "phase": 0.4
    },
    {
      "col": 115,
      "top": 12,
      "bottom": 15,
      "period": 5,
      "phase": 0.7
    },
    {
      "col": 153,
      "top": 14,
      "bottom": 16,
      "period": 4
    }
  ],
  "sunset": [
    {
      "from": 140,
      "to": 190
    }
  ],
  "creatures": [
    {
      "type": "heron",
      "from": 120,
      "to": 124
    },
    {
      "type": "heron",
      "from": 60,
      "to": 64
    },
    {
      "type": "heron",
      "from": 180,
      "to": 184
    },
    {
      "type": "heron",
      "from": 133,
      "to": 137
    }
  ],
  "tileZones": [
    {
      "from": 59,
      "to": 72,
      "top": "qn_mud",
      "fill": "qn_fill"
    },
    {
      "from": 88,
      "to": 91,
      "top": "qn_rock",
      "fill": "qn_rock"
    },
    {
      "from": 104,
      "to": 107,
      "top": "qn_rock",
      "fill": "qn_rock"
    }
  ],
  "relics": [
    {
      "col": 65,
      "row": 10
    },
    {
      "col": 105,
      "row": 7
    },
    {
      "col": 153,
      "row": 15
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 11,
      "n": 3
    },
    {
      "col": 10,
      "row": 11,
      "n": 3
    },
    {
      "col": 20,
      "row": 13,
      "n": 3
    },
    {
      "col": 27,
      "row": 13,
      "n": 3
    },
    {
      "col": 32,
      "row": 15,
      "n": 2
    },
    {
      "col": 36,
      "row": 13,
      "n": 2
    },
    {
      "col": 38,
      "row": 11,
      "n": 1
    },
    {
      "col": 39,
      "row": 13,
      "n": 1
    },
    {
      "col": 41,
      "row": 9,
      "n": 2
    },
    {
      "col": 47,
      "row": 14,
      "n": 3
    },
    {
      "col": 50,
      "row": 12,
      "n": 1
    },
    {
      "col": 55,
      "row": 10,
      "n": 2
    },
    {
      "col": 60,
      "row": 10,
      "n": 3
    },
    {
      "col": 63,
      "row": 7,
      "n": 2
    },
    {
      "col": 68,
      "row": 10,
      "n": 3
    },
    {
      "col": 75,
      "row": 14,
      "n": 3
    },
    {
      "col": 82,
      "row": 12,
      "n": 3
    },
    {
      "col": 89,
      "row": 8,
      "n": 3
    },
    {
      "col": 95,
      "row": 14,
      "n": 3
    },
    {
      "col": 101,
      "row": 12,
      "n": 3
    },
    {
      "col": 105,
      "row": 7,
      "n": 1
    },
    {
      "col": 109,
      "row": 14,
      "n": 2
    },
    {
      "col": 116,
      "row": 12,
      "n": 2
    },
    {
      "col": 120,
      "row": 10,
      "n": 2
    },
    {
      "col": 126,
      "row": 10,
      "n": 2
    },
    {
      "col": 134,
      "row": 10,
      "n": 2
    },
    {
      "col": 142,
      "row": 13,
      "n": 2
    },
    {
      "col": 145,
      "row": 11,
      "n": 1
    },
    {
      "col": 148,
      "row": 13,
      "n": 2
    },
    {
      "col": 157,
      "row": 13,
      "n": 2
    },
    {
      "col": 163,
      "row": 13,
      "n": 2
    },
    {
      "col": 168,
      "row": 14,
      "n": 2
    },
    {
      "col": 177,
      "row": 11,
      "n": 2
    },
    {
      "col": 186,
      "row": 11,
      "n": 2
    }
  ],
  "dates": [
    {
      "col": 70,
      "row": 10
    },
    {
      "col": 130,
      "row": 10
    }
  ],
  "spikes": [
    {
      "col": 14,
      "len": 1
    },
    {
      "col": 24,
      "len": 1
    },
    {
      "col": 38,
      "len": 1
    },
    {
      "col": 50,
      "len": 1
    },
    {
      "col": 79,
      "len": 1
    },
    {
      "col": 99,
      "len": 1
    },
    {
      "col": 114,
      "len": 1
    },
    {
      "col": 133,
      "len": 1
    },
    {
      "col": 145,
      "len": 1
    },
    {
      "col": 162,
      "len": 1
    },
    {
      "col": 190,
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
      "key": "qn_mangrove"
    },
    {
      "col": 16,
      "key": "qn_boat"
    },
    {
      "col": 61,
      "key": "qn_mangrove"
    },
    {
      "col": 70,
      "key": "qn_mangrove"
    },
    {
      "col": 89,
      "key": "qn_mangrove"
    },
    {
      "col": 121,
      "key": "qn_mangrove"
    },
    {
      "col": 138,
      "key": "qn_boat"
    },
    {
      "col": 178,
      "key": "qn_mangrove"
    },
    {
      "col": 187,
      "key": "qn_mangrove"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 127
  },
  "finish": {
    "col": 193
  }
};
