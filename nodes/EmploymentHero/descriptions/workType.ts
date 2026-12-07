import type { INodeProperties } from "n8n-workflow";

const resource = "workType";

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
        name: "Get Work Types",
        value: "getworktypes",
        action: "Get work types",
      },
    ],
    default: "getworktypes",
  },

  {
    displayName: "Organisation ID",
    name: "getworktypes_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworktypes"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_160",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworktypes"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getworktypes_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getworktypes_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Payroll Info ID",
        name: "getworktypes_q_payroll_info_id",
        type: "string",
        default: "",
        description:
          "Optional payroll info ID for filtering work types. If provided, returns work types associated with the specified payroll connection.",
      },
    ],
  },
];
