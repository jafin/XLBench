window.XLBENCH_DATA = {
  "updated": "2026-12-11 18:50:37Z",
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
        0.37,
        0.38,
        0.43,
        9.85,
        25.61,
        43.01,
        89.61,
        208.75
      ],
      "allocMb": [
        0.34,
        0.62,
        0.47,
        1.89,
        13.81,
        13.18,
        182.19,
        152.81
      ],
      "errorMs": [
        0.01,
        0.01,
        0.01,
        0.2,
        0.51,
        0.85,
        1.87,
        155.76
      ],
      "stdDevMs": [
        0.023,
        0.043,
        0.02,
        0.425,
        1.256,
        1.871,
        5.487,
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
        183.11,
        264.35,
        568.58,
        746.85,
        1129.39,
        1373.99,
        2409.86,
        2767.54,
        5703.67,
        9318.11
      ],
      "allocMb": [
        50.58,
        27.3,
        93.93,
        226.37,
        633.2,
        931.35,
        840.77,
        1086.26,
        3933.35,
        6333.04
      ],
      "errorMs": [
        3.78,
        1.81,
        13.15,
        14.7,
        13.91,
        27.37,
        48,
        49.27,
        110.16,
        477.33
      ],
      "stdDevMs": [
        11.039,
        1.601,
        38.575,
        32.272,
        19.95,
        32.588,
        71.848,
        112.215,
        131.137,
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
        "ClosedXML",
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
        1076.63,
        1164.69,
        3075.26,
        4251.8,
        4419.71,
        10245.18,
        10290.68
      ],
      "allocMb": [
        386.08,
        343.33,
        1363.02,
        1613.88,
        906.26,
        1862.72,
        5561.33
      ],
      "errorMs": [
        20.99,
        23.28,
        59.65,
        45.35,
        84.55,
        109.53,
        166.47
      ],
      "stdDevMs": [
        37.309,
        51.092,
        77.557,
        40.2,
        109.938,
        102.453,
        155.721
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
        59.81,
        101.11,
        457.44,
        472.86,
        527.83,
        528.86,
        1528.6,
        2274.15,
        2780.88
      ],
      "allocMb": [
        12.03,
        21.6,
        211.8,
        178.03,
        360.63,
        162.81,
        499.72,
        2367.12,
        1023.58
      ],
      "errorMs": [
        2.2,
        3.93,
        10.72,
        9.4,
        10.46,
        10.69,
        30.38,
        43.99,
        54.99
      ],
      "stdDevMs": [
        6.359,
        11.539,
        31.445,
        27.125,
        30,
        31.515,
        42.583,
        41.149,
        75.269
      ]
    },
    {
      "key": "CreateAndSave",
      "label": "Write \u00B7 create \u002B save",
      "libraries": [
        "OfficeIMO",
        "Sylvan",
        "XLibur",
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
        23.77,
        43.29,
        46.34,
        56.03,
        185.97,
        446.55,
        503.53,
        751.61,
        943.14,
        1890.89
      ],
      "allocMb": [
        9.38,
        13.27,
        19.41,
        81.81,
        134.19,
        181.09,
        322.82,
        246.15,
        797.63,
        1999.15
      ],
      "errorMs": [
        0.47,
        0.89,
        1.25,
        0.94,
        3.73,
        10.03,
        10.04,
        14.96,
        18.52,
        37.74
      ],
      "stdDevMs": [
        0.61,
        2.623,
        3.669,
        1.912,
        10.986,
        29.093,
        22.673,
        39.154,
        11.02,
        64.08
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
        4.42,
        5.47,
        9.42,
        16.7,
        20.11,
        34.55,
        156.24,
        387.85
      ],
      "allocMb": [
        2.92,
        2.05,
        4.92,
        13.92,
        8.27,
        16.43,
        426.4,
        237.38
      ],
      "errorMs": [
        0.17,
        0.15,
        0.19,
        0.59,
        0.53,
        0.69,
        5.98,
        36.55
      ],
      "stdDevMs": [
        0.481,
        0.436,
        0.488,
        1.732,
        1.554,
        1.922,
        16.957,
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
        7.64,
        8.85,
        30.95,
        107.04,
        408.52,
        481.61,
        1577.27,
        5828.08
      ],
      "allocMb": [
        3.63,
        2.61,
        9.8,
        142.52,
        340.69,
        413.38,
        753.86,
        16589.49
      ],
      "errorMs": [
        0.16,
        0.23,
        0.91,
        3.04,
        11.76,
        10.64,
        62.96,
        105.52
      ],
      "stdDevMs": [
        0.467,
        0.672,
        2.685,
        8.908,
        34.689,
        30.869,
        41.643,
        108.365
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
        8.96,
        9.51,
        20.06,
        33.66,
        39.62,
        44.65,
        113.28,
        204.8
      ],
      "allocMb": [
        3.48,
        2.57,
        11.45,
        14.01,
        13.05,
        30.72,
        104.88,
        272.82
      ],
      "errorMs": [
        0.21,
        0.19,
        0.83,
        1.85,
        1.47,
        1.94,
        41.97,
        6.91
      ],
      "stdDevMs": [
        0.626,
        0.546,
        2.436,
        5.324,
        4.321,
        5.624,
        27.764,
        20.053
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
        41.85,
        62.79,
        131.36,
        133.22,
        239.79
      ],
      "allocMb": [
        15.25,
        10.94,
        48.66,
        129.6,
        156.51
      ],
      "errorMs": [
        2.34,
        4.98,
        2.35,
        2.46,
        9.49
      ],
      "stdDevMs": [
        6.887,
        14.044,
        3.06,
        4.792,
        27.994
      ]
    },
    {
      "key": "FillTemplateAndSave",
      "label": "Template \u00B7 fill Excel-authored template \u002B save",
      "libraries": [
        "XLibur",
        "OfficeIMO",
        "OpenXML SDK",
        "ClosedXML",
        "NPOI",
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
        13.73,
        16.62,
        22.13,
        30.11,
        30.35,
        39.89,
        457.84
      ],
      "allocMb": [
        7.63,
        6.49,
        13.48,
        17.61,
        21.08,
        34.71,
        854.03
      ],
      "errorMs": [
        0.74,
        0.72,
        0.88,
        1.53,
        0.91,
        1.57,
        10.23
      ],
      "stdDevMs": [
        2.129,
        2.114,
        2.58,
        4.362,
        2.643,
        4.566,
        29.856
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
        124.27,
        596.36,
        855.27
      ],
      "allocMb": [
        52.32,
        233.98,
        287
      ],
      "errorMs": [
        4.24,
        11.87,
        15.62
      ],
      "stdDevMs": [
        12.425,
        32.889,
        42.484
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
        45.69,
        150.17,
        635.19
      ],
      "allocMb": [
        14.24,
        52.36,
        234.02
      ],
      "errorMs": [
        1.13,
        3,
        13.86
      ],
      "stdDevMs": [
        3.341,
        7.292,
        40.218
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
        60.81,
        459.48,
        3498.26
      ],
      "allocMb": [
        23.99,
        186.81,
        4569.18
      ],
      "errorMs": [
        1.54,
        10.3,
        93.27
      ],
      "stdDevMs": [
        4.504,
        30.219,
        274.995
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
        137.51,
        676.46,
        2560.5
      ],
      "allocMb": [
        40.37,
        288.18,
        6273.96
      ],
      "errorMs": [
        3.9,
        16.7,
        50.84
      ],
      "stdDevMs": [
        11.512,
        48.966,
        129.393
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
        75.16,
        508.75,
        1020.6
      ],
      "allocMb": [
        25.16,
        200.6,
        275.57
      ],
      "errorMs": [
        2.26,
        10.26,
        20.24
      ],
      "stdDevMs": [
        6.62,
        30.26,
        55.74
      ]
    }
  ]
};
