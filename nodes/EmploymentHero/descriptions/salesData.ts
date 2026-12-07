import type { INodeProperties } from "n8n-workflow";

const resource = "salesData";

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
        name: "Create Sales Data",
        value: "createsalesdata",
        action: "Create sales data",
      },
      {
        name: "Get Sales Data",
        value: "getsalesdata",
        action: "Get sales data",
      },
    ],
    default: "createsalesdata",
  },

  {
    displayName: "Organisation ID",
    name: "createsalesdata_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsalesdata"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Sales Data",
    name: "createsalesdata_b_sales_data",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createsalesdata"],
      },
    },
    description:
      "Batch of sales data records to submit. Between 1 and 20,000 records per request.",
  },

  {
    displayName: "Organisation ID",
    name: "getsalesdata_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsalesdata"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_142",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsalesdata"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getsalesdata_q_end_date",
        type: "string",
        default: "",
        description:
          "Required. End date of the range in ISO-8601 format (inclusive). Must not be more than 3 months after start_date.",
      },
      {
        displayName: "Item Per Page",
        name: "getsalesdata_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getsalesdata_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "getsalesdata_q_start_date",
        type: "string",
        default: "",
        description:
          "Required. Start date of the range in ISO-8601 format (inclusive).",
      },
      {
        displayName: "Type",
        name: "getsalesdata_q_type",
        type: "options",
        default: "actual",
        options: [
          {
            name: "Actual",
            value: "actual",
          },
          {
            name: "Forecast",
            value: "forecast",
          },
        ],
        description:
          "Filter by record type. Returns both actual and forecast records when omitted.",
      },
      {
        displayName: "Work Site ID",
        name: "getsalesdata_q_work_site_id",
        type: "string",
        default: "",
        description: "Required. ID of the work site to list sales data for.",
      },
    ],
  },
];
