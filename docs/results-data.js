window.XLBENCH_DATA = {
  "updated": "2026-12-27 15:02:04Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.961.1-rc.39",
    "OfficeIMO": "4.0.1",
    "XLibur OpenXML": "3.5.102",
    "Telerik": "2026.4.1214.100",
    "IronXL": "2026.8.1"
  },
  "commercial": [
    "EPPlus",
    "NPOI",
    "Telerik",
    "IronXL"
  ],
  "snapshots": {
    "ClosedXML": "0.105.1, DefaultJob, captured 2026-12-19",
    "EPPlus": "8.7.4, DefaultJob, captured 2026-12-19",
    "IronXL": "2026.8.1, Job-HTCPYF, captured 2026-08-03",
    "MiniExcel": "2.0.1, DefaultJob, captured 2026-12-19",
    "NPOI": "2.8.2, DefaultJob, captured 2026-12-20",
    "OfficeIMO": "4.0.1, DefaultJob, captured 2026-12-26",
    "Sylvan": "0.5.8, DefaultJob, captured 2026-12-19",
    "Telerik": "2026.4.1214.100, DefaultJob, captured 2026-12-19"
  },
  "scenarios": [
    {
      "key": "OpenAmendPropertiesAndSave",
      "label": "Read \u00B7 open \u002B set properties \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "EPPlus",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.13,
        0.16,
        0.29,
        0.29,
        9.54,
        26.23,
        46.92,
        95.92,
        208.75
      ],
      "allocMb": [
        0.37,
        0.31,
        0.34,
        0.34,
        1.89,
        13.81,
        13.18,
        182.73,
        152.81
      ],
      "errorMs": [
        0,
        0,
        0.01,
        0.01,
        0.19,
        0.55,
        0.93,
        1.89,
        155.76
      ],
      "stdDevMs": [
        0.001,
        0.011,
        0.015,
        0.019,
        0.503,
        1.614,
        1.842,
        4.017,
        92.688
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "OpenAndReadAll",
      "label": "Read \u00B7 open \u002B read all cells",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "Sylvan",
        "XLibur OpenXML",
        "MiniExcel",
        "OpenXML SDK",
        "EPPlus",
        "NPOI",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        "0.5.8, DefaultJob, captured 2026-12-19",
        null,
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        153.57,
        183.22,
        338.48,
        548.28,
        642.82,
        1101.79,
        1435.34,
        2753.34,
        2899.87,
        5951.93,
        9318.11
      ],
      "allocMb": [
        30.37,
        39.13,
        27.3,
        270.99,
        226.37,
        633.2,
        931.35,
        1086.26,
        840.77,
        3962.72,
        6333.04
      ],
      "errorMs": [
        2.97,
        3.66,
        9.48,
        6.24,
        30.69,
        18.94,
        28.48,
        52.08,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        2.912,
        7.047,
        27.805,
        5.838,
        84.528,
        6.753,
        57.534,
        93.91,
        155.849,
        93.468,
        315.727
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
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
        "OpenXML SDK",
        "NPOI",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        422.45,
        552.53,
        1854.24,
        3204.78,
        3596.65,
        4255.97,
        10219.14,
        11703.7
      ],
      "allocMb": [
        124.55,
        156.87,
        455.33,
        1363.03,
        906.26,
        1613.88,
        5568.2,
        1864.02
      ],
      "errorMs": [
        4.53,
        11.05,
        33.13,
        62.36,
        64.87,
        80.64,
        180.13,
        529.36
      ],
      "stdDevMs": [
        4.239,
        28.119,
        8.604,
        61.242,
        23.134,
        75.431,
        159.682,
        1560.817
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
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
        "OpenXML SDK",
        "NPOI",
        "EPPlus",
        "MiniExcel",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        "0.5.8, DefaultJob, captured 2026-12-19",
        null,
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        37.89,
        39.61,
        123.01,
        193.62,
        421.48,
        437.9,
        559.18,
        1405.87,
        2327.42,
        2763.28
      ],
      "allocMb": [
        7.82,
        6.42,
        21.6,
        76.13,
        162.81,
        211.8,
        362.66,
        499.72,
        2377.58,
        1023.57
      ],
      "errorMs": [
        0.37,
        1.67,
        4.38,
        2.71,
        4.62,
        8.7,
        11.05,
        62.21,
        44.44,
        54.93
      ],
      "stdDevMs": [
        0.325,
        4.901,
        12.909,
        2.401,
        4.097,
        24.948,
        26.054,
        183.428,
        47.556,
        104.504
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "CreateAndSave",
      "label": "Write \u00B7 create \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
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
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        18.38,
        19.86,
        46.89,
        67.53,
        113.42,
        149.85,
        259.92,
        458.29,
        526.52,
        943.14,
        1957.64
      ],
      "allocMb": [
        3.41,
        9.29,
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
        0.07,
        0.41,
        1.25,
        1.62,
        1.96,
        0.91,
        5.17,
        8.83,
        10.44,
        18.52,
        38.38
      ],
      "stdDevMs": [
        0.065,
        1.209,
        3.683,
        4.772,
        1.835,
        0.854,
        12.286,
        25.622,
        25.203,
        11.02,
        55.042
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "CreateStockReport",
      "label": "Report \u00B7 data \u002B conditional formatting \u002B chart",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        2.82,
        3.8,
        6.84,
        7.65,
        17.99,
        20.44,
        37.37,
        156.37,
        387.85
      ],
      "allocMb": [
        1.54,
        1.62,
        4.16,
        4.92,
        13.92,
        8.27,
        16.43,
        426.34,
        237.38
      ],
      "errorMs": [
        0.06,
        0.18,
        0.07,
        0.11,
        0.63,
        0.46,
        0.74,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.114,
        0.544,
        0.061,
        0.095,
        1.75,
        1.3,
        2.084,
        10.818,
        24.173
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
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
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        3.15,
        4.2,
        14.23,
        24.71,
        105.77,
        428.1,
        454.41,
        1577.27,
        5789.46
      ],
      "allocMb": [
        1.71,
        1.79,
        5.72,
        9.8,
        142.52,
        340.69,
        413.38,
        753.86,
        16600.52
      ],
      "errorMs": [
        0.07,
        0.08,
        0.26,
        0.38,
        3.65,
        9.73,
        9.2,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.196,
        0.077,
        0.245,
        0.359,
        10.7,
        28.383,
        26.261,
        41.643,
        132.61
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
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
        "OpenXML SDK",
        "ClosedXML",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        3.97,
        3.98,
        17.97,
        20.2,
        32.01,
        32.24,
        45.36,
        113.28,
        196.73
      ],
      "allocMb": [
        1.63,
        1.4,
        11.45,
        8.19,
        13.05,
        14.02,
        30.72,
        104.88,
        272.7
      ],
      "errorMs": [
        0.08,
        0.08,
        0.87,
        0.4,
        0.5,
        1.36,
        1.74,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.211,
        0.118,
        2.536,
        0.833,
        0.47,
        3.963,
        5.107,
        27.764,
        19.729
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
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
        "4.0.1, DefaultJob, captured 2026-12-26",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        16.68,
        18.83,
        162.59,
        168.47,
        222.48
      ],
      "allocMb": [
        4.7,
        4.78,
        129.61,
        48.72,
        156.51
      ],
      "errorMs": [
        0.33,
        0.5,
        7.63,
        4.71,
        8.54
      ],
      "stdDevMs": [
        0.803,
        1.449,
        22.502,
        13.736,
        25.032
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "FillTemplateAndSave",
      "label": "Template \u00B7 fill Excel-authored template \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "EPPlus",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.82,
        9.08,
        11.72,
        17.05,
        30.89,
        32.32,
        40.97,
        469.56
      ],
      "allocMb": [
        3.31,
        3.58,
        9.3,
        13.48,
        21.08,
        17.61,
        34.71,
        854.05
      ],
      "errorMs": [
        0.13,
        0.21,
        0.23,
        0.34,
        1.06,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        0.153,
        0.612,
        0.358,
        0.905,
        3.126,
        5.934,
        3.358,
        23.328
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "WriteFormulaColumnAndSave",
      "label": "Mixed \u00B7 write \u002B formula column \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "ClosedXML",
        "EPPlus",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        23.65,
        35.99,
        336.57,
        428.87,
        650.24,
        725.71,
        864.64
      ],
      "allocMb": [
        19.32,
        18.35,
        111.64,
        142.01,
        233.98,
        415.54,
        406.3
      ],
      "errorMs": [
        0.35,
        1.16,
        6.64,
        6.57,
        21.83,
        23.14,
        9.46
      ],
      "stdDevMs": [
        0.31,
        3.37,
        9.939,
        5.822,
        62.973,
        68.216,
        8.384
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false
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
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        25.84,
        34.16,
        140.15,
        185.91,
        299.15,
        671.33,
        703.1
      ],
      "allocMb": [
        5.92,
        14.53,
        101.71,
        158.56,
        132.24,
        234.02,
        415.54
      ],
      "errorMs": [
        0.17,
        1.5,
        2.78,
        3.69,
        8.1,
        16.26,
        14.22
      ],
      "stdDevMs": [
        0.16,
        4.423,
        3.197,
        6.066,
        23.622,
        47.937,
        41.264
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "WriteReadBackAndSave",
      "label": "Mixed \u00B7 write \u002B read every cell back \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        21.83,
        35.45,
        269.13,
        433.11,
        501.05,
        560.24,
        780.16
      ],
      "allocMb": [
        14.96,
        18.04,
        91.75,
        140.58,
        395.81,
        186.81,
        253.86
      ],
      "errorMs": [
        0.35,
        1.11,
        2.56,
        6.8,
        11.61,
        15.38,
        15.49
      ],
      "stdDevMs": [
        0.324,
        3.212,
        1.999,
        9.527,
        33.68,
        43.378,
        30.572
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "WriteStyledAndSave",
      "label": "Mixed \u00B7 write \u002B bold and filled rows \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "EPPlus",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        21.87,
        43.79,
        139.94,
        171.78,
        244.13,
        669.93,
        743.62
      ],
      "allocMb": [
        3.49,
        11.65,
        85.31,
        136.05,
        89.45,
        675.93,
        288.19
      ],
      "errorMs": [
        0.13,
        2.47,
        1.43,
        2.83,
        7.25,
        13.31,
        18.85
      ],
      "stdDevMs": [
        0.118,
        7.297,
        1.341,
        2.509,
        21.387,
        37.103,
        53.159
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    },
    {
      "key": "WriteInsertRowAndSave",
      "label": "Mixed \u00B7 write \u002B insert a row \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        "4.0.1, DefaultJob, captured 2026-12-26",
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        17.86,
        23.36,
        283.64,
        347.01,
        481.22,
        565.71,
        714.85
      ],
      "allocMb": [
        10.4,
        11.54,
        91.75,
        116.17,
        322.85,
        200.58,
        314.73
      ],
      "errorMs": [
        0.25,
        0.66,
        4.21,
        5.16,
        12.51,
        11.27,
        10.41
      ],
      "stdDevMs": [
        0.206,
        1.92,
        3.934,
        4.831,
        36.48,
        26.559,
        9.228
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false,
        false,
        false
      ]
    }
  ]
};
