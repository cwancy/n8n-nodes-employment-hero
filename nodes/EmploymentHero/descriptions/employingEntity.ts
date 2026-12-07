import type { INodeProperties } from "n8n-workflow";

const resource = "employingEntity";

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
        name: "Get Employing Entities",
        value: "getemployingentities",
        action: "Get employing entities",
      },
    ],
    default: "getemployingentities",
  },

  {
    displayName: "Organisation ID",
    name: "getemployingentities_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployingentities"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_64",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployingentities"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemployingentities_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemployingentities_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
