import type { INodeProperties } from "n8n-workflow";

const resource = "customField";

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
        name: "Get Custom Fields",
        value: "getcustomfields",
        action: "Get custom fields",
      },
    ],
    default: "getcustomfields",
  },

  {
    displayName: "Organisation ID",
    name: "getcustomfields_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomfields"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_32",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcustomfields"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getcustomfields_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getcustomfields_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
