import type { INodeProperties } from "n8n-workflow";

const resource = "awardClassification";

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
        name: "Get Awards and Classifications",
        value: "getawardsandclassifications",
        action: "Get awards and classifications",
      },
    ],
    default: "getawardsandclassifications",
  },

  {
    displayName: "Organisation ID",
    name: "getawardsandclassifications_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardsandclassifications"],
      },
    },
    description: "The ID of the organisation to retrieve awards for",
  },

  {
    displayName: "Filters",
    name: "filters_11",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getawardsandclassifications"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getawardsandclassifications_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getawardsandclassifications_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
