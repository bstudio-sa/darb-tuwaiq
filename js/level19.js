/*
  المرحلة 19: عروس البحر الأحمر (عالم مكة المكرمة)
  ------------------------------------------------------------
  من كورنيش جدة ونافورة الملك فهد في الأفق إلى تحت الماء: سباحة وغوص بين الشعاب المرجانية والأسماك الملونة، تيارات تدفعك، أعمدة فقاعات تملأ نفَسك، قناديل بحر تتجنبها، وجزر وأطواف فوق الماء.
  هوية العالم: js/themes/ (الهوية «jeddah_sea»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level19 = {
  "id": "level19",
  "name": "عروس البحر الأحمر",
  "theme": "jeddah_sea",
  "winTitle": "أحسنت! غصت في شعاب البحر الأحمر ووصلت المرسى",
  "width": 190,
  "ground": [
    {
      "from": 0,
      "to": 25,
      "top": 8
    },
    {
      "from": 26,
      "to": 40,
      "top": 15
    },
    {
      "from": 41,
      "to": 44,
      "top": 12
    },
    {
      "from": 45,
      "to": 60,
      "top": 15
    },
    {
      "from": 61,
      "to": 66,
      "top": 8
    },
    {
      "from": 67,
      "to": 80,
      "top": 14
    },
    {
      "from": 81,
      "to": 94,
      "top": 16
    },
    {
      "from": 95,
      "to": 104,
      "top": 8
    },
    {
      "from": 105,
      "to": 118,
      "top": 15
    },
    {
      "from": 119,
      "to": 124,
      "top": 11
    },
    {
      "from": 125,
      "to": 140,
      "top": 15
    },
    {
      "from": 141,
      "to": 146,
      "top": 8
    },
    {
      "from": 147,
      "to": 165,
      "top": 14
    },
    {
      "from": 166,
      "to": 189,
      "top": 8
    }
  ],
  "blocks": [
    {
      "col": 70,
      "row": 12,
      "len": 2
    },
    {
      "col": 84,
      "row": 13,
      "len": 3
    },
    {
      "col": 90,
      "row": 11,
      "len": 2
    },
    {
      "col": 112,
      "row": 13,
      "len": 2
    },
    {
      "col": 131,
      "row": 12,
      "len": 2
    }
  ],
  "water": [
    {
      "from": 26,
      "to": 165,
      "surface": 9
    }
  ],
  "currents": [
    {
      "from": 45,
      "to": 58,
      "top": 10,
      "bottom": 15,
      "dx": -70
    },
    {
      "from": 125,
      "to": 139,
      "top": 9,
      "bottom": 13,
      "dx": 90
    },
    {
      "from": 86,
      "to": 90,
      "top": 10,
      "bottom": 15,
      "dy": -140
    }
  ],
  "bubbles": [
    {
      "col": 52
    },
    {
      "col": 88
    },
    {
      "col": 112
    },
    {
      "col": 155
    }
  ],
  "floaters": [
    {
      "col": 30,
      "len": 2
    },
    {
      "col": 50,
      "len": 2
    },
    {
      "col": 72,
      "len": 2
    },
    {
      "col": 86,
      "len": 2
    },
    {
      "col": 128,
      "len": 2
    },
    {
      "col": 154,
      "len": 2
    }
  ],
  "jellies": [
    {
      "col": 48,
      "top": 10,
      "bottom": 13,
      "period": 4
    },
    {
      "col": 74,
      "top": 11,
      "bottom": 14,
      "period": 5,
      "phase": 0.5
    },
    {
      "col": 110,
      "top": 10,
      "bottom": 14,
      "period": 4.5
    },
    {
      "col": 133,
      "top": 11,
      "bottom": 14,
      "period": 4,
      "phase": 0.3
    },
    {
      "col": 155,
      "top": 10,
      "bottom": 13,
      "period": 5,
      "phase": 0.6
    }
  ],
  "tileZones": [
    {
      "from": 26,
      "to": 60,
      "top": "jd_sand",
      "fill": "jd_fill"
    },
    {
      "from": 67,
      "to": 94,
      "top": "jd_sand",
      "fill": "jd_fill"
    },
    {
      "from": 105,
      "to": 140,
      "top": "jd_sand",
      "fill": "jd_fill"
    },
    {
      "from": 147,
      "to": 165,
      "top": "jd_sand",
      "fill": "jd_fill"
    },
    {
      "from": 41,
      "to": 44,
      "top": "jd_reef",
      "fill": "jd_reef"
    },
    {
      "from": 119,
      "to": 124,
      "top": "jd_reef",
      "fill": "jd_reef"
    },
    {
      "from": 61,
      "to": 66,
      "top": "jd_reef",
      "fill": "jd_reef"
    },
    {
      "from": 95,
      "to": 104,
      "top": "jd_reef",
      "fill": "jd_reef"
    },
    {
      "from": 141,
      "to": 146,
      "top": "jd_reef",
      "fill": "jd_reef"
    }
  ],
  "relics": [
    {
      "col": 33,
      "row": 11
    },
    {
      "col": 91,
      "row": 15
    },
    {
      "col": 143,
      "row": 7
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 7,
      "n": 4
    },
    {
      "col": 10,
      "row": 7,
      "n": 4
    },
    {
      "col": 17,
      "row": 7,
      "n": 3
    },
    {
      "col": 28,
      "row": 12,
      "n": 3
    },
    {
      "col": 35,
      "row": 14,
      "n": 2
    },
    {
      "col": 37,
      "row": 12,
      "n": 1
    },
    {
      "col": 42,
      "row": 11,
      "n": 2
    },
    {
      "col": 47,
      "row": 13,
      "n": 3
    },
    {
      "col": 55,
      "row": 11,
      "n": 3
    },
    {
      "col": 62,
      "row": 7,
      "n": 3
    },
    {
      "col": 68,
      "row": 13,
      "n": 3
    },
    {
      "col": 75,
      "row": 10,
      "n": 3
    },
    {
      "col": 82,
      "row": 15,
      "n": 3
    },
    {
      "col": 88,
      "row": 12,
      "n": 2
    },
    {
      "col": 96,
      "row": 7,
      "n": 3
    },
    {
      "col": 101,
      "row": 7,
      "n": 2
    },
    {
      "col": 107,
      "row": 13,
      "n": 3
    },
    {
      "col": 114,
      "row": 11,
      "n": 3
    },
    {
      "col": 120,
      "row": 10,
      "n": 3
    },
    {
      "col": 126,
      "row": 14,
      "n": 3
    },
    {
      "col": 134,
      "row": 11,
      "n": 3
    },
    {
      "col": 142,
      "row": 7,
      "n": 3
    },
    {
      "col": 149,
      "row": 12,
      "n": 3
    },
    {
      "col": 158,
      "row": 13,
      "n": 2
    },
    {
      "col": 160,
      "row": 11,
      "n": 1
    },
    {
      "col": 161,
      "row": 13,
      "n": 1
    },
    {
      "col": 167,
      "row": 7,
      "n": 3
    },
    {
      "col": 176,
      "row": 7,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 64,
      "row": 7
    },
    {
      "col": 98,
      "row": 7
    }
  ],
  "spikes": [
    {
      "col": 37,
      "len": 1
    },
    {
      "col": 57,
      "len": 1
    },
    {
      "col": 78,
      "len": 1
    },
    {
      "col": 88,
      "len": 1
    },
    {
      "col": 116,
      "len": 1
    },
    {
      "col": 138,
      "len": 1
    },
    {
      "col": 160,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 30,
      "key": "jd_coral1"
    },
    {
      "col": 38,
      "key": "jd_weed"
    },
    {
      "col": 46,
      "key": "jd_coral2"
    },
    {
      "col": 56,
      "key": "jd_weed"
    },
    {
      "col": 70,
      "key": "jd_coral1"
    },
    {
      "col": 77,
      "key": "jd_coral2"
    },
    {
      "col": 83,
      "key": "jd_weed"
    },
    {
      "col": 108,
      "key": "jd_coral1"
    },
    {
      "col": 114,
      "key": "jd_weed"
    },
    {
      "col": 128,
      "key": "jd_coral2"
    },
    {
      "col": 136,
      "key": "jd_coral1"
    },
    {
      "col": 150,
      "key": "jd_weed"
    },
    {
      "col": 162,
      "key": "jd_coral2"
    },
    {
      "col": 4,
      "key": "jd_buoy"
    },
    {
      "col": 170,
      "key": "jd_buoy"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 99
  },
  "finish": {
    "col": 182
  }
};
