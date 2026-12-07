import type { INodeProperties } from "n8n-workflow";

const resource = "payDetail";

export const description: INodeProperties[] = [
  {
    displayName: "Operation",
    name: "operation",
    type: "options",
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: [resource],
      },
    },
    options: [
      {
        name: "Create Salary Version",
        value: "createsalaryversion",
        action: "Create salary version",
      },
      {
        name: "Get Pay Details",
        value: "getpaydetails",
        action: "Get pay details",
      },
      {
        name: "Update Work Hours",
        value: "updateworkhours",
        action: "Update work hours",
      },
    ],
    default: "createsalaryversion",
  },

  {
    displayName: "Organisation ID",
    name: "createsalaryversion_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsalaryversion"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "createsalaryversion_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsalaryversion"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Effective Date",
    name: "createsalaryversion_b_effective_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsalaryversion"],
      },
    },
    description:
      "Effective date in YYYY-MM-DD format. Must be unique for this employee, the request will return an error if a salary version with the same effective date already exists.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_114",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsalaryversion"],
      },
    },
    options: [
      {
        displayName: "Anniversary Date",
        name: "createsalaryversion_b_anniversary_date",
        type: "string",
        default: "",
        description:
          "Anniversary date in YYYY-MM-DD format. Required for anniversary-based classifications.",
      },
      {
        displayName: "Award ID",
        name: "createsalaryversion_b_award_id",
        type: "string",
        default: "",
        description:
          "UUID of the award to assign. Must be provided together with classification_id. Use [Get Awards and Classifications](/award-classification/get-awards-and-classifications) to retrieve valid values.",
      },
      {
        displayName: "Change Reason",
        name: "createsalaryversion_b_change_reason",
        type: "string",
        default: "",
        description: "Reason for the salary change",
      },
      {
        displayName: "Classification ID",
        name: "createsalaryversion_b_classification_id",
        type: "string",
        default: "",
        description:
          "UUID of the classification to assign. Must be provided together with award_id. The classification must belong to the specified award.",
      },
      {
        displayName: "Override Template Rate",
        name: "createsalaryversion_b_override_template_rate",
        type: "boolean",
        default: false,
        description:
          "Whether the provided salary overrides the rate defined in the award template. Only applies when award_id and classification_id are set.",
      },
      {
        displayName: "Pay Category ID",
        name: "createsalaryversion_b_pay_category_id",
        type: "string",
        default: "",
        description:
          "UUID of the pay category to assign. Required for organisations using Employment Hero payroll when no classification_id is provided. Ignored when award_id and classification_id are provided, as the pay category is resolved automatically from the classification.",
      },
      {
        displayName: "Salary",
        name: "createsalaryversion_b_salary",
        type: "number",
        default: 0,
        description: "Salary amount",
      },
      {
        displayName: "Salary Type",
        name: "createsalaryversion_b_salary_type",
        type: "options",
        default: "Annum",
        options: [
          {
            name: "Annum",
            value: "Annum",
          },
          {
            name: "Day",
            value: "Day",
          },
          {
            name: "Fortnight",
            value: "Fortnight",
          },
          {
            name: "Hour",
            value: "Hour",
          },
          {
            name: "Month",
            value: "Month",
          },
          {
            name: "Week",
            value: "Week",
          },
        ],
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getpaydetails_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpaydetails"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getpaydetails_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpaydetails"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_115",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpaydetails"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getpaydetails_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getpaydetails_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateworkhours_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkhours"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateworkhours_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkhours"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Update Fields",
    name: "fields_116",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkhours"],
      },
    },
    options: [
      {
        displayName: "Days Per Week",
        name: "updateworkhours_b_days_per_week",
        type: "number",
        default: 0,
        description:
          'Days worked per week. Optional, only accepted when salary_type is "Day". When salary_type is not "Day", this value is ignored and derived automatically as hours_per_week / typical_work_day. Must be between 0 and 7 (inclusive).',
      },
      {
        displayName: "Full Time Equivalent Units",
        name: "updateworkhours_b_full_time_equivalent_units",
        type: "number",
        default: 0,
        description:
          'The "full time" hours denominator for FTE calculation. Defaults to the organisation\'s employment settings value if omitted. When salary_type is "Day", must be greater than 0 and at most 7 (0 < full_time_equivalent_units ≤ 7).',
      },
      {
        displayName: "Hours Per Week",
        name: "updateworkhours_b_hours_per_week",
        type: "number",
        default: 0,
        description:
          "Employee's actual weekly hours. Required in standard mode (when work_hour_schedules is absent). Must be ≥ 0.",
      },
      {
        displayName: "Typical Work Day",
        name: "updateworkhours_b_typical_work_day",
        type: "number",
        default: 0,
        description:
          "Average hours per working day. Required in standard mode. Used to derive days_per_week = hours_per_week / typical_work_day. Must be between 0 and 24 (inclusive).",
      },
      {
        displayName: "Work Hour Schedules",
        name: "updateworkhours_b_work_hour_schedules",
        type: "json",
        default: "{}",
        description:
          "Per-day work hour entries. When present, activates per-day schedule mode, hours_per_week and typical_work_day are ignored. At least one entry is required.",
      },
    ],
  },
];
