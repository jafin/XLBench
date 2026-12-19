window.XLBENCH_DATA = {
  "updated": "2026-12-20 08:27:34Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.951.0",
    "OfficeIMO": "3.6.2",
    "XLibur OpenXML": "3.5.102",
    "Telerik": "2026.4.1214.100",
    "IronXL": "2026.8.1"
  },
  "commercial": [
    "Telerik",
    "IronXL"
  ],
  "snapshots": {
    "ClosedXML": "0.105.1, DefaultJob, captured 2026-12-19",
    "EPPlus": "8.7.4, DefaultJob, captured 2026-12-19",
    "IronXL": "2026.8.1, Job-HTCPYF, captured 2026-08-03",
    "MiniExcel": "2.0.1, DefaultJob, captured 2026-12-19",
    "NPOI": "2.8.2, DefaultJob, captured 2026-12-19",
    "OfficeIMO": "3.6.2, DefaultJob, captured 2026-12-19",
    "Sylvan": "0.5.8, DefaultJob, captured 2026-12-19",
    "Telerik": "2026.4.1214.100, DefaultJob, captured 2026-12-19",
    "XLibur": "0.951.0, DefaultJob, captured 2026-12-19"
  },
  "scenarios": [
    {
      "key": "OpenAmendPropertiesAndSave",
      "label": "Read \u00B7 open \u002B set properties \u002B save",
      "libraries": [
        "OpenXML SDK",
        "XLibur OpenXML",
        "XLibur",
        "OfficeIMO",
        "NPOI",
        "EPPlus",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        null,
        "0.951.0, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.35,
        0.4,
        0.41,
        0.47,
        10.09,
        26.23,
        46.92,
        95.92,
        208.75
      ],
      "allocMb": [
        0.34,
        0.34,
        0.61,
        0.47,
        1.89,
        13.81,
        13.18,
        182.73,
        152.81
      ],
      "errorMs": [
        0.01,
        0.01,
        0.01,
        0.01,
        0.2,
        0.55,
        0.93,
        1.89,
        155.76
      ],
      "stdDevMs": [
        0.034,
        0.026,
        0.031,
        0.038,
        0.478,
        1.614,
        1.842,
        4.017,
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
        "XLibur OpenXML",
        "EPPlus",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "0.951.0, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        185.92,
        338.48,
        639.1,
        642.82,
        731.09,
        1435.34,
        1497.57,
        2887.5,
        2899.87,
        5951.93,
        9318.11
      ],
      "allocMb": [
        50.58,
        27.3,
        93.76,
        226.37,
        270.99,
        931.35,
        633.2,
        1086.26,
        840.77,
        3962.72,
        6333.04
      ],
      "errorMs": [
        4.92,
        9.48,
        13.65,
        30.69,
        17.72,
        28.48,
        29.91,
        54.97,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        14.432,
        27.805,
        39.823,
        84.528,
        52.26,
        57.534,
        71.089,
        51.414,
        155.849,
        93.468,
        315.727
      ]
    },
    {
      "key": "OpenRecalculateAndSave",
      "label": "Read \u00B7 open \u002B change inputs \u002B recalculate \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "EPPlus",
        "NPOI",
        "OpenXML SDK",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        null,
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        1058.4,
        1138.91,
        2321.22,
        3204.78,
        4464.65,
        4582.14,
        10219.14,
        11703.7
      ],
      "allocMb": [
        308.41,
        386.08,
        455.33,
        1363.03,
        1613.88,
        906.26,
        5568.2,
        1864.02
      ],
      "errorMs": [
        21.03,
        22.66,
        46.06,
        62.36,
        75.32,
        89.67,
        180.13,
        529.36
      ],
      "stdDevMs": [
        53.136,
        63.552,
        67.515,
        61.242,
        70.458,
        125.712,
        159.682,
        1560.817
      ]
    },
    {
      "key": "OpenAndReadAllSheets",
      "label": "Read \u00B7 20 sheets, shared strings \u002B styles",
      "libraries": [
        "OfficeIMO",
        "Sylvan",
        "XLibur OpenXML",
        "XLibur",
        "NPOI",
        "OpenXML SDK",
        "EPPlus",
        "MiniExcel",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.5.8, DefaultJob, captured 2026-12-19",
        null,
        "0.951.0, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        68.94,
        123.01,
        255.49,
        415.58,
        462.59,
        549.17,
        559.18,
        1405.87,
        2327.42,
        2763.28
      ],
      "allocMb": [
        12.03,
        21.6,
        76.13,
        131.3,
        211.8,
        162.81,
        362.66,
        499.72,
        2377.58,
        1023.57
      ],
      "errorMs": [
        2.88,
        4.38,
        7.68,
        9.15,
        9.21,
        13.18,
        11.05,
        62.21,
        44.44,
        54.93
      ],
      "stdDevMs": [
        8.489,
        12.909,
        22.513,
        26.833,
        24.748,
        38.653,
        26.054,
        183.428,
        47.556,
        104.504
      ]
    },
    {
      "key": "CreateAndSave",
      "label": "Write \u00B7 create \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "Sylvan",
        "MiniExcel",
        "XLibur OpenXML",
        "OpenXML SDK",
        "ClosedXML",
        "EPPlus",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.951.0, DefaultJob, captured 2026-12-19",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        24.56,
        46.43,
        46.89,
        67.53,
        117.99,
        161.79,
        458.29,
        526.52,
        758.73,
        943.14,
        1957.64
      ],
      "allocMb": [
        9.38,
        19.25,
        13.27,
        81.81,
        83.45,
        134.19,
        181.09,
        322.83,
        246.26,
        797.63,
        1999.14
      ],
      "errorMs": [
        0.49,
        1.21,
        1.25,
        1.62,
        2.26,
        3.1,
        8.83,
        10.44,
        14.83,
        18.52,
        38.38
      ],
      "stdDevMs": [
        0.759,
        3.518,
        3.683,
        4.772,
        2.935,
        3.445,
        25.622,
        25.203,
        25.189,
        11.02,
        55.042
      ]
    },
    {
      "key": "CreateStockReport",
      "label": "Report \u00B7 data \u002B conditional formatting \u002B chart",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.951.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        4.89,
        6.05,
        8.27,
        9.8,
        17.99,
        20.44,
        36.87,
        156.37,
        387.85
      ],
      "allocMb": [
        2.92,
        1.86,
        4.16,
        4.92,
        13.92,
        8.27,
        16.43,
        426.34,
        237.38
      ],
      "errorMs": [
        0.18,
        0.12,
        0.18,
        0.19,
        0.63,
        0.46,
        0.96,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.544,
        0.271,
        0.533,
        0.518,
        1.75,
        1.3,
        2.79,
        10.818,
        24.173
      ]
    },
    {
      "key": "EditAndRecalculate",
      "label": "Edit \u00B7 delete rows \u002B set column \u002B recalculate",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.75,
        8.08,
        12.73,
        25.31,
        105.77,
        428.1,
        455.13,
        1577.27,
        5789.46
      ],
      "allocMb": [
        2.45,
        3.63,
        5.72,
        9.8,
        142.52,
        340.69,
        413.38,
        753.86,
        16600.52
      ],
      "errorMs": [
        0.18,
        0.2,
        0.18,
        0.48,
        3.65,
        9.73,
        12.89,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.529,
        0.576,
        0.163,
        0.453,
        10.7,
        28.383,
        37.199,
        41.643,
        132.61
      ]
    },
    {
      "key": "InsertColumnsAndRecalculate",
      "label": "Edit \u00B7 insert 2 columns \u002B recalculate",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "XLibur OpenXML",
        "ClosedXML",
        "OpenXML SDK",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.951.0, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.51,
        9.28,
        17.97,
        21.57,
        32.24,
        32.7,
        40.37,
        113.28,
        196.73
      ],
      "allocMb": [
        3.48,
        2.41,
        11.45,
        8.19,
        14.02,
        13.05,
        30.72,
        104.88,
        272.7
      ],
      "errorMs": [
        0.14,
        0.51,
        0.87,
        0.39,
        1.36,
        0.65,
        1.34,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.148,
        1.51,
        2.536,
        0.347,
        3.963,
        0.722,
        3.878,
        27.764,
        19.729
      ]
    },
    {
      "key": "ChangePricesAndRecalculate",
      "label": "Calc \u00B7 change prices \u002B recalculate lookups and SUMIFS",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.951.0, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        45.44,
        61.25,
        162.59,
        168.47,
        234.29
      ],
      "allocMb": [
        15.25,
        10.46,
        129.61,
        48.72,
        156.52
      ],
      "errorMs": [
        2.48,
        4.24,
        7.63,
        4.71,
        8.61
      ],
      "stdDevMs": [
        7.16,
        11.831,
        22.502,
        13.736,
        25.242
      ]
    },
    {
      "key": "FillTemplateAndSave",
      "label": "Template \u00B7 fill Excel-authored template \u002B save",
      "libraries": [
        "XLibur",
        "XLibur OpenXML",
        "OfficeIMO",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "EPPlus",
        "Telerik"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        13.59,
        16.74,
        17.84,
        21.26,
        29.1,
        32.32,
        40.97,
        469.56
      ],
      "allocMb": [
        5.08,
        9.3,
        6.49,
        13.48,
        21.08,
        17.61,
        34.71,
        854.05
      ],
      "errorMs": [
        0.27,
        0.76,
        0.35,
        0.79,
        0.9,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        0.658,
        2.219,
        1.03,
        2.318,
        2.626,
        5.934,
        3.358,
        23.328
      ]
    },
    {
      "key": "WriteFormulaColumnAndSave",
      "label": "Mixed \u00B7 write \u002B formula column \u002B save",
      "libraries": [
        "XLibur",
        "ClosedXML",
        "EPPlus",
        "OfficeIMO",
        "NPOI"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        88.93,
        650.24,
        725.71,
        927.85,
        974.25
      ],
      "allocMb": [
        36.57,
        233.98,
        415.54,
        287,
        406.3
      ],
      "errorMs": [
        4.29,
        21.83,
        23.14,
        18.43,
        19.48
      ],
      "stdDevMs": [
        12.511,
        62.973,
        68.216,
        44.86,
        35.12
      ]
    },
    {
      "key": "WriteFormulaInlineAndSave",
      "label": "Mixed \u00B7 write \u002B formula column row by row \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "ClosedXML",
        "EPPlus",
        "NPOI"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.951.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        42.48,
        95,
        172.54,
        228.86,
        671.33,
        703.1,
        936.1
      ],
      "allocMb": [
        14.24,
        36.61,
        101.71,
        158.56,
        234.02,
        415.54,
        404.43
      ],
      "errorMs": [
        1.48,
        2.55,
        3.31,
        5.19,
        16.26,
        14.22,
        18.71
      ],
      "stdDevMs": [
        4.321,
        7.412,
        9.441,
        15.301,
        47.937,
        41.264,
        35.604
      ]
    },
    {
      "key": "WriteReadBackAndSave",
      "label": "Mixed \u00B7 write \u002B read every cell back \u002B save",
      "libraries": [
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "OfficeIMO"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        59.7,
        501.05,
        560.24,
        764.26,
        3153.46
      ],
      "allocMb": [
        23.83,
        395.81,
        186.81,
        253.86,
        4569.18
      ],
      "errorMs": [
        1.19,
        11.61,
        15.38,
        15.03,
        67.15
      ],
      "stdDevMs": [
        3.093,
        33.68,
        43.378,
        28.231,
        194.805
      ]
    },
    {
      "key": "WriteStyledAndSave",
      "label": "Mixed \u00B7 write \u002B bold and filled rows \u002B save",
      "libraries": [
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "NPOI",
        "ClosedXML",
        "OfficeIMO"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        125.48,
        160.12,
        224.37,
        669.93,
        699.11,
        743.62,
        2104.74
      ],
      "allocMb": [
        40.18,
        85.31,
        136.05,
        675.93,
        248.58,
        288.19,
        6274.04
      ],
      "errorMs": [
        2.71,
        3.2,
        4.45,
        13.31,
        13.26,
        18.85,
        47.02
      ],
      "stdDevMs": [
        7.984,
        8.09,
        12.992,
        37.103,
        27.959,
        53.159,
        133.401
      ]
    },
    {
      "key": "WriteInsertRowAndSave",
      "label": "Mixed \u00B7 write \u002B insert a row \u002B save",
      "libraries": [
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "OfficeIMO"
      ],
      "snapshotOf": [
        "0.951.0, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        69.59,
        481.22,
        565.71,
        796.01,
        920.58
      ],
      "allocMb": [
        25,
        322.85,
        200.58,
        314.73,
        275.56
      ],
      "errorMs": [
        1.75,
        12.51,
        11.27,
        15.8,
        18.39
      ],
      "stdDevMs": [
        5.146,
        36.48,
        26.559,
        30.057,
        49.723
      ]
    }
  ]
};
