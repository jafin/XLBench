window.XLBENCH_DATA = {
  "updated": "2026-12-20 23:05:43Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.952.0",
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
    "NPOI": "2.8.2, DefaultJob, captured 2026-12-20",
    "OfficeIMO": "3.6.2, DefaultJob, captured 2026-12-19",
    "Sylvan": "0.5.8, DefaultJob, captured 2026-12-19",
    "Telerik": "2026.4.1214.100, DefaultJob, captured 2026-12-19",
    "XLibur OpenXML": "3.5.102, DefaultJob, captured 2026-12-19"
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
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.39,
        0.4,
        0.41,
        0.47,
        9.54,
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
        0.19,
        0.55,
        0.93,
        1.89,
        155.76
      ],
      "stdDevMs": [
        0.022,
        0.026,
        0.028,
        0.038,
        0.503,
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
        "XLibur",
        "Sylvan",
        "MiniExcel",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "NPOI",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "0.5.8, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        185.92,
        219.19,
        338.48,
        642.82,
        731.09,
        1371.46,
        1435.34,
        2753.34,
        2899.87,
        5951.93,
        9318.11
      ],
      "allocMb": [
        50.58,
        30.36,
        27.3,
        226.37,
        270.99,
        633.2,
        931.35,
        1086.26,
        840.77,
        3962.72,
        6333.04
      ],
      "errorMs": [
        4.92,
        5.29,
        9.48,
        30.69,
        17.72,
        59.58,
        28.48,
        52.08,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        14.432,
        15.603,
        27.805,
        84.528,
        52.26,
        175.673,
        57.534,
        93.91,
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
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        1034.49,
        1138.91,
        2321.22,
        3204.78,
        4255.97,
        4565.05,
        10219.14,
        11703.7
      ],
      "allocMb": [
        308.4,
        386.08,
        455.33,
        1363.03,
        1613.88,
        906.26,
        5568.2,
        1864.02
      ],
      "errorMs": [
        19.75,
        22.66,
        46.06,
        62.36,
        80.64,
        91.01,
        180.13,
        529.36
      ],
      "stdDevMs": [
        56.663,
        63.552,
        67.515,
        61.242,
        75.431,
        97.383,
        159.682,
        1560.817
      ]
    },
    {
      "key": "OpenAndReadAllSheets",
      "label": "Read \u00B7 20 sheets, shared strings \u002B styles",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "Sylvan",
        "XLibur OpenXML",
        "NPOI",
        "EPPlus",
        "OpenXML SDK",
        "MiniExcel",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        47.67,
        68.94,
        123.01,
        255.49,
        437.9,
        559.18,
        573.88,
        1405.87,
        2327.42,
        2763.28
      ],
      "allocMb": [
        7.81,
        12.03,
        21.6,
        76.13,
        211.8,
        362.66,
        162.81,
        499.72,
        2377.58,
        1023.57
      ],
      "errorMs": [
        1.88,
        2.88,
        4.38,
        7.68,
        8.7,
        11.05,
        13.38,
        62.21,
        44.44,
        54.93
      ],
      "stdDevMs": [
        5.537,
        8.489,
        12.909,
        22.513,
        24.948,
        26.054,
        39.464,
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
        "NPOI",
        "ClosedXML",
        "EPPlus",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "0.5.8, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        24.56,
        31.33,
        46.89,
        67.53,
        117.99,
        192.03,
        259.92,
        458.29,
        526.52,
        943.14,
        1957.64
      ],
      "allocMb": [
        9.38,
        13.01,
        13.27,
        81.81,
        83.45,
        134.19,
        93.04,
        181.09,
        322.83,
        797.63,
        1999.14
      ],
      "errorMs": [
        0.49,
        0.59,
        1.25,
        1.62,
        2.26,
        4.1,
        5.17,
        8.83,
        10.44,
        18.52,
        38.38
      ],
      "stdDevMs": [
        0.759,
        0.583,
        3.683,
        4.772,
        2.935,
        12.077,
        12.286,
        25.622,
        25.203,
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
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        4.89,
        5.65,
        8.27,
        10.04,
        17.99,
        20.44,
        37.37,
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
        0.22,
        0.18,
        0.22,
        0.63,
        0.46,
        0.74,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.544,
        0.635,
        0.533,
        0.644,
        1.75,
        1.3,
        2.084,
        10.818,
        24.173
      ]
    },
    {
      "key": "EditAndRecalculate",
      "label": "Edit \u00B7 delete rows \u002B set column \u002B recalculate",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        8.08,
        8.75,
        12.73,
        31.06,
        105.77,
        428.1,
        454.41,
        1577.27,
        5789.46
      ],
      "allocMb": [
        3.63,
        2.45,
        5.72,
        9.8,
        142.52,
        340.69,
        413.38,
        753.86,
        16600.52
      ],
      "errorMs": [
        0.2,
        0.25,
        0.18,
        0.62,
        3.65,
        9.73,
        9.2,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.576,
        0.73,
        0.163,
        1.677,
        10.7,
        28.383,
        26.261,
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
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.51,
        10.91,
        17.97,
        21.57,
        32.24,
        38.98,
        45.36,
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
        0.62,
        0.87,
        0.39,
        1.36,
        1.46,
        1.74,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.148,
        1.837,
        2.536,
        0.347,
        3.963,
        4.296,
        5.107,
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
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        45.44,
        60.86,
        162.59,
        168.47,
        222.48
      ],
      "allocMb": [
        15.25,
        10.46,
        129.61,
        48.72,
        156.51
      ],
      "errorMs": [
        2.48,
        5.87,
        7.63,
        4.71,
        8.54
      ],
      "stdDevMs": [
        7.16,
        16.35,
        22.502,
        13.736,
        25.032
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
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        13.75,
        16.74,
        17.84,
        24.26,
        30.89,
        32.32,
        40.97,
        469.56
      ],
      "allocMb": [
        5.09,
        9.3,
        6.49,
        13.48,
        21.08,
        17.61,
        34.71,
        854.05
      ],
      "errorMs": [
        0.61,
        0.76,
        0.35,
        0.82,
        1.06,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        1.783,
        2.219,
        1.03,
        2.41,
        3.126,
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
        "NPOI",
        "OfficeIMO"
      ],
      "snapshotOf": [
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        102.54,
        650.24,
        725.71,
        864.64,
        927.85
      ],
      "allocMb": [
        36.57,
        233.98,
        415.54,
        406.3,
        287
      ],
      "errorMs": [
        4.29,
        21.83,
        23.14,
        9.46,
        18.43
      ],
      "stdDevMs": [
        12.577,
        62.973,
        68.216,
        8.384,
        44.86
      ]
    },
    {
      "key": "WriteFormulaInlineAndSave",
      "label": "Mixed \u00B7 write \u002B formula column row by row \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "EPPlus"
      ],
      "snapshotOf": [
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        40.64,
        42.48,
        172.54,
        230.67,
        299.15,
        671.33,
        703.1
      ],
      "allocMb": [
        15.22,
        14.24,
        101.71,
        158.56,
        132.24,
        234.02,
        415.54
      ],
      "errorMs": [
        0.81,
        1.48,
        3.31,
        5.87,
        8.1,
        16.26,
        14.22
      ],
      "stdDevMs": [
        2.153,
        4.321,
        9.441,
        17.32,
        23.622,
        47.937,
        41.264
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
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        55,
        501.05,
        560.24,
        780.16,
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
        1.1,
        11.61,
        15.38,
        15.49,
        67.15
      ],
      "stdDevMs": [
        2.829,
        33.68,
        43.378,
        30.572,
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
        "NPOI",
        "EPPlus",
        "ClosedXML",
        "OfficeIMO"
      ],
      "snapshotOf": [
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        64.38,
        160.12,
        219,
        244.13,
        669.93,
        743.62,
        2104.74
      ],
      "allocMb": [
        13.02,
        85.31,
        136.05,
        89.45,
        675.93,
        288.19,
        6274.04
      ],
      "errorMs": [
        1.28,
        3.2,
        4.38,
        7.25,
        13.31,
        18.85,
        47.02
      ],
      "stdDevMs": [
        2.784,
        8.09,
        11.374,
        21.387,
        37.103,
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
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        67.61,
        481.22,
        565.71,
        714.85,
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
        1.56,
        12.51,
        11.27,
        10.41,
        18.39
      ],
      "stdDevMs": [
        4.596,
        36.48,
        26.559,
        9.228,
        49.723
      ]
    }
  ]
};
