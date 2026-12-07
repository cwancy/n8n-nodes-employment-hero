import type { INodeProperties } from "n8n-workflow";

const resource = "assetCustomField";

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
        name: "Create Asset Custom Field",
        value: "createassetcustomfield",
        action: "Create asset custom field",
      },
      {
        name: "Delete Asset Custom Field",
        value: "deleteassetcustomfield",
        action: "Delete asset custom field",
      },
      {
        name: "Get Asset Custom Fields",
        value: "getassetcustomfields",
        action: "Get asset custom fields",
      },
      {
        name: "Update Asset Custom Field",
        value: "updateassetcustomfield",
        action: "Update asset custom field",
      },
    ],
    default: "createassetcustomfield",
  },

  {
    displayName: "Organisation ID",
    name: "createassetcustomfield_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createassetcustomfield"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createassetcustomfield_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createassetcustomfield"],
      },
    },
    description:
      "Unique name for the custom field, within the organisation (case-insensitive). Maximum 255 characters.",
  },

  {
    displayName: "Field Type",
    name: "createassetcustomfield_b_field_type",
    type: "options",
    required: true,
    default: "text",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createassetcustomfield"],
      },
    },
    options: [
      {
        name: "Date",
        value: "date",
      },
      {
        name: "Number",
        value: "number",
      },
      {
        name: "Text",
        value: "text",
      },
    ],
    description: "The data type of the custom field. Immutable after creation.",
  },

  {
    displayName: "Organisation ID",
    name: "deleteassetcustomfield_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteassetcustomfield"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "deleteassetcustomfield_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteassetcustomfield"],
      },
    },
    description: "The ID of the custom field to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getassetcustomfields_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetcustomfields"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_10",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetcustomfields"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getassetcustomfields_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getassetcustomfields_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateassetcustomfield_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateassetcustomfield"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "ID",
    name: "updateassetcustomfield_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateassetcustomfield"],
      },
    },
    description: "The ID of the custom field to update",
  },

  {
    displayName: "Name",
    name: "updateassetcustomfield_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateassetcustomfield"],
      },
    },
    description:
      "New unique name for the custom field. Must be unique within the organisation (case-insensitive). Maximum 255 characters.",
  },
];
