window.XLBENCH_DATA = {
  "updated": "2026-11-29 20:57:40Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.3",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.1",
    "MiniExcel": "2.0.0",
    "Sylvan": "0.5.8",
    "XLibur": "0.901.0",
    "OfficeIMO": "3.6.2",
    "Telerik": "2026.4.1127.100",
    "IronXL": "2026.8.1"
  },
  "commercial": [
    "Telerik",
    "IronXL"
  ],
  "snapshots": {
    "IronXL": "2026.8.1, Job-HTCPYF, captured 2026-08-03"
  },
  "scenarios": [
    {
      "key": "OpenAmendPropertiesAndSave",
      "label": "Read \u00B7 open \u002B set properties \u002B save",
      "libraries": [
        "OpenXML SDK",
        "OfficeIMO",
        "XLibur",
        "NPOI",
        "EPPlus",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.3,
        0.36,
        4.48,
        8.32,
        21.87,
        33.73,
        75.98,
        208.75
      ],
      "allocMb": [
        0.34,
        0.47,
        1.32,
        1.89,
        13.81,
        13.18,
        182.53,
        152.81
      ],
      "errorMs": [
        0.01,
        0.01,
        0.07,
        0.11,
        0.36,
        0.67,
        1.51,
        155.76
      ],
      "stdDevMs": [
        0.017,
        0.005,
        0.069,
        0.101,
        0.341,
        0.654,
        2.599,
        92.688
      ]
    },
    {
      "key": "OpenAndReadAll",
      "label": "Read \u00B7 open \u002B read all cells",
      "libraries": [
        "OfficeIMO",
        "Sylvan",
        "XLibur",
        "MiniExcel",
        "EPPlus",
        "OpenXML SDK",
        "ClosedXML",
        "NPOI",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        141.68,
        273,
        480.09,
        583.13,
        1154.8,
        1176.98,
        1966.54,
        2431.26,
        4873.9,
        9318.11
      ],
      "allocMb": [
        50.58,
        27.3,
        97.67,
        226.36,
        931.35,
        633.2,
        840.77,
        1086.26,
        3962.73,
        6333.04
      ],
      "errorMs": [
        2.69,
        5.41,
        7.53,
        8.63,
        8.38,
        12.52,
        22.94,
        40.18,
        44.5,
        477.33
      ],
      "stdDevMs": [
        2.637,
        4.794,
        7.042,
        8.07,
        6.995,
        11.711,
        20.333,
        35.615,
        39.449,
        315.727
      ]
    },
    {
      "key": "OpenRecalculateAndSave",
      "label": "Read \u00B7 open \u002B change inputs \u002B recalculate \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "OpenXML SDK",
        "NPOI",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ],
      "timeMs": [
        923.38,
        1396.87,
        2692.15,
        3658.3,
        3737.35,
        8703,
        9499.11
      ],
      "allocMb": [
        386.08,
        308.17,
        1363.02,
        906.26,
        1613.88,
        5561.35,
        1864.02
      ],
      "errorMs": [
        18.26,
        15.92,
        46.16,
        43.92,
        69.62,
        172.23,
        188.46
      ],
      "stdDevMs": [
        19.542,
        14.116,
        43.178,
        41.084,
        61.719,
        161.101,
        433.028
      ]
    },
    {
      "key": "OpenAndReadAllSheets",
      "label": "Read \u00B7 20 sheets, shared strings \u002B styles",
      "libraries": [
        "OfficeIMO",
        "Sylvan",
        "NPOI",
        "XLibur",
        "OpenXML SDK",
        "EPPlus",
        "MiniExcel",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ],
      "timeMs": [
        52.88,
        82.1,
        399.69,
        408.03,
        446.08,
        474.39,
        1153.19,
        2017.07,
        2234.31
      ],
      "allocMb": [
        12.03,
        21.6,
        211.8,
        173.64,
        162.81,
        360.64,
        499.72,
        2374.25,
        1023.58
      ],
      "errorMs": [
        1.05,
        1.63,
        7.89,
        8.06,
        8.62,
        9.43,
        22.45,
        31.07,
        38.31
      ],
      "stdDevMs": [
        1.247,
        1.748,
        17.653,
        7.141,
        10.897,
        18.613,
        37.505,
        27.541,
        33.965
      ]
    },
    {
      "key": "CreateAndSave",
      "label": "Write \u00B7 create \u002B save",
      "libraries": [
        "OfficeIMO",
        "Sylvan",
        "MiniExcel",
        "OpenXML SDK",
        "XLibur",
        "ClosedXML",
        "EPPlus",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        null
      ],
      "timeMs": [
        19.72,
        37.48,
        55.22,
        153.02,
        179.17,
        375.51,
        416.36,
        618.71,
        943.14,
        1574.18
      ],
      "allocMb": [
        9.38,
        13.27,
        81.81,
        134.19,
        57.92,
        181.1,
        322.83,
        246.27,
        797.63,
        1999.08
      ],
      "errorMs": [
        0.38,
        0.18,
        0.74,
        2.05,
        2.56,
        7.39,
        8.18,
        11.85,
        18.52,
        24.68
      ],
      "stdDevMs": [
        0.418,
        0.147,
        0.696,
        1.918,
        2.394,
        9.859,
        7.652,
        13.171,
        11.02,
        21.879
      ]
    },
    {
      "key": "CreateStockReport",
      "label": "Report \u00B7 data \u002B conditional formatting \u002B chart",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        3.58,
        7.53,
        7.75,
        13.88,
        16.36,
        30.66,
        128.18,
        387.85
      ],
      "allocMb": [
        2.92,
        3,
        4.92,
        13.92,
        8.28,
        16.43,
        427.24,
        237.38
      ],
      "errorMs": [
        0.07,
        0.14,
        0.07,
        0.25,
        0.33,
        0.31,
        3.07,
        36.55
      ],
      "stdDevMs": [
        0.082,
        0.13,
        0.062,
        0.42,
        0.436,
        0.292,
        8.509,
        24.173
      ]
    },
    {
      "key": "EditAndRecalculate",
      "label": "Edit \u00B7 delete rows \u002B set column \u002B recalculate",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        null
      ],
      "timeMs": [
        6.58,
        7.15,
        25.84,
        88.49,
        352.83,
        391.64,
        1577.27,
        5462.97
      ],
      "allocMb": [
        3.63,
        2.44,
        9.8,
        142.52,
        337.7,
        413.38,
        753.86,
        16589.51
      ],
      "errorMs": [
        0.13,
        0.14,
        0.5,
        1.45,
        6.94,
        7.71,
        62.96,
        63.21
      ],
      "stdDevMs": [
        0.131,
        0.216,
        0.69,
        1.212,
        12.329,
        12.451,
        41.643,
        59.128
      ]
    },
    {
      "key": "InsertColumnsAndRecalculate",
      "label": "Edit \u00B7 insert 2 columns \u002B recalculate",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "OpenXML SDK",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        null
      ],
      "timeMs": [
        7.6,
        7.94,
        15.97,
        25.73,
        37.12,
        37.76,
        113.28,
        181.44
      ],
      "allocMb": [
        3.48,
        2.42,
        11.45,
        14.03,
        13.05,
        30.72,
        104.88,
        272.59
      ],
      "errorMs": [
        0.15,
        0.14,
        0.31,
        0.48,
        0.71,
        0.75,
        41.97,
        3.62
      ],
      "stdDevMs": [
        0.166,
        0.188,
        0.354,
        1.022,
        1.832,
        1.844,
        27.764,
        8.454
      ]
    },
    {
      "key": "ChangePricesAndRecalculate",
      "label": "Calc \u00B7 change prices \u002B recalculate lookups and SUMIFS",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "ClosedXML",
        "EPPlus",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null
      ],
      "timeMs": [
        32.02,
        49.76,
        134.49,
        136.06,
        199.78
      ],
      "allocMb": [
        15.25,
        10.8,
        48.66,
        129.6,
        156.21
      ],
      "errorMs": [
        0.63,
        3.19,
        2.49,
        2.7,
        3.93
      ],
      "stdDevMs": [
        1.513,
        8.732,
        5.618,
        6.039,
        8.282
      ]
    },
    {
      "key": "FillTemplateAndSave",
      "label": "Template \u00B7 fill Excel-authored template \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "EPPlus",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ],
      "timeMs": [
        14.18,
        18.07,
        18.73,
        23.33,
        23.42,
        32.69,
        393.02
      ],
      "allocMb": [
        6.49,
        6.91,
        13.48,
        21.08,
        17.61,
        34.71,
        853.45
      ],
      "errorMs": [
        0.28,
        0.38,
        0.36,
        0.46,
        0.46,
        0.64,
        7.45
      ],
      "stdDevMs": [
        0.383,
        1.109,
        0.678,
        1.295,
        0.862,
        0.57,
        14.525
      ]
    }
  ]
};
