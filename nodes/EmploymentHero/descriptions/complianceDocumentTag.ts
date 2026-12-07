import type { INodeProperties } from "n8n-workflow";

const resource = "complianceDocumentTag";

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
        name: "Archive Compliance Document Tag",
        value: "archivecompliancedocumenttag",
        action: "Archive compliance document tag",
      },
      {
        name: "Create Compliance Document Tag",
        value: "createcompliancedocumenttag",
        action: "Create compliance document tag",
      },
      {
        name: "List Compliance Document Tags",
        value: "listcompliancedocumenttags",
        action: "List compliance document tags",
      },
      {
        name: "Rename Compliance Document Tag",
        value: "renamecompliancedocumenttag",
        action: "Rename compliance document tag",
      },
    ],
    default: "archivecompliancedocumenttag",
  },

  {
    displayName: "Organisation ID",
    name: "archivecompliancedocumenttag_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivecompliancedocumenttag"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Tag ID",
    name: "archivecompliancedocumenttag_p_tag_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivecompliancedocumenttag"],
      },
    },
    description: "The ID of the compliance document tag to archive",
  },

  {
    displayName: "Organisation ID",
    name: "createcompliancedocumenttag_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcompliancedocumenttag"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createcompliancedocumenttag_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcompliancedocumenttag"],
      },
    },
    description:
      "The name of the compliance document tag. Must be unique within the organisation (case-insensitive).",
  },

  {
    displayName: "Organisation ID",
    name: "listcompliancedocumenttags_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listcompliancedocumenttags"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_23",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listcompliancedocumenttags"],
      },
    },
    options: [
      {
        displayName: "Include Archived",
        name: "listcompliancedocumenttags_q_include_archived",
        type: "boolean",
        default: false,
        description:
          "Whether to include archived tags alongside active tags. Defaults to false.",
      },
      {
        displayName: "Item Per Page",
        name: "listcompliancedocumenttags_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "listcompliancedocumenttags_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "renamecompliancedocumenttag_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["renamecompliancedocumenttag"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Tag ID",
    name: "renamecompliancedocumenttag_p_tag_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["renamecompliancedocumenttag"],
      },
    },
    description: "The ID of the compliance document tag to rename",
  },

  {
    displayName: "Name",
    name: "renamecompliancedocumenttag_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["renamecompliancedocumenttag"],
      },
    },
    description:
      "The new name for the compliance document tag. Must be unique within the organisation (case-insensitive).",
  },
];
