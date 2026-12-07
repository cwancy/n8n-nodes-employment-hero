import type { INodeProperties } from "n8n-workflow";

const resource = "asset";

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
        name: "Assign Asset",
        value: "assignasset",
        action: "Assign asset",
      },
      {
        name: "Bulk Assign Assets",
        value: "bulkassignassets",
        action: "Bulk assign assets",
      },
      {
        name: "Create Asset",
        value: "createasset",
        action: "Create asset",
      },
      {
        name: "Delete Asset",
        value: "deleteasset",
        action: "Delete asset",
      },
      {
        name: "Dispose Asset",
        value: "disposeasset",
        action: "Dispose asset",
      },
      {
        name: "Get Asset",
        value: "getasset",
        action: "Get asset",
      },
      {
        name: "Get Asset Assignment History",
        value: "getassetassignmenthistory",
        action: "Get asset assignment history",
      },
      {
        name: "Get Assets",
        value: "getassets",
        action: "Get assets",
      },
      {
        name: "Reassign Asset",
        value: "reassignasset",
        action: "Reassign asset",
      },
      {
        name: "Return Asset",
        value: "returnasset",
        action: "Return asset",
      },
      {
        name: "Update Asset",
        value: "updateasset",
        action: "Update asset",
      },
      {
        name: "Upload Asset Files",
        value: "uploadassetfiles",
        action: "Upload asset files",
      },
    ],
    default: "assignasset",
  },

  {
    displayName: "Organisation ID",
    name: "assignasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "assignasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignasset"],
      },
    },
    description: "The ID of the asset to assign",
  },

  {
    displayName: "Member ID",
    name: "assignasset_b_member_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignasset"],
      },
    },
    description: "UUID of the employee to assign the asset to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_1",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignasset"],
      },
    },
    options: [
      {
        displayName: "Assign Date",
        name: "assignasset_b_assign_date",
        type: "string",
        default: "",
        description:
          "Date the asset is assigned, in ISO 8601 format (YYYY-MM-DD). Defaults to today.",
      },
      {
        displayName: "Notify Assignment",
        name: "assignasset_b_notify_assignment",
        type: "boolean",
        default: false,
        description:
          "Whether to send an assignment notification email to the assignee. Defaults to false.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "bulkassignassets_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkassignassets"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Assignments",
    name: "bulkassignassets_b_assignments",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkassignassets"],
      },
    },
    description:
      "List of asset assignments to process. Maximum 30 items per request.",
  },

  {
    displayName: "Organisation ID",
    name: "createasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createasset_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createasset"],
      },
    },
    description: "Display name of the asset",
  },

  {
    displayName: "Asset Code",
    name: "createasset_b_asset_code",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createasset"],
      },
    },
    description:
      "Unique code for the asset within the organisation (case-insensitive)",
  },

  {
    displayName: "Additional Fields",
    name: "fields_2",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createasset"],
      },
    },
    options: [
      {
        displayName: "Additional Details",
        name: "createasset_b_additional_details",
        type: "string",
        default: "",
        description: "Free-text notes or additional details about the asset",
      },
      {
        displayName: "Asset Category Names",
        name: "createasset_b_asset_category_names",
        type: "json",
        default: "[]",
        description: "Category names to assign to the asset",
      },
      {
        displayName: "Assignment",
        name: "createasset_b_assignment",
        type: "json",
        default: "{}",
        description:
          "Optional assignment to immediately assign the asset to a member on creation",
      },
      {
        displayName: "Currency",
        name: "createasset_b_currency",
        type: "string",
        default: "",
        description:
          "ISO 4217 currency code for the purchase amount (e.g. AUD, USD)",
      },
      {
        displayName: "Custom Fields",
        name: "createasset_b_custom_fields",
        type: "json",
        default: "{}",
        description: "Custom field values to set on the asset",
      },
      {
        displayName: "File IDs",
        name: "createasset_b_file_ids",
        type: "json",
        default: "[]",
        description: "IDs of previously uploaded files to attach to the asset",
      },
      {
        displayName: "Purchase Amount",
        name: "createasset_b_purchase_amount",
        type: "number",
        default: 0,
        description:
          "Purchase price of the asset. Must be greater than or equal to 0.",
      },
      {
        displayName: "Purchase Date",
        name: "createasset_b_purchase_date",
        type: "string",
        default: "",
        description: "Date of purchase in ISO 8601 format (YYYY-MM-DD)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "deleteasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteasset"],
      },
    },
    description: "The ID of the asset to delete",
  },

  {
    displayName: "Organisation ID",
    name: "disposeasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disposeasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "disposeasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disposeasset"],
      },
    },
    description: "The ID of the asset to dispose",
  },

  {
    displayName: "Disposal Date",
    name: "disposeasset_b_disposal_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disposeasset"],
      },
    },
    description:
      "Date of disposal in ISO 8601 format (YYYY-MM-DD). Must be on or after the asset's purchase date.",
  },

  {
    displayName: "Disposal Reason",
    name: "disposeasset_b_disposal_reason",
    type: "options",
    required: true,
    default: "Damaged",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disposeasset"],
      },
    },
    options: [
      {
        name: "Damaged",
        value: "Damaged",
      },
      {
        name: "Lost",
        value: "Lost",
      },
      {
        name: "Obsolete",
        value: "Obsolete",
      },
      {
        name: "Other",
        value: "Other",
      },
      {
        name: "Sold",
        value: "Sold",
      },
    ],
    description: "Reason for disposal",
  },

  {
    displayName: "Additional Fields",
    name: "fields_3",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disposeasset"],
      },
    },
    options: [
      {
        displayName: "Disposal Additional Details",
        name: "disposeasset_b_disposal_additional_details",
        type: "string",
        default: "",
        description: "Optional free-text notes about the disposal",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "getasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getasset"],
      },
    },
    description: "The ID of the asset to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getassetassignmenthistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetassignmenthistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "getassetassignmenthistory_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetassignmenthistory"],
      },
    },
    description: "The ID of the asset",
  },

  {
    displayName: "Filters",
    name: "filters_4",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassetassignmenthistory"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getassetassignmenthistory_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getassetassignmenthistory_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getassets_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassets"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_5",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getassets"],
      },
    },
    options: [
      {
        displayName: "Asset Category Name",
        name: "getassets_q_asset_category_name",
        type: "string",
        default: "",
        description: "Filter assets by category name",
      },
      {
        displayName: "Item Per Page",
        name: "getassets_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Member ID",
        name: "getassets_q_member_id",
        type: "string",
        default: "",
        description:
          "Filter to assets currently assigned to this employee UUID",
      },
      {
        displayName: "Page Index",
        name: "getassets_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Status",
        name: "getassets_q_status",
        type: "options",
        default: "available",
        options: [
          {
            name: "Available",
            value: "available",
          },
          {
            name: "In Use",
            value: "in_use",
          },
          {
            name: "Unavailable",
            value: "unavailable",
          },
        ],
        description:
          "Filter assets by status. One of: available, in_use, unavailable.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "reassignasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["reassignasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "reassignasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["reassignasset"],
      },
    },
    description: "The ID of the asset to reassign",
  },

  {
    displayName: "Member ID",
    name: "reassignasset_b_member_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["reassignasset"],
      },
    },
    description: "UUID of the employee to assign the asset to",
  },

  {
    displayName: "Additional Fields",
    name: "fields_6",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["reassignasset"],
      },
    },
    options: [
      {
        displayName: "Assign Date",
        name: "reassignasset_b_assign_date",
        type: "string",
        default: "",
        description:
          "Date the asset is assigned to the new employee, in ISO 8601 format (YYYY-MM-DD). Must be on or after returned_at. Defaults to today.",
      },
      {
        displayName: "Notify Assignment",
        name: "reassignasset_b_notify_assignment",
        type: "boolean",
        default: false,
        description:
          "Whether to send an assignment notification email to the new assignee. Defaults to false.",
      },
      {
        displayName: "Returned At",
        name: "reassignasset_b_returned_at",
        type: "string",
        default: "",
        description:
          "Date the asset is returned from the current assignee, in ISO 8601 format (YYYY-MM-DD). Defaults to today.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "returnasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["returnasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "returnasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["returnasset"],
      },
    },
    description: "The ID of the asset to return",
  },

  {
    displayName: "Additional Fields",
    name: "fields_7",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["returnasset"],
      },
    },
    options: [
      {
        displayName: "Returned At",
        name: "returnasset_b_returned_at",
        type: "string",
        default: "",
        description:
          "Date the asset is returned, in ISO 8601 format (YYYY-MM-DD). Must be on or after the current assignment date. Defaults to today.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateasset_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateasset"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Asset ID",
    name: "updateasset_p_asset_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateasset"],
      },
    },
    description: "The ID of the asset to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_8",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateasset"],
      },
    },
    options: [
      {
        displayName: "Additional Details",
        name: "updateasset_b_additional_details",
        type: "string",
        default: "",
        description: "Free-text notes or additional details about the asset",
      },
      {
        displayName: "Asset Category Names",
        name: "updateasset_b_asset_category_names",
        type: "json",
        default: "[]",
        description:
          "Category names to assign to the asset. Replaces the existing set of categories.",
      },
      {
        displayName: "Asset Code",
        name: "updateasset_b_asset_code",
        type: "string",
        default: "",
        description:
          "Unique code for the asset within the organisation (case-insensitive)",
      },
      {
        displayName: "Currency",
        name: "updateasset_b_currency",
        type: "string",
        default: "",
        description:
          "ISO 4217 currency code for the purchase amount (e.g. AUD, USD)",
      },
      {
        displayName: "Custom Fields",
        name: "updateasset_b_custom_fields",
        type: "json",
        default: "{}",
        description:
          "Custom field values to update. Only the fields provided are updated; others remain unchanged. Pass value: null to clear a specific field.",
      },
      {
        displayName: "File IDs",
        name: "updateasset_b_file_ids",
        type: "json",
        default: "[]",
        description: "IDs of previously uploaded files to attach to the asset",
      },
      {
        displayName: "Name",
        name: "updateasset_b_name",
        type: "string",
        default: "",
        description: "Display name of the asset",
      },
      {
        displayName: "Purchase Amount",
        name: "updateasset_b_purchase_amount",
        type: "number",
        default: 0,
        description:
          "Purchase price of the asset. Must be greater than or equal to 0.",
      },
      {
        displayName: "Purchase Date",
        name: "updateasset_b_purchase_date",
        type: "string",
        default: "",
        description: "Date of purchase in ISO 8601 format (YYYY-MM-DD)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadassetfiles_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadassetfiles"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Files",
    name: "uploadassetfiles_b_files",
    type: "fixedCollection",
    typeOptions: {
      multipleValues: true,
    },
    placeholder: "Add File",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadassetfiles"],
      },
    },
    options: [
      {
        displayName: "File",
        name: "file",
        values: [
          {
            displayName: "Binary Property",
            name: "binaryProperty",
            type: "string",
            default: "data",
            description:
              "Name of the binary property that holds the file to upload",
            required: true,
          },
        ],
      },
    ],
    description:
      "Files to upload via multipart/form-data. Note: 1 to 3 files per request, each up to 5 MB. Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX.",
  },
];
