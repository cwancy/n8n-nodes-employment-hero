import type { INodeProperties } from "n8n-workflow";

const resource = "labourRule";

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
        name: "Create Labour Rule",
        value: "createlabourrule",
        action: "Create labour rule",
      },
      {
        name: "Delete Labour Rule",
        value: "deletelabourrule",
        action: "Delete labour rule",
      },
      {
        name: "Get Labour Rule",
        value: "getlabourrule",
        action: "Get labour rule",
      },
      {
        name: "Get Labour Rule Metrics",
        value: "getlabourrulemetrics",
        action: "Get labour rule metrics",
      },
      {
        name: "List Labour Rules",
        value: "listlabourrules",
        action: "List labour rules",
      },
      {
        name: "Update Labour Rule",
        value: "updatelabourrule",
        action: "Update labour rule",
      },
    ],
    default: "createlabourrule",
  },

  {
    displayName: "Organisation ID",
    name: "createlabourrule_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Work Site ID",
    name: "createlabourrule_b_work_site_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    description: "ID of the work site this labour rule belongs to",
  },

  {
    displayName: "Name",
    name: "createlabourrule_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    description:
      "Name of the labour rule. Must be unique within the organisation.",
  },

  {
    displayName: "Coverage Type",
    name: "createlabourrule_b_coverage_type",
    type: "options",
    required: true,
    default: "linear",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    options: [
      {
        name: "Linear",
        value: "linear",
      },
      {
        name: "Range",
        value: "range",
      },
    ],
    description:
      'How headcount coverage is determined. "linear" adds headcount in steps as the metric value grows; "range" picks headcount from a step table.',
  },

  {
    displayName: "Metric Type",
    name: "createlabourrule_b_metric_type",
    type: "options",
    required: true,
    default: "gross_sales",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    options: [
      {
        name: "Category",
        value: "category",
      },
      {
        name: "Gross Sales",
        value: "gross_sales",
      },
      {
        name: "Net Sales",
        value: "net_sales",
      },
      {
        name: "Order Type",
        value: "order_type",
      },
      {
        name: "Transaction Count",
        value: "transaction_count",
      },
    ],
    description: "The sales metric used to calculate required headcount",
  },

  {
    displayName: "Metric Forecasted",
    name: "createlabourrule_b_metric_forecasted",
    type: "boolean",
    required: true,
    default: false,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    description:
      "Whether to use forecasted metric data rather than actual data",
  },

  {
    displayName: "Coverage Definition",
    name: "createlabourrule_b_coverage_definition",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    description:
      "Coverage requirements definition. Shape depends on coverage_type:.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_101",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createlabourrule"],
      },
    },
    options: [
      {
        displayName: "End Buffer Amount",
        name: "createlabourrule_b_end_buffer_amount",
        type: "number",
        default: 0,
        description:
          'Buffer duration in hours (0.5-hour increments) before or after operating hours end. Only valid when run_time_type is "within_operating_hours".',
      },
      {
        displayName: "End Buffer Direction",
        name: "createlabourrule_b_end_buffer_direction",
        type: "options",
        default: "before",
        options: [
          {
            name: "After",
            value: "after",
          },
          {
            name: "Before",
            value: "before",
          },
        ],
        description:
          'Direction of the end buffer relative to operating hours end. Only valid when run_time_type is "within_operating_hours".',
      },
      {
        displayName: "HR Position IDs",
        name: "createlabourrule_b_hr_position_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of positions to assign to the new rule. Defaults to none when omitted.",
      },
      {
        displayName: "Metric Reporting Type ID",
        name: "createlabourrule_b_metric_reporting_type_id",
        type: "string",
        default: "",
        description:
          'ID of the reporting type. Required when metric_type is "category" or "order_type".',
      },
      {
        displayName: "Run Time Type",
        name: "createlabourrule_b_run_time_type",
        type: "options",
        default: "any_time",
        options: [
          {
            name: "Any Time",
            value: "any_time",
          },
          {
            name: "Within Operating Hours",
            value: "within_operating_hours",
          },
        ],
        description:
          'When the labour rule is active. "any_time" applies at any time; "within_operating_hours" applies only within the work site\'s configured operating hours.',
      },
      {
        displayName: "Start Buffer Amount",
        name: "createlabourrule_b_start_buffer_amount",
        type: "number",
        default: 0,
        description:
          'Buffer duration in hours (0.5-hour increments) before or after operating hours start. Only valid when run_time_type is "within_operating_hours".',
      },
      {
        displayName: "Start Buffer Direction",
        name: "createlabourrule_b_start_buffer_direction",
        type: "options",
        default: "before",
        options: [
          {
            name: "After",
            value: "after",
          },
          {
            name: "Before",
            value: "before",
          },
        ],
        description:
          'Direction of the start buffer relative to operating hours start. Only valid when run_time_type is "within_operating_hours".',
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletelabourrule_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletelabourrule"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "deletelabourrule_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletelabourrule"],
      },
    },
    description: "The ID of the labour rule to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getlabourrule_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getlabourrule"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "getlabourrule_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getlabourrule"],
      },
    },
    description: "The ID of the labour rule",
  },

  {
    displayName: "Organisation ID",
    name: "getlabourrulemetrics_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getlabourrulemetrics"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_102",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getlabourrulemetrics"],
      },
    },
    options: [
      {
        displayName: "Work Site ID",
        name: "getlabourrulemetrics_q_work_site_id",
        type: "string",
        default: "",
        description:
          "Required. The ID of the work site to retrieve available metrics for. Required.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "listlabourrules_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listlabourrules"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_103",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listlabourrules"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "listlabourrules_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of results per page. Defaults to 20. Maximum 100.",
      },
      {
        displayName: "Page Index",
        name: "listlabourrules_q_page_index",
        type: "number",
        default: 0,
        description: "Page number (1-based). Defaults to 1.",
      },
      {
        displayName: "Work Site ID",
        name: "listlabourrules_q_work_site_id",
        type: "string",
        default: "",
        description:
          "Filter labour rules to a specific work site. When omitted, returns rules for all work sites the caller can see.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatelabourrule_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatelabourrule"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "updatelabourrule_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatelabourrule"],
      },
    },
    description: "The ID of the labour rule to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_104",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatelabourrule"],
      },
    },
    options: [
      {
        displayName: "Coverage Definition",
        name: "updatelabourrule_b_coverage_definition",
        type: "json",
        default: "{}",
        description:
          "Full replacement of the coverage definition. Shape depends on coverage_type, see create docs for details.",
      },
      {
        displayName: "Coverage Type",
        name: "updatelabourrule_b_coverage_type",
        type: "options",
        default: "linear",
        options: [
          {
            name: "Linear",
            value: "linear",
          },
          {
            name: "Range",
            value: "range",
          },
        ],
        description: "How headcount coverage is determined",
      },
      {
        displayName: "End Buffer Amount",
        name: "updatelabourrule_b_end_buffer_amount",
        type: "number",
        default: 0,
        description:
          "Buffer duration in hours (0.5-hour increments) at the end of operating hours",
      },
      {
        displayName: "End Buffer Direction",
        name: "updatelabourrule_b_end_buffer_direction",
        type: "options",
        default: "before",
        options: [
          {
            name: "After",
            value: "after",
          },
          {
            name: "Before",
            value: "before",
          },
        ],
        description: "Direction of the end buffer",
      },
      {
        displayName: "HR Position IDs",
        name: "updatelabourrule_b_hr_position_ids",
        type: "json",
        default: "[]",
        description:
          "Omit to leave current assignments untouched; pass [] to clear them; pass a list of IDs to replace the assignments with exactly that list",
      },
      {
        displayName: "Metric Forecasted",
        name: "updatelabourrule_b_metric_forecasted",
        type: "boolean",
        default: false,
        description: "Whether to use forecasted metric data",
      },
      {
        displayName: "Metric Reporting Type ID",
        name: "updatelabourrule_b_metric_reporting_type_id",
        type: "string",
        default: "",
        description:
          'ID of the reporting type. Required when metric_type is "category" or "order_type".',
      },
      {
        displayName: "Metric Type",
        name: "updatelabourrule_b_metric_type",
        type: "options",
        default: "gross_sales",
        options: [
          {
            name: "Category",
            value: "category",
          },
          {
            name: "Gross Sales",
            value: "gross_sales",
          },
          {
            name: "Net Sales",
            value: "net_sales",
          },
          {
            name: "Order Type",
            value: "order_type",
          },
          {
            name: "Transaction Count",
            value: "transaction_count",
          },
        ],
        description: "The sales metric used to calculate required headcount",
      },
      {
        displayName: "Name",
        name: "updatelabourrule_b_name",
        type: "string",
        default: "",
        description: "Updated name. Must be unique within the organisation.",
      },
      {
        displayName: "Run Time Type",
        name: "updatelabourrule_b_run_time_type",
        type: "options",
        default: "any_time",
        options: [
          {
            name: "Any Time",
            value: "any_time",
          },
          {
            name: "Within Operating Hours",
            value: "within_operating_hours",
          },
        ],
        description: "When the labour rule is active",
      },
      {
        displayName: "Start Buffer Amount",
        name: "updatelabourrule_b_start_buffer_amount",
        type: "number",
        default: 0,
        description:
          'Buffer duration in hours (0.5-hour increments) at the start of operating hours. Only valid when run_time_type is "within_operating_hours".',
      },
      {
        displayName: "Start Buffer Direction",
        name: "updatelabourrule_b_start_buffer_direction",
        type: "options",
        default: "before",
        options: [
          {
            name: "After",
            value: "after",
          },
          {
            name: "Before",
            value: "before",
          },
        ],
        description: "Direction of the start buffer",
      },
      {
        displayName: "Work Site ID",
        name: "updatelabourrule_b_work_site_id",
        type: "string",
        default: "",
        description:
          "ID of the work site to move the rule to. Omit to keep the current work site.",
      },
    ],
  },
];
