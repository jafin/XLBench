window.XLBENCH_DATA = {
  "updated": "2026-12-19 14:00:53Z",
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
    "ClosedXML": "0.105.1, DefaultJob, captured 2026-12-19",
    "IronXL": "2026.8.1, Job-HTCPYF, captured 2026-08-03",
    "MiniExcel": "2.0.1, DefaultJob, captured 2026-12-19",
    "OfficeIMO": "3.6.2, DefaultJob, captured 2026-12-19",
    "Sylvan": "0.5.8, DefaultJob, captured 2026-12-19",
    "Telerik": "2026.4.1207.100, DefaultJob, captured 2026-12-19",
    "XLibur": "0.910.0, DefaultJob, captured 2026-12-19"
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
        "0.910.0, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        "2026.4.1207.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        0.4,
        0.42,
        0.47,
        10.32,
        27.32,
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
        0.2,
        0.65,
        0.93,
        2.37,
        155.76
      ],
      "stdDevMs": [
        0.029,
        0.03,
        0.038,
        0.546,
        1.923,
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
        "EPPlus",
        "OpenXML SDK",
        "ClosedXML",
        "NPOI",
        "Telerik",
        "IronXL"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2026.4.1207.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        185.92,
        338.48,
        629.1,
        642.82,
        1489.51,
        1497.02,
        2899.87,
        3136.87,
        6204.45,
        9318.11
      ],
      "allocMb": [
        50.58,
        27.3,
        93.93,
        226.37,
        931.33,
        633.2,
        840.77,
        1086.26,
        3934.68,
        6333.04
      ],
      "errorMs": [
        4.92,
        9.48,
        16.73,
        30.69,
        33.62,
        29.76,
        57.65,
        62.66,
        123.94,
        477.33
      ],
      "stdDevMs": [
        14.432,
        27.805,
        49.338,
        84.528,
        98.612,
        55.164,
        155.849,
        173.64,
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
        "OpenXML SDK",
        "NPOI",
        "Telerik",
        "ClosedXML"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        null,
        "2026.4.1207.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        1138.91,
        1229.67,
        3402.05,
        4555.2,
        4796.15,
        10616.72,
        11703.7
      ],
      "allocMb": [
        386.08,
        343.33,
        1363.01,
        906.26,
        1613.88,
        5591.37,
        1864.02
      ],
      "errorMs": [
        22.66,
        24.74,
        66.5,
        88.02,
        82.76,
        206.41,
        529.36
      ],
      "stdDevMs": [
        63.552,
        72.546,
        137.333,
        114.45,
        77.412,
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
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        "2.0.1, DefaultJob, captured 2026-12-19",
        "2026.4.1207.100, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        68.94,
        123.01,
        454.69,
        533.18,
        549.43,
        609.74,
        1405.87,
        2635.81,
        2763.28
      ],
      "allocMb": [
        12.03,
        21.6,
        211.8,
        178.03,
        162.81,
        360.63,
        499.72,
        2377.77,
        1023.57
      ],
      "errorMs": [
        2.88,
        4.38,
        11.33,
        10.6,
        11.53,
        21.01,
        62.21,
        49.69,
        54.93
      ],
      "stdDevMs": [
        8.489,
        12.909,
        33.237,
        20.678,
        34.005,
        61.947,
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
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        "0.5.8, DefaultJob, captured 2026-12-19",
        "2.0.1, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1207.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        24.56,
        36.95,
        46.89,
        67.53,
        190.91,
        458.29,
        501.82,
        790.05,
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
        246.15,
        797.63,
        1999.12
      ],
      "errorMs": [
        0.49,
        0.73,
        1.25,
        1.62,
        3.79,
        8.83,
        10.79,
        19.02,
        18.52,
        37.17
      ],
      "stdDevMs": [
        0.759,
        1.676,
        3.683,
        4.772,
        9.925,
        25.622,
        31.652,
        56.085,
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
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2026.4.1207.100, DefaultJob, captured 2026-12-19",
        "2026.8.1, Job-HTCPYF, captured 2026-08-03"
      ],
      "timeMs": [
        4.89,
        6.25,
        10.71,
        18.95,
        20.44,
        45.22,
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
        0.24,
        0.62,
        0.46,
        1.2,
        6.55,
        36.55
      ],
      "stdDevMs": [
        0.544,
        0.531,
        0.697,
        1.834,
        1.3,
        3.532,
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
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1207.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        8.08,
        9.08,
        30.27,
        108.71,
        428.1,
        477.12,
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
        0.71,
        3.37,
        9.73,
        13.09,
        62.96,
        100.73
      ],
      "stdDevMs": [
        0.576,
        1.069,
        2.002,
        9.951,
        28.383,
        38.183,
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
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "2026.8.1, Job-HTCPYF, captured 2026-08-03",
        "2026.4.1207.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        7.51,
        9.97,
        18.51,
        32.24,
        39,
        43.69,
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
        0.61,
        1.36,
        1.08,
        1.29,
        41.97,
        3.5
      ],
      "stdDevMs": [
        0.148,
        1.943,
        1.779,
        3.963,
        3.162,
        3.774,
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
        "EPPlus",
        "ClosedXML",
        "NPOI"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null
      ],
      "timeMs": [
        45.44,
        68.08,
        133.61,
        168.47,
        187.02
      ],
      "allocMb": [
        15.25,
        10.94,
        129.6,
        48.72,
        156.51
      ],
      "errorMs": [
        2.48,
        5.26,
        2.41,
        4.71,
        3.7
      ],
      "stdDevMs": [
        7.16,
        14.308,
        4.474,
        13.736,
        6.477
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
        "0.910.0, DefaultJob, captured 2026-12-19",
        "3.6.2, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "2026.4.1207.100, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        15.53,
        17.84,
        23.29,
        32.32,
        32.65,
        43.06,
        470.18
      ],
      "allocMb": [
        7.63,
        6.49,
        13.48,
        17.61,
        21.08,
        34.71,
        853.44
      ],
      "errorMs": [
        0.63,
        0.35,
        0.84,
        2.01,
        1.34,
        1.66,
        9.34
      ],
      "stdDevMs": [
        1.727,
        1.03,
        2.467,
        5.934,
        3.917,
        4.857,
        26.493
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
        "0.910.0, DefaultJob, captured 2026-12-19",
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "3.6.2, DefaultJob, captured 2026-12-19",
        null
      ],
      "timeMs": [
        129.25,
        650.24,
        750.81,
        927.85,
        1123.06
      ],
      "allocMb": [
        52.32,
        233.98,
        415.54,
        287,
        406.23
      ],
      "errorMs": [
        4.62,
        21.83,
        15.01,
        18.43,
        28.58
      ],
      "stdDevMs": [
        13.55,
        62.973,
        36.81,
        44.86,
        84.271
      ]
    },
    {
      "key": "WriteFormulaInlineAndSave",
      "label": "Mixed \u00B7 write \u002B formula column row by row \u002B save",
      "libraries": [
        "OfficeIMO",
        "XLibur",
        "OpenXML SDK",
        "ClosedXML",
        "EPPlus",
        "NPOI"
      ],
      "snapshotOf": [
        "3.6.2, DefaultJob, captured 2026-12-19",
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        null
      ],
      "timeMs": [
        42.48,
        132.4,
        245.39,
        671.33,
        738.81,
        1072.51
      ],
      "allocMb": [
        14.24,
        52.35,
        158.56,
        234.02,
        415.54,
        404.32
      ],
      "errorMs": [
        1.48,
        5.2,
        4.81,
        16.26,
        14.71,
        30.5
      ],
      "stdDevMs": [
        4.321,
        15.249,
        10.153,
        47.937,
        34.966,
        89.925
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
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        59.47,
        531.07,
        560.24,
        880.89,
        3153.46
      ],
      "allocMb": [
        23.99,
        395.81,
        186.81,
        253.78,
        4569.18
      ],
      "errorMs": [
        1.85,
        16.99,
        15.38,
        18.06,
        67.15
      ],
      "stdDevMs": [
        5.384,
        49.843,
        43.378,
        53.241,
        194.805
      ]
    },
    {
      "key": "WriteStyledAndSave",
      "label": "Mixed \u00B7 write \u002B bold and filled rows \u002B save",
      "libraries": [
        "XLibur",
        "OpenXML SDK",
        "ClosedXML",
        "EPPlus",
        "NPOI",
        "OfficeIMO"
      ],
      "snapshotOf": [
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        null,
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        126.17,
        229.28,
        743.62,
        752.68,
        781.38,
        2104.74
      ],
      "allocMb": [
        40.37,
        136.05,
        288.19,
        675.93,
        248.58,
        6274.04
      ],
      "errorMs": [
        2.86,
        4.4,
        18.85,
        15.17,
        15.57,
        47.02
      ],
      "stdDevMs": [
        8.289,
        9.384,
        53.159,
        44.728,
        39.066,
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
        "0.910.0, DefaultJob, captured 2026-12-19",
        null,
        "0.105.1, DefaultJob, captured 2026-12-19",
        null,
        "3.6.2, DefaultJob, captured 2026-12-19"
      ],
      "timeMs": [
        74.41,
        514.09,
        565.71,
        909.85,
        920.58
      ],
      "allocMb": [
        25.16,
        322.85,
        200.58,
        314.65,
        275.56
      ],
      "errorMs": [
        2.43,
        9.98,
        11.27,
        18.19,
        18.39
      ],
      "stdDevMs": [
        7.127,
        25.94,
        26.559,
        48.229,
        49.723
      ]
    }
  ]
};
