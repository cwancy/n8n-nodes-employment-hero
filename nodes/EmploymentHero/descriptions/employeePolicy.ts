import type { INodeProperties } from "n8n-workflow";

const resource = "employeePolicy";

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
        name: "Get Employee Policies",
        value: "getemployeepolicies",
        action: "Get employee policies",
      },
    ],
    default: "getemployeepolicies",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeepolicies_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeepolicies"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "getemployeepolicies_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeepolicies"],
      },
    },
    description: "The ID of the employee whose policies to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_63",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeepolicies"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemployeepolicies_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemployeepolicies_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
