window.XLBENCH_DATA = {
  "updated": "2027-01-02 21:54:32Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.961.1-rc.39",
    "OfficeIMO": "4.1.0",
    "NanoXLSX": "3.2.2",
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
    "Sylvan": "0.5.8, DefaultJob, captured 2026-12-19",
    "Telerik": "2026.4.1214.100, DefaultJob, captured 2026-12-19",
    "XLibur": "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
    "XLibur OpenXML": "3.5.102, DefaultJob, captured 2026-12-27"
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
        "NanoXLSX",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.13,
        0.25,
        0.29,
        0.48,
        9.54,
        26.23,
        46.92,
        52.82,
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
        17.7,
        182.73,
        152.81
      ],
      "errorMs": [
        0,
        0.01,
        0.01,
        0.01,
        0.19,
        0.55,
        0.93,
        1.05,
        1.89,
        155.76
      ],
      "stdDevMs": [
        0.001,
        0.016,
        0.015,
        0.017,
        0.503,
        1.614,
        1.842,
        2.632,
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
        "NanoXLSX",
        "NPOI",
        "ClosedXML",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "0.5.8, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-27",
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        153.57,
        225.2,
        338.48,
        548.28,
        642.82,
        1269.93,
        1435.34,
        2675.99,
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
        916.9,
        1086.26,
        840.77,
        3962.72,
        6333.04
      ],
      "errorMs": [
        2.97,
        10.19,
        9.48,
        6.24,
        30.69,
        31.29,
        28.48,
        107.78,
        52.08,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        2.912,
        30.044,
        27.805,
        5.838,
        84.528,
        89.784,
        57.534,
        317.798,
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
        "NPOI",
        "OpenXML SDK",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        422.45,
        876.99,
        1854.24,
        3204.78,
        4255.97,
        5150.71,
        10219.14,
        11703.7
      ],
      "allocMb": [
        124.55,
        150.86,
        455.33,
        1363.03,
        1613.88,
        906.26,
        5568.2,
        1864.02
      ],
      "errorMs": [
        4.53,
        17.44,
        33.13,
        62.36,
        80.64,
        276.78,
        180.13,
        529.36
      ],
      "stdDevMs": [
        4.239,
        42.773,
        8.604,
        61.242,
        75.431,
        802.992,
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
        "NPOI",
        "EPPlus",
        "OpenXML SDK",
        "MiniExcel",
        "Telerik",
        "ClosedXML",
        "NanoXLSX"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "0.5.8, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-27",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null
      ],
      "timeMs": [
        37.89,
        55.66,
        123.01,
        193.62,
        437.9,
        559.18,
        710.65,
        1405.87,
        2327.42,
        2763.28,
        5443.86
      ],
      "allocMb": [
        7.82,
        6.48,
        21.6,
        76.13,
        211.8,
        362.66,
        162.81,
        499.72,
        2377.58,
        1023.57,
        258.04
      ],
      "errorMs": [
        0.37,
        1.1,
        4.38,
        2.71,
        8.7,
        11.05,
        15.21,
        62.21,
        44.44,
        54.93,
        150.45
      ],
      "stdDevMs": [
        0.325,
        2.59,
        12.909,
        2.401,
        24.948,
        26.054,
        44.835,
        183.428,
        47.556,
        104.504,
        441.23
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
        "NanoXLSX",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-27",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        17.35,
        18.38,
        46.89,
        67.53,
        113.42,
        159.38,
        259.92,
        458.29,
        526.52,
        654.64,
        943.14,
        1957.64
      ],
      "allocMb": [
        4.58,
        3.41,
        13.27,
        81.81,
        83.45,
        134.19,
        93.04,
        181.09,
        322.83,
        330.37,
        797.63,
        1999.14
      ],
      "errorMs": [
        0.35,
        0.07,
        1.25,
        1.62,
        1.96,
        2.45,
        5.17,
        8.83,
        10.44,
        9.96,
        18.52,
        38.38
      ],
      "stdDevMs": [
        0.529,
        0.065,
        3.683,
        4.772,
        1.835,
        2.917,
        12.286,
        25.622,
        25.203,
        9.313,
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
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        2.82,
        3.23,
        6.84,
        9.33,
        17.99,
        20.44,
        37.37,
        156.37,
        387.85
      ],
      "allocMb": [
        1.54,
        1.48,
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
        0.06,
        0.07,
        0.61,
        0.63,
        0.46,
        0.74,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.114,
        0.145,
        0.061,
        1.81,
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
        null,
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        "3.5.102, DefaultJob, captured 2026-12-27",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        3.69,
        4.2,
        14.23,
        34.46,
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
        0.12,
        0.08,
        0.26,
        1.31,
        3.65,
        9.73,
        9.2,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.346,
        0.077,
        0.245,
        3.874,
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
        "XLibur",
        "OfficeIMO",
        "EPPlus",
        "XLibur OpenXML",
        "ClosedXML",
        "NPOI",
        "OpenXML SDK",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-27",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        3.98,
        4.65,
        17.97,
        20.2,
        32.24,
        45.36,
        47.75,
        113.28,
        196.73
      ],
      "allocMb": [
        1.4,
        1.63,
        11.45,
        8.19,
        14.02,
        30.72,
        13.05,
        104.88,
        272.7
      ],
      "errorMs": [
        0.08,
        0.14,
        0.87,
        0.4,
        1.36,
        1.74,
        1.06,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.118,
        0.406,
        2.536,
        0.833,
        3.963,
        5.107,
        3.135,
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
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        16.68,
        23.36,
        162.59,
        168.47,
        222.48
      ],
      "allocMb": [
        4.7,
        4.55,
        129.61,
        48.72,
        156.51
      ],
      "errorMs": [
        0.33,
        1.02,
        7.63,
        4.71,
        8.54
      ],
      "stdDevMs": [
        0.803,
        3.017,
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
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.82,
        10.08,
        11.72,
        19.37,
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
        0.65,
        0.23,
        0.38,
        1.06,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        0.153,
        1.903,
        0.358,
        0.944,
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
        "ClosedXML",
        "EPPlus",
        "NPOI",
        "NanoXLSX",
        "OpenXML SDK"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        null
      ],
      "timeMs": [
        23.65,
        63.08,
        336.57,
        650.24,
        725.71,
        864.64,
        866.32,
        1005.31
      ],
      "allocMb": [
        19.32,
        14.15,
        111.64,
        233.98,
        415.54,
        406.3,
        429.42,
        142.16
      ],
      "errorMs": [
        0.35,
        1.25,
        6.64,
        21.83,
        23.14,
        9.46,
        28.9,
        41.53
      ],
      "stdDevMs": [
        0.31,
        2.848,
        9.939,
        62.973,
        68.216,
        8.384,
        81.046,
        122.441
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
      "key": "WriteFormulaInlineAndSave",
      "label": "Mixed \u00B7 write \u002B formula column row by row \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "NPOI",
        "OpenXML SDK",
        "ClosedXML",
        "EPPlus",
        "NanoXLSX"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        null
      ],
      "timeMs": [
        25.84,
        56.86,
        140.15,
        299.15,
        319.27,
        671.33,
        703.1,
        1001.15
      ],
      "allocMb": [
        5.92,
        10.34,
        101.71,
        132.24,
        158.56,
        234.02,
        415.54,
        428.66
      ],
      "errorMs": [
        0.17,
        1.19,
        2.78,
        8.1,
        6.34,
        16.26,
        14.22,
        30.12
      ],
      "stdDevMs": [
        0.16,
        3.489,
        3.197,
        23.622,
        17.883,
        47.937,
        41.264,
        88.802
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
      "key": "WriteReadBackAndSave",
      "label": "Mixed \u00B7 write \u002B read every cell back \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "EPPlus",
        "ClosedXML",
        "NPOI",
        "OpenXML SDK",
        "NanoXLSX"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        null
      ],
      "timeMs": [
        21.83,
        56.79,
        269.13,
        501.05,
        560.24,
        780.16,
        837.04,
        1241.01
      ],
      "allocMb": [
        14.96,
        13.34,
        91.75,
        395.81,
        186.81,
        253.86,
        140.71,
        330.37
      ],
      "errorMs": [
        0.35,
        1.13,
        2.56,
        11.61,
        15.38,
        15.49,
        32.01,
        44.31
      ],
      "stdDevMs": [
        0.324,
        2.248,
        1.999,
        33.68,
        43.378,
        30.572,
        91.324,
        130.648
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
      "key": "WriteStyledAndSave",
      "label": "Mixed \u00B7 write \u002B bold and filled rows \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "NPOI",
        "OpenXML SDK",
        "EPPlus",
        "ClosedXML",
        "NanoXLSX"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null
      ],
      "timeMs": [
        21.87,
        65.44,
        139.94,
        244.13,
        294.21,
        669.93,
        743.62,
        2625.4
      ],
      "allocMb": [
        3.49,
        7.07,
        85.31,
        89.45,
        136.05,
        675.93,
        288.19,
        585.07
      ],
      "errorMs": [
        0.13,
        1.3,
        1.43,
        7.25,
        5.87,
        13.31,
        18.85,
        90.78
      ],
      "stdDevMs": [
        0.118,
        3.349,
        1.341,
        21.387,
        16.181,
        37.103,
        53.159,
        267.661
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
      "key": "WriteInsertRowAndSave",
      "label": "Mixed \u00B7 write \u002B insert a row \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "XLibur OpenXML",
        "EPPlus",
        "ClosedXML",
        "OpenXML SDK",
        "NPOI",
        "NanoXLSX"
      ],
      "snapshotOf": [
        "0.961.1-rc.39, DefaultJob, captured 2026-12-27",
        null,
        "3.5.102, DefaultJob, captured 2026-12-27",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        null
      ],
      "timeMs": [
        17.86,
        36.06,
        283.64,
        481.22,
        565.71,
        664.6,
        714.85,
        1222.09
      ],
      "allocMb": [
        10.4,
        6.84,
        91.75,
        322.85,
        200.58,
        116.29,
        314.73,
        346.69
      ],
      "errorMs": [
        0.25,
        0.76,
        4.21,
        12.51,
        11.27,
        16.76,
        10.41,
        38.55
      ],
      "stdDevMs": [
        0.206,
        2.186,
        3.934,
        36.48,
        26.559,
        48.617,
        9.228,
        113.069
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
    }
  ]
};
