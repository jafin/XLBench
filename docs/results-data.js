window.XLBENCH_DATA = {
  "updated": "2026-12-27 09:58:40Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.4",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.2",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.961.1-rc.31",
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
        "XLibur",
        "OfficeIMO",
        "OpenXML SDK",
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
        0.15,
        0.16,
        0.35,
        0.4,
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
        0.011,
        0.011,
        0.029,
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
        183.22,
        185.73,
        338.48,
        642.82,
        731.09,
        1395.57,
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
        3.66,
        3.7,
        9.48,
        30.69,
        17.72,
        71.69,
        28.48,
        52.08,
        57.65,
        99.92,
        477.33
      ],
      "stdDevMs": [
        7.047,
        9.806,
        27.805,
        84.528,
        52.26,
        37.494,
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
        552.53,
        565.64,
        2321.22,
        3204.78,
        4196.38,
        4255.97,
        10219.14,
        11703.7
      ],
      "allocMb": [
        156.87,
        127.19,
        455.33,
        1363.03,
        906.26,
        1613.88,
        5568.2,
        1864.02
      ],
      "errorMs": [
        11.05,
        19.4,
        46.06,
        62.36,
        512.12,
        80.64,
        180.13,
        529.36
      ],
      "stdDevMs": [
        28.119,
        56.904,
        67.515,
        61.242,
        227.382,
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
        "NPOI",
        "OpenXML SDK",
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
        "2.8.2, DefaultJob, captured 2026-12-20",
        null,
        "8.7.4, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1214.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        39.61,
        41.37,
        123.01,
        255.49,
        437.9,
        480.49,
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
        211.8,
        162.81,
        362.66,
        499.72,
        2377.58,
        1023.57
      ],
      "errorMs": [
        1.67,
        1.52,
        4.38,
        7.68,
        8.7,
        7.77,
        11.05,
        62.21,
        44.44,
        54.93
      ],
      "stdDevMs": [
        4.901,
        4.339,
        12.909,
        22.513,
        24.948,
        7.266,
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
        19.86,
        28.98,
        46.89,
        67.53,
        117.99,
        189.13,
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
        0.41,
        0.38,
        1.25,
        1.62,
        2.26,
        7.2,
        5.17,
        8.83,
        10.44,
        18.52,
        38.38
      ],
      "stdDevMs": [
        1.209,
        0.335,
        3.683,
        4.772,
        2.935,
        21.218,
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
        3.25,
        3.8,
        8.27,
        8.81,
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
        0.12,
        0.18,
        0.18,
        0.18,
        0.63,
        0.46,
        0.74,
        3.84,
        36.55
      ],
      "stdDevMs": [
        0.343,
        0.544,
        0.533,
        0.49,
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
        3.15,
        4.97,
        12.73,
        29.33,
        105.77,
        428.1,
        454.41,
        1577.27,
        5789.46
      ],
      "allocMb": [
        1.71,
        1.94,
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
        0.22,
        0.18,
        0.88,
        3.65,
        9.73,
        9.2,
        62.96,
        115.15
      ],
      "stdDevMs": [
        0.196,
        0.638,
        0.163,
        2.576,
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
        "ClosedXML",
        "OpenXML SDK",
        "NPOI",
        "IronXL",
        "Telerik"
      ],
      "snapshotOf": [
        null,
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
        3.97,
        5.52,
        17.97,
        21.57,
        32.24,
        36.51,
        45.36,
        113.28,
        196.73
      ],
      "allocMb": [
        1.63,
        2.01,
        11.45,
        8.19,
        14.02,
        13.05,
        30.72,
        104.88,
        272.7
      ],
      "errorMs": [
        0.08,
        0.15,
        0.87,
        0.39,
        1.36,
        1.8,
        1.74,
        41.97,
        6.69
      ],
      "stdDevMs": [
        0.211,
        0.425,
        2.536,
        0.347,
        3.963,
        5.223,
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
        18.83,
        20.56,
        162.59,
        168.47,
        222.48
      ],
      "allocMb": [
        4.78,
        7.21,
        129.61,
        48.72,
        156.51
      ],
      "errorMs": [
        0.5,
        1.29,
        7.63,
        4.71,
        8.54
      ],
      "stdDevMs": [
        1.449,
        3.774,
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
        9.08,
        9.17,
        16.74,
        20.47,
        30.89,
        32.32,
        40.97,
        469.56
      ],
      "allocMb": [
        3.58,
        3.31,
        9.3,
        13.48,
        21.08,
        17.61,
        34.71,
        854.05
      ],
      "errorMs": [
        0.21,
        0.32,
        0.76,
        0.87,
        1.06,
        2.01,
        1.16,
        9.3
      ],
      "stdDevMs": [
        0.612,
        0.952,
        2.219,
        2.551,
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
        35.99,
        57.54,
        650.24,
        725.71,
        864.64
      ],
      "allocMb": [
        18.35,
        19.32,
        233.98,
        415.54,
        406.3
      ],
      "errorMs": [
        1.16,
        1.36,
        21.83,
        23.14,
        9.46
      ],
      "stdDevMs": [
        3.37,
        3.939,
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
        34.16,
        39.31,
        172.54,
        210,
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
        1.5,
        0.77,
        3.31,
        4.19,
        8.1,
        16.26,
        14.22
      ],
      "stdDevMs": [
        4.423,
        1.217,
        9.441,
        10.89,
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
        27.98,
        35.45,
        501.05,
        560.24,
        780.16
      ],
      "allocMb": [
        14.96,
        18.04,
        395.81,
        186.81,
        253.86
      ],
      "errorMs": [
        1.01,
        1.11,
        11.61,
        15.38,
        15.49
      ],
      "stdDevMs": [
        2.947,
        3.212,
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
        43.79,
        61.14,
        160.12,
        189.54,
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
        2.47,
        1.62,
        3.2,
        3.18,
        7.25,
        13.31,
        18.85
      ],
      "stdDevMs": [
        7.297,
        4.745,
        8.09,
        5.486,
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
        22.18,
        23.36,
        481.22,
        565.71,
        714.85
      ],
      "allocMb": [
        10.4,
        11.54,
        322.85,
        200.58,
        314.73
      ],
      "errorMs": [
        0.75,
        0.66,
        12.51,
        11.27,
        10.41
      ],
      "stdDevMs": [
        2.205,
        1.92,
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
