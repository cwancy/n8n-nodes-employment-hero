import type { INodeProperties } from "n8n-workflow";

const resource = "workSite";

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
        name: "Create Work Site",
        value: "createworksite",
        action: "Create work site",
      },
      {
        name: "Disable Work Site",
        value: "disableworksite",
        action: "Disable work site",
      },
      {
        name: "Enable Work Site",
        value: "enableworksite",
        action: "Enable work site",
      },
      {
        name: "Get Work Sites",
        value: "getworksites",
        action: "Get work sites",
      },
      {
        name: "Update Work Site",
        value: "updateworksite",
        action: "Update work site",
      },
    ],
    default: "createworksite",
  },

  {
    displayName: "Organisation ID",
    name: "createworksite_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworksite"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createworksite_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworksite"],
      },
    },
    description: "The name of the work site",
  },

  {
    displayName: "Address",
    name: "createworksite_b_address",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworksite"],
      },
    },
    description:
      "The address as a JSON object. Keys: line_1, line_2, line_3, country, postcode, city, state, suburb, geolocation.",
  },

  {
    displayName: "Organisation ID",
    name: "disableworksite_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disableworksite"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Work Site ID",
    name: "disableworksite_p_work_site_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disableworksite"],
      },
    },
    description: "The ID of the work site to disable",
  },

  {
    displayName: "Organisation ID",
    name: "enableworksite_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["enableworksite"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Work Site ID",
    name: "enableworksite_p_work_site_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["enableworksite"],
      },
    },
    description: "The ID of the work site to enable",
  },

  {
    displayName: "Organisation ID",
    name: "getworksites_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworksites"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_158",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworksites"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getworksites_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getworksites_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Show Archived",
        name: "getworksites_q_show_archived",
        type: "boolean",
        default: false,
        description:
          "Whether to show archived (disabled) work sites (Default: false)",
      },
      {
        displayName: "Work Site IDs",
        name: "getworksites_q_work_site_ids",
        type: "json",
        default: "[]",
        description: "Filter by work_site_id",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateworksite_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworksite"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Work Site ID",
    name: "updateworksite_p_work_site_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworksite"],
      },
    },
    description: "The ID of the work site",
  },

  {
    displayName: "Name",
    name: "updateworksite_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworksite"],
      },
    },
    description: "The name of the work site",
  },

  {
    displayName: "Update Fields",
    name: "fields_159",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworksite"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "updateworksite_b_address",
        type: "json",
        default: "{}",
        description:
          "The address as a JSON object. Keys: line_1, line_2, line_3, country, postcode, city, state, suburb, geolocation.",
      },
    ],
  },
];
