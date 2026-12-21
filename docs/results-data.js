window.XLBENCH_DATA = {
  "updated": "2026-12-21 12:54:40Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.960.0",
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
        0.38,
        0.4,
        0.44,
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
        0.024,
        0.026,
        0.022,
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
        "EPPlus",
        "OpenXML SDK",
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
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        185.92,
        230.96,
        338.48,
        642.82,
        731.09,
        1435.34,
        1463.57,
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
        931.35,
        633.2,
        1086.26,
        840.77,
        3962.72,
        6333.04
      ],
      "errorMs": [
        4.92,
        8.1,
        9.48,
        30.69,
        17.72,
        28.48,
        28.84,
        52.08,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        14.432,
        23.876,
        27.805,
        84.528,
        52.26,
        57.534,
        58.255,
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
        918.63,
        1138.91,
        2321.22,
        3204.78,
        4255.97,
        4531.5,
        10219.14,
        11703.7
      ],
      "allocMb": [
        305.14,
        386.08,
        455.33,
        1363.03,
        1613.88,
        906.26,
        5568.2,
        1864.02
      ],
      "errorMs": [
        27.04,
        22.66,
        46.06,
        62.36,
        80.64,
        89.09,
        180.13,
        529.36
      ],
      "stdDevMs": [
        79.741,
        63.552,
        67.515,
        61.242,
        75.431,
        83.332,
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
        49.89,
        68.94,
        123.01,
        255.49,
        437.9,
        559.18,
        595.63,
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
        1.9,
        2.88,
        4.38,
        7.68,
        8.7,
        11.05,
        14.12,
        62.21,
        44.44,
        54.93
      ],
      "stdDevMs": [
        5.576,
        8.489,
        12.909,
        22.513,
        24.948,
        26.054,
        41.183,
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
        32.41,
        46.89,
        67.53,
        117.99,
        212.27,
        259.92,
        458.29,
        526.52,
        943.14,
        1957.64
      ],
      "allocMb": [
        9.38,
        13.02,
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
        0.64,
        1.25,
        1.62,
        2.26,
        7.69,
        5.17,
        8.83,
        10.44,
        18.52,
        38.38
      ],
      "stdDevMs": [
        0.759,
        1.284,
        3.683,
        4.772,
        2.935,
        22.672,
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
        6.22,
        8.27,
        10.94,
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
        0.23,
        0.18,
        0.69,
        0.63,
        0.46,
        0.74,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.544,
        0.668,
        0.533,
        2.036,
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
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        5.99,
        8.08,
        12.73,
        30.43,
        105.77,
        428.1,
        454.41,
        1577.27,
        5789.46
      ],
      "allocMb": [
        2.38,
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
        0.13,
        0.2,
        0.18,
        0.65,
        3.65,
        9.73,
        9.2,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.371,
        0.576,
        0.163,
        1.873,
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
        "XLibur",
        "OfficeIMO",
        "EPPlus",
        "XLibur OpenXML",
        "ClosedXML",
        "OpenXML SDK",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.05,
        7.51,
        17.97,
        21.57,
        32.24,
        43.19,
        45.36,
        113.28,
        196.73
      ],
      "allocMb": [
        2.33,
        3.48,
        11.45,
        8.19,
        14.02,
        13.05,
        30.72,
        104.88,
        272.7
      ],
      "errorMs": [
        0.15,
        0.14,
        0.87,
        0.39,
        1.36,
        1.03,
        1.74,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.444,
        0.148,
        2.536,
        0.347,
        3.963,
        3.05,
        5.107,
        27.764,
        19.729
      ]
    },
    {
      "key": "ChangePricesAndRecalculate",
      "label": "Calc \u00B7 change prices \u002B recalculate lookups and SUMIFS",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        37.06,
        45.44,
        162.59,
        168.47,
        222.48
      ],
      "allocMb": [
        9.33,
        15.25,
        129.61,
        48.72,
        156.51
      ],
      "errorMs": [
        1.52,
        2.48,
        7.63,
        4.71,
        8.54
      ],
      "stdDevMs": [
        4.493,
        7.16,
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
        14.8,
        16.74,
        17.84,
        24.58,
        30.89,
        32.32,
        40.97,
        469.56
      ],
      "allocMb": [
        5.07,
        9.3,
        6.49,
        13.48,
        21.08,
        17.61,
        34.71,
        854.05
      ],
      "errorMs": [
        0.52,
        0.76,
        0.35,
        0.79,
        1.06,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        1.54,
        2.219,
        1.03,
        2.318,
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
        101.61,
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
        4.07,
        21.83,
        23.14,
        9.46,
        18.43
      ],
      "stdDevMs": [
        11.946,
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
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "EPPlus"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        42.48,
        44.21,
        172.54,
        232.98,
        299.15,
        671.33,
        703.1
      ],
      "allocMb": [
        14.24,
        15.22,
        101.71,
        158.56,
        132.24,
        234.02,
        415.54
      ],
      "errorMs": [
        1.48,
        0.88,
        3.31,
        4.63,
        8.1,
        16.26,
        14.22
      ],
      "stdDevMs": [
        4.321,
        2.056,
        9.441,
        13.503,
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
        69.23,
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
        1.77,
        11.61,
        15.38,
        15.49,
        67.15
      ],
      "stdDevMs": [
        5.127,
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
        60.89,
        160.12,
        225.01,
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
        1.47,
        3.2,
        4.47,
        7.25,
        13.31,
        18.85,
        47.02
      ],
      "stdDevMs": [
        4.347,
        8.09,
        11.219,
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
        72.8,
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
        1.66,
        12.51,
        11.27,
        10.41,
        18.39
      ],
      "stdDevMs": [
        4.871,
        36.48,
        26.559,
        9.228,
        49.723
      ]
    }
  ]
};
