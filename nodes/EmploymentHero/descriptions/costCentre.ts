import type { INodeProperties } from "n8n-workflow";

const resource = "costCentre";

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
        name: "Bulk Create Cost Centres",
        value: "bulkcreatecostcentres",
        action: "Bulk create cost centres",
      },
      {
        name: "Delete Cost Centre",
        value: "deletecostcentre",
        action: "Delete cost centre",
      },
      {
        name: "Get Cost Centres",
        value: "getcostcentres",
        action: "Get cost centres",
      },
      {
        name: "Update Cost Centre",
        value: "updatecostcentre",
        action: "Update cost centre",
      },
      {
        name: "Update Cost Centre Active Status",
        value: "updatecostcentreactivestatus",
        action: "Update cost centre active status",
      },
    ],
    default: "bulkcreatecostcentres",
  },

  {
    displayName: "Organisation ID",
    name: "bulkcreatecostcentres_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreatecostcentres"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Cost Centres",
    name: "bulkcreatecostcentres_b_cost_centres",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreatecostcentres"],
      },
    },
    description:
      "List of cost centres to create. Maximum 30 items per request. Names must be unique among enabled cost centres in the organisation, including within the request.",
  },

  {
    displayName: "Organisation ID",
    name: "deletecostcentre_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecostcentre"],
      },
    },
    description: "The ID of the organisation the cost centre belongs to",
  },

  {
    displayName: "Cost Centre ID",
    name: "deletecostcentre_p_cost_centre_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecostcentre"],
      },
    },
    description:
      "The ID of the cost centre to delete. Its descendant cost centres are deleted with it.",
  },

  {
    displayName: "Organisation ID",
    name: "getcostcentres_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcostcentres"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_30",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcostcentres"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getcostcentres_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getcostcentres_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatecostcentre_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecostcentre"],
      },
    },
    description: "The ID of the organisation the cost centre belongs to",
  },

  {
    displayName: "Cost Centre ID",
    name: "updatecostcentre_p_cost_centre_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecostcentre"],
      },
    },
    description: "The ID of the cost centre to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_31",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecostcentre"],
      },
    },
    options: [
      {
        displayName: "Name",
        name: "updatecostcentre_b_name",
        type: "string",
        default: "",
        description:
          "The new name for the cost centre. Cannot be blank. If the cost centre is enabled, the name must not match another enabled cost centre in the organisation.",
      },
      {
        displayName: "Parent ID",
        name: "updatecostcentre_b_parent_id",
        type: "string",
        default: "",
        description:
          "The ID of the new parent cost centre. Set to null to move the cost centre to the root level. The parent must be an enabled cost centre in the same organisation and cannot be the cost centre itself or one of its descendants. Empty strings are rejected.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatecostcentreactivestatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecostcentreactivestatus"],
      },
    },
    description: "The ID of the organisation the cost centre belongs to",
  },

  {
    displayName: "Cost Centre ID",
    name: "updatecostcentreactivestatus_p_cost_centre_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecostcentreactivestatus"],
      },
    },
    description: "The ID of the cost centre to enable or disable",
  },

  {
    displayName: "Active",
    name: "updatecostcentreactivestatus_b_active",
    type: "boolean",
    required: true,
    default: false,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecostcentreactivestatus"],
      },
    },
    description:
      "Whether the cost centre is enabled. The change also applies to all descendant cost centres.",
  },
];
