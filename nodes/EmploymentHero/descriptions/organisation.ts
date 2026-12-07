import type { INodeProperties } from "n8n-workflow";

const resource = "organisation";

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
        name: "Get Organisation",
        value: "getorganisation",
        action: "Get organisation",
      },
      {
        name: "Get Organisations",
        value: "getorganisations",
        action: "Get organisations",
      },
    ],
    default: "getorganisation",
  },

  {
    displayName: "ID",
    name: "getorganisation_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorganisation"],
      },
    },
    description: "The ID of the organisations to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_112",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorganisations"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getorganisations_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getorganisations_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
