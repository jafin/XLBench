window.XLBENCH_DATA = {
  "updated": "2026-12-19 12:11:58Z",
  "versions": {
    "ClosedXML": "0.105.1",
    "EPPlus": "8.7.3",
    "OpenXML SDK": "3.5.1",
    "NPOI": "2.8.1",
    "MiniExcel": "2.0.1",
    "Sylvan": "0.5.8",
    "XLibur": "0.910.0",
    "OfficeIMO": "3.6.2",
    "Telerik": "2026.4.1207.100",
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
        null,
        null,
        null,
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.41,
        0.42,
        0.47,
        8.61,
        29.88,
        46.92,
        91.1,
        208.75
      ],
      "allocMb": [
        0.34,
        0.62,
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
        0.15,
        0.63,
        0.93,
        2.37,
        155.76
      ],
      "stdDevMs": [
        0.026,
        0.03,
        0.038,
        0.122,
        1.834,
        1.842,
        6.944,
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
        185.92,
        338.48,
        629.1,
        642.82,
        1471.96,
        1597.62,
        2858.93,
        2899.87,
        6204.45,
        9318.11
      ],
      "allocMb": [
        50.58,
        27.3,
        93.93,
        226.37,
        633.2,
        931.35,
        1086.26,
        840.77,
        3934.68,
        6333.04
      ],
      "errorMs": [
        4.92,
        9.48,
        16.73,
        30.69,
        29.14,
        36.29,
        56.61,
        57.65,
        123.94,
        477.33
      ],
      "stdDevMs": [
        14.432,
        27.805,
        49.338,
        84.528,
        68.118,
        106.44,
        104.927,
        155.849,
        328.659,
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
        "NPOI",
        "OpenXML SDK",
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
        1138.91,
        1229.67,
        3438.49,
        4371.31,
        4844.96,
        10616.72,
        11703.7
      ],
      "allocMb": [
        386.08,
        343.33,
        1363.02,
        1613.88,
        906.26,
        5591.37,
        1864.02
      ],
      "errorMs": [
        22.66,
        24.74,
        64.55,
        84.79,
        137.64,
        206.41,
        529.36
      ],
      "stdDevMs": [
        63.552,
        72.546,
        150.894,
        110.256,
        385.954,
        296.023,
        1560.817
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
        "EPPlus",
        "OpenXML SDK",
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
        68.94,
        123.01,
        460.59,
        533.18,
        550.95,
        568.24,
        1405.87,
        2635.81,
        2763.28
      ],
      "allocMb": [
        12.03,
        21.6,
        211.8,
        178.03,
        360.64,
        162.81,
        499.72,
        2377.77,
        1023.57
      ],
      "errorMs": [
        2.88,
        4.38,
        20.81,
        10.6,
        13.55,
        14.91,
        62.21,
        49.69,
        54.93
      ],
      "stdDevMs": [
        8.489,
        12.909,
        61.358,
        20.678,
        39.527,
        43.489,
        183.428,
        114.165,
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
        "OpenXML SDK",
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
        24.56,
        36.95,
        46.89,
        67.53,
        218.11,
        458.29,
        520.63,
        783.73,
        943.14,
        1892.73
      ],
      "allocMb": [
        9.38,
        19.41,
        13.27,
        81.81,
        134.19,
        181.09,
        322.83,
        246.26,
        797.63,
        1999.12
      ],
      "errorMs": [
        0.49,
        0.73,
        1.25,
        1.62,
        5.64,
        8.83,
        10.33,
        14.71,
        18.52,
        37.17
      ],
      "stdDevMs": [
        0.759,
        1.676,
        3.683,
        4.772,
        16.444,
        25.622,
        26.483,
        15.103,
        11.02,
        44.243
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
        4.89,
        6.25,
        10.1,
        18.06,
        20.44,
        35.68,
        164.66,
        387.85
      ],
      "allocMb": [
        2.92,
        2.05,
        4.92,
        13.92,
        8.27,
        16.43,
        427.54,
        237.38
      ],
      "errorMs": [
        0.18,
        0.18,
        0.21,
        0.8,
        0.46,
        0.92,
        6.55,
        36.55
      ],
      "stdDevMs": [
        0.544,
        0.531,
        0.621,
        2.333,
        1.3,
        2.678,
        18.998,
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
        8.08,
        9.08,
        29.71,
        112.48,
        428.1,
        491.76,
        1577.27,
        6064.72
      ],
      "allocMb": [
        3.63,
        2.61,
        9.8,
        142.52,
        340.69,
        413.38,
        753.86,
        16593.54
      ],
      "errorMs": [
        0.2,
        0.38,
        0.9,
        2.48,
        9.73,
        9.83,
        62.96,
        100.73
      ],
      "stdDevMs": [
        0.576,
        1.069,
        2.64,
        7.275,
        28.383,
        24.468,
        41.643,
        89.298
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
        7.51,
        9.97,
        15.97,
        32.24,
        32.79,
        37.72,
        113.28,
        177.8
      ],
      "allocMb": [
        3.48,
        2.57,
        11.45,
        14.02,
        13.05,
        30.72,
        104.88,
        272.75
      ],
      "errorMs": [
        0.14,
        0.66,
        0.31,
        1.36,
        0.34,
        0.56,
        41.97,
        3.5
      ],
      "stdDevMs": [
        0.148,
        1.943,
        0.421,
        3.963,
        0.282,
        0.471,
        27.764,
        5.939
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
        45.44,
        68.08,
        168.47,
        180.69,
        241.38
      ],
      "allocMb": [
        15.25,
        10.94,
        48.72,
        129.6,
        156.21
      ],
      "errorMs": [
        2.48,
        5.26,
        4.71,
        7.17,
        7.02
      ],
      "stdDevMs": [
        7.16,
        14.308,
        13.736,
        20.924,
        20.582
      ]
    },
    {
      "key": "FillTemplateAndSave",
      "label": "Template \u00B7 fill Excel-authored template \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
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
        15.53,
        17.84,
        23.65,
        32.03,
        32.32,
        41.24,
        470.18
      ],
      "allocMb": [
        7.63,
        6.49,
        13.48,
        21.08,
        17.61,
        34.71,
        853.44
      ],
      "errorMs": [
        0.63,
        0.35,
        0.59,
        1.26,
        2.01,
        1.76,
        9.34
      ],
      "stdDevMs": [
        1.727,
        1.03,
        1.754,
        3.697,
        5.934,
        5.11,
        26.493
      ]
    },
    {
      "key": "WriteFormulaColumnAndSave",
      "label": "Mixed \u00B7 write \u002B formula column \u002B save",
      "libraries": [
        "XLibur",
        "ClosedXML",
        "OfficeIMO"
      ],
      "snapshotOf": [
        null,
        null,
        null
      ],
      "timeMs": [
        129.25,
        650.24,
        927.85
      ],
      "allocMb": [
        52.32,
        233.98,
        287
      ],
      "errorMs": [
        4.62,
        21.83,
        18.43
      ],
      "stdDevMs": [
        13.55,
        62.973,
        44.86
      ]
    },
    {
      "key": "WriteFormulaInlineAndSave",
      "label": "Mixed \u00B7 write \u002B formula column row by row \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "ClosedXML"
      ],
      "snapshotOf": [
        null,
        null,
        null
      ],
      "timeMs": [
        42.48,
        132.4,
        671.33
      ],
      "allocMb": [
        14.24,
        52.35,
        234.02
      ],
      "errorMs": [
        1.48,
        5.2,
        16.26
      ],
      "stdDevMs": [
        4.321,
        15.249,
        47.937
      ]
    },
    {
      "key": "WriteReadBackAndSave",
      "label": "Mixed \u00B7 write \u002B read every cell back \u002B save",
      "libraries": [
        "XLibur",
        "ClosedXML",
        "OfficeIMO"
      ],
      "snapshotOf": [
        null,
        null,
        null
      ],
      "timeMs": [
        59.47,
        560.24,
        3153.46
      ],
      "allocMb": [
        23.99,
        186.81,
        4569.18
      ],
      "errorMs": [
        1.85,
        15.38,
        67.15
      ],
      "stdDevMs": [
        5.384,
        43.378,
        194.805
      ]
    },
    {
      "key": "WriteStyledAndSave",
      "label": "Mixed \u00B7 write \u002B bold and filled rows \u002B save",
      "libraries": [
        "XLibur",
        "ClosedXML",
        "OfficeIMO"
      ],
      "snapshotOf": [
        null,
        null,
        null
      ],
      "timeMs": [
        126.17,
        743.62,
        2104.74
      ],
      "allocMb": [
        40.37,
        288.19,
        6274.04
      ],
      "errorMs": [
        2.86,
        18.85,
        47.02
      ],
      "stdDevMs": [
        8.289,
        53.159,
        133.401
      ]
    },
    {
      "key": "WriteInsertRowAndSave",
      "label": "Mixed \u00B7 write \u002B insert a row \u002B save",
      "libraries": [
        "XLibur",
        "ClosedXML",
        "OfficeIMO"
      ],
      "snapshotOf": [
        null,
        null,
        null
      ],
      "timeMs": [
        74.41,
        565.71,
        920.58
      ],
      "allocMb": [
        25.16,
        200.58,
        275.56
      ],
      "errorMs": [
        2.43,
        11.27,
        18.39
      ],
      "stdDevMs": [
        7.127,
        26.559,
        49.723
      ]
    }
  ]
};
