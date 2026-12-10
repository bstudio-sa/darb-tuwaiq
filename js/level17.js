/*
  المرحلة 17: دروب مكة (عالم مكة المكرمة)
  ------------------------------------------------------------
  جبال مكة الجرانيتية وأوديتها ودرجها الحجري وبيوتها الحجازية القديمة: تسلّق وتنقّل بين المرتفعات، وطرق مختصرة عالية فوق الجدران. لا أعداء هنا؛ التحدي من التضاريس فقط.
  هوية العالم: js/themes/ (الهوية «makkah»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level17 = {
  "id": "level17",
  "name": "دروب مكة",
  "theme": "makkah",
  "winTitle": "أحسنت! عبرت دروب مكة الجبلية",
  "width": 175,
  "ground": [
    {
      "from": 0,
      "to": 10,
      "top": 14
    },
    {
      "from": 11,
      "to": 16,
      "top": 12
    },
    {
      "from": 17,
      "to": 22,
      "top": 10
    },
    {
      "from": 23,
      "to": 30,
      "top": 9
    },
    {
      "from": 34,
      "to": 44,
      "top": 10
    },
    {
      "from": 45,
      "to": 48,
      "top": 7
    },
    {
      "from": 49,
      "to": 58,
      "top": 7
    },
    {
      "from": 59,
      "to": 64,
      "top": 10
    },
    {
      "from": 69,
      "to": 80,
      "top": 11
    },
    {
      "from": 81,
      "to": 84,
      "top": 8
    },
    {
      "from": 85,
      "to": 96,
      "top": 8
    },
    {
      "from": 97,
      "to": 102,
      "top": 11
    },
    {
      "from": 103,
      "to": 108,
      "top": 13
    },
    {
      "from": 109,
      "to": 114,
      "top": 11
    },
    {
      "from": 115,
      "to": 118,
      "top": 8
    },
    {
      "from": 119,
      "to": 130,
      "top": 6
    },
    {
      "from": 131,
      "to": 136,
      "top": 9
    },
    {
      "from": 137,
      "to": 150,
      "top": 12
    },
    {
      "from": 154,
      "to": 174,
      "top": 12
    }
  ],
  "blocks": [
    {
      "col": 60,
      "row": 4,
      "len": 2
    },
    {
      "col": 60,
      "row": 5,
      "len": 2
    },
    {
      "col": 60,
      "row": 6,
      "len": 2
    },
    {
      "col": 92,
      "row": 4,
      "len": 2
    },
    {
      "col": 99,
      "row": 7,
      "len": 1
    },
    {
      "col": 99,
      "row": 8,
      "len": 1
    },
    {
      "col": 99,
      "row": 9,
      "len": 1
    },
    {
      "col": 99,
      "row": 10,
      "len": 1
    },
    {
      "col": 124,
      "row": 3,
      "len": 2
    },
    {
      "col": 141,
      "row": 9,
      "len": 2
    },
    {
      "col": 144,
      "row": 6,
      "len": 2
    }
  ],
  "beams": [
    {
      "col": 26,
      "row": 6,
      "len": 2
    },
    {
      "col": 29,
      "row": 4,
      "len": 2
    },
    {
      "col": 87,
      "row": 5,
      "len": 2
    },
    {
      "col": 105,
      "row": 10,
      "len": 2
    },
    {
      "col": 111,
      "row": 8,
      "len": 2
    }
  ],
  "crumbles": [
    {
      "col": 65,
      "row": 10,
      "len": 2
    },
    {
      "col": 67,
      "row": 11,
      "len": 2
    },
    {
      "col": 32,
      "row": 9,
      "len": 1
    },
    {
      "col": 151,
      "row": 12,
      "len": 3
    }
  ],
  "creatures": [
    {
      "type": "goat",
      "from": 50,
      "to": 57
    },
    {
      "type": "goat",
      "from": 120,
      "to": 129
    },
    {
      "type": "goat",
      "from": 139,
      "to": 148
    }
  ],
  "relics": [
    {
      "col": 40,
      "row": 9
    },
    {
      "col": 93,
      "row": 2
    },
    {
      "col": 125,
      "row": 1
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 13,
      "n": 3
    },
    {
      "col": 8,
      "row": 11,
      "n": 1
    },
    {
      "col": 9,
      "row": 13,
      "n": 1
    },
    {
      "col": 12,
      "row": 11,
      "n": 3
    },
    {
      "col": 18,
      "row": 9,
      "n": 3
    },
    {
      "col": 24,
      "row": 8,
      "n": 3
    },
    {
      "col": 27,
      "row": 5,
      "n": 2
    },
    {
      "col": 30,
      "row": 3,
      "n": 2
    },
    {
      "col": 35,
      "row": 9,
      "n": 3
    },
    {
      "col": 41,
      "row": 9,
      "n": 3
    },
    {
      "col": 46,
      "row": 6,
      "n": 2
    },
    {
      "col": 50,
      "row": 6,
      "n": 2
    },
    {
      "col": 53,
      "row": 4,
      "n": 1
    },
    {
      "col": 55,
      "row": 6,
      "n": 2
    },
    {
      "col": 60,
      "row": 3,
      "n": 2
    },
    {
      "col": 66,
      "row": 9,
      "n": 2
    },
    {
      "col": 70,
      "row": 10,
      "n": 2
    },
    {
      "col": 76,
      "row": 10,
      "n": 2
    },
    {
      "col": 82,
      "row": 7,
      "n": 2
    },
    {
      "col": 86,
      "row": 7,
      "n": 2
    },
    {
      "col": 88,
      "row": 4,
      "n": 2
    },
    {
      "col": 98,
      "row": 10,
      "n": 1
    },
    {
      "col": 99,
      "row": 6,
      "n": 1
    },
    {
      "col": 100,
      "row": 10,
      "n": 1
    },
    {
      "col": 104,
      "row": 12,
      "n": 2
    },
    {
      "col": 110,
      "row": 10,
      "n": 2
    },
    {
      "col": 112,
      "row": 7,
      "n": 2
    },
    {
      "col": 116,
      "row": 7,
      "n": 2
    },
    {
      "col": 120,
      "row": 5,
      "n": 2
    },
    {
      "col": 127,
      "row": 5,
      "n": 2
    },
    {
      "col": 132,
      "row": 8,
      "n": 2
    },
    {
      "col": 138,
      "row": 11,
      "n": 2
    },
    {
      "col": 140,
      "row": 9,
      "n": 1
    },
    {
      "col": 141,
      "row": 11,
      "n": 1
    },
    {
      "col": 145,
      "row": 5,
      "n": 2
    },
    {
      "col": 151,
      "row": 11,
      "n": 2
    },
    {
      "col": 155,
      "row": 11,
      "n": 2
    },
    {
      "col": 163,
      "row": 11,
      "n": 2
    },
    {
      "col": 166,
      "row": 9,
      "n": 1
    }
  ],
  "dates": [
    {
      "col": 57,
      "row": 6
    },
    {
      "col": 134,
      "row": 8
    }
  ],
  "spikes": [
    {
      "col": 8,
      "len": 1
    },
    {
      "col": 28,
      "len": 1
    },
    {
      "col": 53,
      "len": 1
    },
    {
      "col": 75,
      "len": 1
    },
    {
      "col": 90,
      "len": 1
    },
    {
      "col": 140,
      "len": 1
    },
    {
      "col": 147,
      "len": 1
    },
    {
      "col": 160,
      "len": 1
    },
    {
      "col": 166,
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
      "key": "mk_rocks"
    },
    {
      "col": 14,
      "key": "mk_houseL"
    },
    {
      "col": 36,
      "key": "mk_rocks"
    },
    {
      "col": 51,
      "key": "mk_houseL"
    },
    {
      "col": 71,
      "key": "mk_rocks"
    },
    {
      "col": 88,
      "key": "mk_houseL"
    },
    {
      "col": 110,
      "key": "mk_rocks"
    },
    {
      "col": 121,
      "key": "mk_houseL"
    },
    {
      "col": 128,
      "key": "mk_houseL"
    },
    {
      "col": 158,
      "key": "mk_rocks"
    },
    {
      "col": 166,
      "key": "mk_houseL"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 72
  },
  "finish": {
    "col": 169
  }
};
