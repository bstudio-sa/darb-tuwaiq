/*
  المرحلة 26: أعماق ينبع (عالم المدينة المنورة)
  ------------------------------------------------------------
  الختام تحت مياه ينبع الصافية: أشعة الشمس تتسلل للأعماق، سلاحف وأسراب أسماك تسبح بسلام، تيارات ظاهرة توصلك لأماكن جديدة وبعضها ينعكس اتجاهه بتوقيت، وكهوف مخفية بين الصخور.
  هوية العالم: js/themes/ (الهوية «yb_deep»). البيانات فقط هنا؛ المحرك لا يتغير.
*/
window.SA = window.SA || {};
SA.Levels = SA.Levels || {};

SA.Levels.level26 = {
  "id": "level26",
  "name": "أعماق ينبع",
  "theme": "yb_deep",
  "winTitle": "أحسنت! استكشفت أعماق ينبع وأكملت عالم المدينة المنورة",
  "width": 192,
  "ground": [
    {
      "from": 0,
      "to": 8,
      "top": 5
    },
    {
      "from": 9,
      "to": 30,
      "top": 14
    },
    {
      "from": 31,
      "to": 40,
      "top": 16
    },
    {
      "from": 41,
      "to": 50,
      "top": 12
    },
    {
      "from": 51,
      "to": 70,
      "top": 15
    },
    {
      "from": 71,
      "to": 80,
      "top": 11
    },
    {
      "from": 81,
      "to": 100,
      "top": 16
    },
    {
      "from": 101,
      "to": 110,
      "top": 13
    },
    {
      "from": 111,
      "to": 140,
      "top": 15
    },
    {
      "from": 141,
      "to": 150,
      "top": 11
    },
    {
      "from": 151,
      "to": 181,
      "top": 14
    },
    {
      "from": 182,
      "to": 191,
      "top": 5
    }
  ],
  "blocks": [
    {
      "col": 44,
      "row": 8,
      "len": 3
    },
    {
      "col": 84,
      "row": 8,
      "len": 6
    },
    {
      "col": 84,
      "row": 9,
      "len": 1
    },
    {
      "col": 89,
      "row": 9,
      "len": 1
    },
    {
      "col": 84,
      "row": 10,
      "len": 1
    },
    {
      "col": 89,
      "row": 10,
      "len": 1
    },
    {
      "col": 114,
      "row": 11,
      "len": 4
    },
    {
      "col": 114,
      "row": 12,
      "len": 1
    },
    {
      "col": 117,
      "row": 12,
      "len": 1
    },
    {
      "col": 125,
      "row": 11,
      "len": 3
    },
    {
      "col": 171,
      "row": 10,
      "len": 4
    }
  ],
  "water": [
    {
      "from": 9,
      "to": 181,
      "surface": 6
    }
  ],
  "currents": [
    {
      "from": 16,
      "to": 38,
      "top": 7,
      "bottom": 10,
      "dx": 110,
      "show": true
    },
    {
      "from": 52,
      "to": 69,
      "top": 8,
      "bottom": 14,
      "dx": -130,
      "period": 7,
      "show": true
    },
    {
      "from": 86,
      "to": 89,
      "top": 7,
      "bottom": 15,
      "dy": -170,
      "show": true
    },
    {
      "from": 120,
      "to": 123,
      "top": 7,
      "bottom": 14,
      "dy": 160,
      "show": true
    },
    {
      "from": 152,
      "to": 178,
      "top": 7,
      "bottom": 11,
      "dx": 100,
      "show": true
    }
  ],
  "bubbles": [
    {
      "col": 22
    },
    {
      "col": 46
    },
    {
      "col": 75
    },
    {
      "col": 104
    },
    {
      "col": 132
    },
    {
      "col": 160
    }
  ],
  "jellies": [
    {
      "col": 60,
      "top": 9,
      "bottom": 13,
      "period": 4.5
    },
    {
      "col": 96,
      "top": 9,
      "bottom": 14,
      "period": 5,
      "phase": 0.4
    },
    {
      "col": 146,
      "top": 7,
      "bottom": 10,
      "period": 4,
      "phase": 0.6
    }
  ],
  "tileZones": [
    {
      "from": 0,
      "to": 8,
      "top": "yb_plank",
      "fill": "yb_rock_fill"
    },
    {
      "from": 182,
      "to": 191,
      "top": "yb_plank",
      "fill": "yb_rock_fill"
    },
    {
      "from": 41,
      "to": 50,
      "top": "yb_rock",
      "fill": "yb_rock_fill"
    },
    {
      "from": 71,
      "to": 80,
      "top": "yb_rock",
      "fill": "yb_rock_fill"
    },
    {
      "from": 141,
      "to": 150,
      "top": "yb_rock",
      "fill": "yb_rock_fill"
    }
  ],
  "rays": [
    {
      "from": 9,
      "to": 181
    }
  ],
  "swimmers": [
    {
      "type": "turtle",
      "from": 12,
      "to": 40,
      "row": 11
    },
    {
      "type": "turtle",
      "from": 100,
      "to": 140,
      "row": 9
    },
    {
      "type": "turtle",
      "from": 150,
      "to": 178,
      "row": 12
    }
  ],
  "relics": [
    {
      "col": 24,
      "row": 9
    },
    {
      "col": 86,
      "row": 9
    },
    {
      "col": 121,
      "row": 14
    }
  ],
  "coins": [
    {
      "col": 3,
      "row": 4,
      "n": 4
    },
    {
      "col": 12,
      "row": 8,
      "n": 4
    },
    {
      "col": 20,
      "row": 12,
      "n": 4
    },
    {
      "col": 28,
      "row": 9,
      "n": 3
    },
    {
      "col": 34,
      "row": 14,
      "n": 3
    },
    {
      "col": 42,
      "row": 10,
      "n": 2
    },
    {
      "col": 47,
      "row": 7,
      "n": 2
    },
    {
      "col": 55,
      "row": 11,
      "n": 4
    },
    {
      "col": 63,
      "row": 13,
      "n": 3
    },
    {
      "col": 72,
      "row": 9,
      "n": 4
    },
    {
      "col": 77,
      "row": 8,
      "n": 2
    },
    {
      "col": 83,
      "row": 14,
      "n": 4
    },
    {
      "col": 92,
      "row": 12,
      "n": 3
    },
    {
      "col": 102,
      "row": 11,
      "n": 3
    },
    {
      "col": 108,
      "row": 9,
      "n": 2
    },
    {
      "col": 115,
      "row": 10,
      "n": 2
    },
    {
      "col": 122,
      "row": 12,
      "n": 2
    },
    {
      "col": 128,
      "row": 13,
      "n": 3
    },
    {
      "col": 136,
      "row": 10,
      "n": 3
    },
    {
      "col": 143,
      "row": 9,
      "n": 3
    },
    {
      "col": 153,
      "row": 9,
      "n": 3
    },
    {
      "col": 162,
      "row": 12,
      "n": 3
    },
    {
      "col": 170,
      "row": 9,
      "n": 3
    },
    {
      "col": 176,
      "row": 12,
      "n": 3
    },
    {
      "col": 184,
      "row": 4,
      "n": 3
    }
  ],
  "dates": [
    {
      "col": 73,
      "row": 10
    },
    {
      "col": 144,
      "row": 10
    }
  ],
  "spikes": [
    {
      "col": 36,
      "len": 1
    },
    {
      "col": 58,
      "len": 1
    },
    {
      "col": 93,
      "len": 1
    },
    {
      "col": 113,
      "len": 1
    },
    {
      "col": 133,
      "len": 1
    },
    {
      "col": 158,
      "len": 1
    },
    {
      "col": 175,
      "len": 1
    }
  ],
  "goldenDates": [],
  "enemies": [],
  "palms": [],
  "houses": [],
  "decor": [
    {
      "col": 14,
      "key": "yb_softcoral"
    },
    {
      "col": 27,
      "key": "yb_fan"
    },
    {
      "col": 35,
      "key": "yb_table"
    },
    {
      "col": 55,
      "key": "yb_softcoral"
    },
    {
      "col": 66,
      "key": "yb_fan"
    },
    {
      "col": 83,
      "key": "yb_softcoral"
    },
    {
      "col": 95,
      "key": "yb_table"
    },
    {
      "col": 106,
      "key": "yb_fan"
    },
    {
      "col": 118,
      "key": "yb_softcoral"
    },
    {
      "col": 131,
      "key": "yb_table"
    },
    {
      "col": 137,
      "key": "yb_fan"
    },
    {
      "col": 156,
      "key": "yb_softcoral"
    },
    {
      "col": 166,
      "key": "yb_fan"
    },
    {
      "col": 178,
      "key": "yb_table"
    },
    {
      "col": 4,
      "key": "yb_buoy"
    },
    {
      "col": 186,
      "key": "yb_buoy"
    }
  ],
  "start": {
    "col": 2
  },
  "checkpoint": {
    "col": 101
  },
  "finish": {
    "col": 186
  }
};
