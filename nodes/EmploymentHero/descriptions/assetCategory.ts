import type { INodeProperties } from "n8n-workflow";

const resource = "assetCategory";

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
        name: "Create Asset Category",
        value: "createassetcategory",
        action: "Create asset category",
      },
      {
        name: "Delete Asset Category",
        value: "deleteassetcategory",
        action: "Delete asset category",
      },
      {
        name: "Get Asset Categories",
        value: "getassetcategories",
        action: "Get asset categories",
      },
      {
        name: "Update Asset Category",
        value: "updateassetcategory",
        action: "Update asset category",
      },
    ],
    default: "createassetcategory",
  },

  {
    displayName: "Organisation ID",
    name: "createassetcategory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createassetcategory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createassetcategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createassetcategory"],
      },
    },
    description:
      "Display name of the asset category. Must be unique within the organisation.",
  },

  {
    displayName: "Organisation ID",
    name: "deleteassetcategory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteassetcategory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset Category ID",
    name: "deleteassetcategory_p_asset_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteassetcategory"],
      },
    },
    description: "The ID of the asset category to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getassetcategories_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetcategories"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_9",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetcategories"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getassetcategories_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getassetcategories_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateassetcategory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateassetcategory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset Category ID",
    name: "updateassetcategory_p_asset_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateassetcategory"],
      },
    },
    description: "The ID of the asset category to rename",
  },

  {
    displayName: "Name",
    name: "updateassetcategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateassetcategory"],
      },
    },
    description:
      "New display name for the asset category. Must be unique within the organisation.",
  },
];
