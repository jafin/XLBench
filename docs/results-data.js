window.XLBENCH_DATA = {
  "updated": "2026-12-26 17:38:09Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.961.1-rc.12",
    "OfficeIMO": "4.0.1",
    "XLibur OpenXML": "3.5.102",
    "Telerik": "2026.4.1214.100",
    "IronXL": "2026.8.1"
  },
  "commercial": [
    "EPPlus",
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
    "XLibur OpenXML": "3.5.102, DefaultJob, captured 2026-12-19"
  },
  "scenarios": [
    {
      "key": "OpenAmendPropertiesAndSave",
      "label": "Read \u00B7 open \u002B set properties \u002B save",
      "libraries": [
        "OfficeIMO",
        "OpenXML SDK",
        "XLibur",
        "XLibur OpenXML",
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
        "3.5.102, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.13,
        0.28,
        0.31,
        0.4,
        9.54,
        26.23,
        46.92,
        95.92,
        208.75
      ],
      "allocMb": [
        0.31,
        0.34,
        0.61,
        0.34,
        1.89,
        13.81,
        13.18,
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
        1.89,
        155.76
      ],
      "stdDevMs": [
        0.002,
        0.015,
        0.013,
        0.026,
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
        null,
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
        115.87,
        149.71,
        338.48,
        642.82,
        731.09,
        1139.25,
        1435.34,
        2753.34,
        2899.87,
        5951.93,
        9318.11
      ],
      "allocMb": [
        39.13,
        30.37,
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
        2.2,
        2.53,
        9.48,
        30.69,
        17.72,
        21.79,
        28.48,
        52.08,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        1.953,
        2.368,
        27.805,
        84.528,
        52.26,
        7.771,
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
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "EPPlus",
        "OpenXML SDK",
        "NPOI",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        479.92,
        572.97,
        2321.22,
        3204.78,
        3553.57,
        4255.97,
        10219.14,
        11703.7
      ],
      "allocMb": [
        156.86,
        295.62,
        455.33,
        1363.03,
        906.26,
        1613.88,
        5568.2,
        1864.02
      ],
      "errorMs": [
        2.97,
        9.97,
        46.06,
        62.36,
        51.98,
        80.64,
        180.13,
        529.36
      ],
      "stdDevMs": [
        2.776,
        9.33,
        67.515,
        61.242,
        13.498,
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
        "OfficeIMO",
        "XLibur",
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
        null,
        "0.5.8, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        33.82,
        38.26,
        123.01,
        255.49,
        412.98,
        437.9,
        559.18,
        1405.87,
        2327.42,
        2763.28
      ],
      "allocMb": [
        6.42,
        7.82,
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
        0.68,
        0.76,
        4.38,
        7.68,
        7.11,
        8.7,
        11.05,
        62.21,
        44.44,
        54.93
      ],
      "stdDevMs": [
        0.694,
        0.672,
        12.909,
        22.513,
        6.65,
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
        null,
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
        15.31,
        20.03,
        46.89,
        67.53,
        117.99,
        148.24,
        259.92,
        458.29,
        526.52,
        943.14,
        1957.64
      ],
      "allocMb": [
        9.29,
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
        0.1,
        0.14,
        1.25,
        1.62,
        2.26,
        1.29,
        5.17,
        8.83,
        10.44,
        18.52,
        38.38
      ],
      "stdDevMs": [
        0.089,
        0.108,
        3.683,
        4.772,
        2.935,
        1.206,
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
        "OfficeIMO",
        "XLibur",
        "OpenXML SDK",
        "XLibur OpenXML",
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
        "3.5.102, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        2.91,
        4.44,
        7.81,
        8.27,
        17.99,
        20.44,
        37.37,
        156.37,
        387.85
      ],
      "allocMb": [
        1.62,
        1.85,
        4.92,
        4.16,
        13.92,
        8.27,
        16.43,
        426.34,
        237.38
      ],
      "errorMs": [
        0.06,
        0.09,
        0.06,
        0.18,
        0.63,
        0.46,
        0.74,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.146,
        0.122,
        0.054,
        0.533,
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
        2.73,
        4.64,
        12.73,
        25.09,
        105.77,
        428.1,
        454.41,
        1577.27,
        5789.46
      ],
      "allocMb": [
        1.71,
        2.2,
        5.72,
        9.8,
        142.52,
        340.69,
        413.38,
        753.86,
        16600.52
      ],
      "errorMs": [
        0.01,
        0.09,
        0.18,
        0.37,
        3.65,
        9.73,
        9.2,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.009,
        0.113,
        0.163,
        0.344,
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
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        3.46,
        5.24,
        17.97,
        21.57,
        30.26,
        32.24,
        45.36,
        113.28,
        196.73
      ],
      "allocMb": [
        1.64,
        2.32,
        11.45,
        8.19,
        13.05,
        14.02,
        30.72,
        104.88,
        272.7
      ],
      "errorMs": [
        0.03,
        0.03,
        0.87,
        0.39,
        0.49,
        1.36,
        1.74,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.023,
        0.032,
        2.536,
        0.347,
        0.434,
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
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        15.73,
        24.71,
        162.59,
        168.47,
        222.48
      ],
      "allocMb": [
        4.78,
        9.4,
        129.61,
        48.72,
        156.51
      ],
      "errorMs": [
        0.11,
        0.49,
        7.63,
        4.71,
        8.54
      ],
      "stdDevMs": [
        0.107,
        0.949,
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
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "ClosedXML",
        "EPPlus",
        "Telerik"
      ],
      "snapshotOf": [
        null,
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.7,
        9.3,
        16.74,
        17.32,
        30.89,
        32.32,
        40.97,
        469.56
      ],
      "allocMb": [
        3.58,
        4.59,
        9.3,
        13.48,
        21.08,
        17.61,
        34.71,
        854.05
      ],
      "errorMs": [
        0.04,
        0.19,
        0.76,
        0.34,
        1.06,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        0.042,
        0.543,
        2.219,
        0.752,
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
        "OfficeIMO",
        "XLibur",
        "ClosedXML",
        "EPPlus",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        29.01,
        60.07,
        650.24,
        725.71,
        864.64
      ],
      "allocMb": [
        18.35,
        24.84,
        233.98,
        415.54,
        406.3
      ],
      "errorMs": [
        0.47,
        0.66,
        21.83,
        23.14,
        9.46
      ],
      "stdDevMs": [
        0.416,
        0.555,
        62.973,
        68.216,
        8.384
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
        null,
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "8.7.4, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        25.36,
        26.21,
        172.54,
        187.47,
        299.15,
        671.33,
        703.1
      ],
      "allocMb": [
        14.53,
        15.22,
        101.71,
        158.56,
        132.24,
        234.02,
        415.54
      ],
      "errorMs": [
        0.26,
        0.52,
        3.31,
        3.72,
        8.1,
        16.26,
        14.22
      ],
      "stdDevMs": [
        0.218,
        0.511,
        9.441,
        4.966,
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
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        29.62,
        33.82,
        501.05,
        560.24,
        780.16
      ],
      "allocMb": [
        18.04,
        14.76,
        395.81,
        186.81,
        253.86
      ],
      "errorMs": [
        0.58,
        0.67,
        11.61,
        15.38,
        15.49
      ],
      "stdDevMs": [
        0.829,
        1.549,
        33.68,
        43.378,
        30.572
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
      "key": "WriteStyledAndSave",
      "label": "Mixed \u00B7 write \u002B bold and filled rows \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "XLibur OpenXML",
        "OpenXML SDK",
        "NPOI",
        "EPPlus",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        null,
        "3.5.102, DefaultJob, captured 2026-12-19",
        null,
        "2.8.2, DefaultJob, captured 2026-12-20",
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        32.51,
        43.31,
        160.12,
        170.05,
        244.13,
        669.93,
        743.62
      ],
      "allocMb": [
        11.65,
        13.02,
        85.31,
        136.05,
        89.45,
        675.93,
        288.19
      ],
      "errorMs": [
        0.24,
        0.63,
        3.2,
        3.36,
        7.25,
        13.31,
        18.85
      ],
      "stdDevMs": [
        0.203,
        0.585,
        8.09,
        3.449,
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
        "OfficeIMO",
        "XLibur",
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        null,
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2.8.2, DefaultJob, captured 2026-12-20"
      ],
      "timeMs": [
        18.21,
        30.34,
        481.22,
        565.71,
        714.85
      ],
      "allocMb": [
        11.54,
        10.21,
        322.85,
        200.58,
        314.73
      ],
      "errorMs": [
        0.23,
        0.48,
        12.51,
        11.27,
        10.41
      ],
      "stdDevMs": [
        0.218,
        0.451,
        36.48,
        26.559,
        9.228
      ],
      "dnf": [
        false,
        false,
        false,
        false,
        false
      ]
    }
  ]
};
