import type { INodeProperties } from "n8n-workflow";

const resource = "inductionContent";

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
        name: "Create Induction Content",
        value: "createinductioncontent",
        action: "Create induction content",
      },
      {
        name: "Delete Induction Content",
        value: "deleteinductioncontent",
        action: "Delete induction content",
      },
      {
        name: "Get Induction Content",
        value: "getinductioncontent",
        action: "Get induction content",
      },
      {
        name: "List Induction Content",
        value: "listinductioncontent",
        action: "List induction content",
      },
      {
        name: "Share Induction Content",
        value: "shareinductioncontent",
        action: "Share induction content",
      },
      {
        name: "Update Induction Content",
        value: "updateinductioncontent",
        action: "Update induction content",
      },
      {
        name: "Upload Induction Content File",
        value: "uploadinductioncontentfile",
        action: "Upload induction content file",
      },
    ],
    default: "createinductioncontent",
  },

  {
    displayName: "Organisation ID",
    name: "createinductioncontent_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createinductioncontent"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Type",
    name: "createinductioncontent_b_type",
    type: "options",
    required: true,
    default: "FileInductionContent",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createinductioncontent"],
      },
    },
    options: [
      {
        name: "FileInductionContent",
        value: "FileInductionContent",
      },
      {
        name: "LinkInductionContent",
        value: "LinkInductionContent",
      },
      {
        name: "VideoInductionContent",
        value: "VideoInductionContent",
      },
    ],
    description: "The type of induction content to create",
  },

  {
    displayName: "Name",
    name: "createinductioncontent_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createinductioncontent"],
      },
    },
    description: "The name of the induction content item",
  },

  {
    displayName: "Additional Fields",
    name: "fields_95",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createinductioncontent"],
      },
    },
    options: [
      {
        displayName: "Content",
        name: "createinductioncontent_b_content",
        type: "string",
        default: "",
        description:
          "The YouTube URL for VideoInductionContent, or the http:///https:// URL for LinkInductionContent. Not used for FileInductionContent.",
      },
      {
        displayName: "File ID",
        name: "createinductioncontent_b_file_id",
        type: "string",
        default: "",
        description:
          "The file handle returned by POST.../file_uploads. Required for FileInductionContent items. Obtain this by uploading a file first.",
      },
      {
        displayName: "Renewal Type",
        name: "createinductioncontent_b_renewal_type",
        type: "options",
        default: "one_off",
        options: [
          {
            name: "One Off",
            value: "one_off",
          },
          {
            name: "Yearly",
            value: "yearly",
          },
        ],
        description:
          "The renewal cadence. Required when required is true. Must be omitted or null when required is false.",
      },
      {
        displayName: "Required",
        name: "createinductioncontent_b_required",
        type: "boolean",
        default: false,
        description:
          "Whether employee acknowledgement is required. Defaults to false.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteinductioncontent_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteinductioncontent"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Induction Content ID",
    name: "deleteinductioncontent_p_induction_content_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteinductioncontent"],
      },
    },
    description: "The ID of the induction content item to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getinductioncontent_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getinductioncontent"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Induction Content ID",
    name: "getinductioncontent_p_induction_content_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getinductioncontent"],
      },
    },
    description: "The ID of the induction content item",
  },

  {
    displayName: "Organisation ID",
    name: "listinductioncontent_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listinductioncontent"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_96",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listinductioncontent"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "listinductioncontent_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "listinductioncontent_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "shareinductioncontent_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["shareinductioncontent"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Induction Content ID",
    name: "shareinductioncontent_p_induction_content_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["shareinductioncontent"],
      },
    },
    description: "The ID of the induction content item to share",
  },

  {
    displayName: "Shared All",
    name: "shareinductioncontent_b_shared_all",
    type: "boolean",
    required: true,
    default: false,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["shareinductioncontent"],
      },
    },
    description:
      "Whether to when true, shares the item with every active member of the organisation. When false, shares only with the members resolved from the targeting arrays.",
  },

  {
    displayName: "Update Fields",
    name: "fields_97",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["shareinductioncontent"],
      },
    },
    options: [
      {
        displayName: "Employing Entity IDs",
        name: "shareinductioncontent_b_employing_entity_ids",
        type: "json",
        default: "[]",
        description:
          "Array of employing entity UUIDs to share the item with. Ignored when shared_all is true.",
      },
      {
        displayName: "Group IDs",
        name: "shareinductioncontent_b_group_ids",
        type: "json",
        default: "[]",
        description:
          "Array of group (team) UUIDs to share the item with. Ignored when shared_all is true.",
      },
      {
        displayName: "Location IDs",
        name: "shareinductioncontent_b_location_ids",
        type: "json",
        default: "[]",
        description:
          "Array of work location UUIDs to share the item with. Ignored when shared_all is true.",
      },
      {
        displayName: "Member IDs",
        name: "shareinductioncontent_b_member_ids",
        type: "json",
        default: "[]",
        description:
          "Array of member UUIDs to share the item with. Ignored when shared_all is true.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateinductioncontent_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateinductioncontent"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Induction Content ID",
    name: "updateinductioncontent_p_induction_content_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateinductioncontent"],
      },
    },
    description: "The ID of the induction content item to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_98",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateinductioncontent"],
      },
    },
    options: [
      {
        displayName: "Content",
        name: "updateinductioncontent_b_content",
        type: "string",
        default: "",
        description:
          "The YouTube URL for VideoInductionContent, or the http:///https:// URL for LinkInductionContent",
      },
      {
        displayName: "File ID",
        name: "updateinductioncontent_b_file_id",
        type: "string",
        default: "",
        description:
          "A new file handle from POST.../file_uploads. Providing a new file_id replaces the existing file and clears all employee acknowledgements, see acknowledgements_cleared in the response.",
      },
      {
        displayName: "Name",
        name: "updateinductioncontent_b_name",
        type: "string",
        default: "",
        description: "The name of the induction content item",
      },
      {
        displayName: "Renewal Type",
        name: "updateinductioncontent_b_renewal_type",
        type: "options",
        default: "one_off",
        options: [
          {
            name: "One Off",
            value: "one_off",
          },
          {
            name: "Yearly",
            value: "yearly",
          },
        ],
        description:
          "The renewal cadence. Required when required is true. Must be omitted or null when required is false.",
      },
      {
        displayName: "Required",
        name: "updateinductioncontent_b_required",
        type: "boolean",
        default: false,
        description: "Whether employee acknowledgement is required",
      },
      {
        displayName: "Type",
        name: "updateinductioncontent_b_type",
        type: "options",
        default: "FileInductionContent",
        options: [
          {
            name: "FileInductionContent",
            value: "FileInductionContent",
          },
          {
            name: "LinkInductionContent",
            value: "LinkInductionContent",
          },
          {
            name: "VideoInductionContent",
            value: "VideoInductionContent",
          },
        ],
        description: "The type of induction content",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadinductioncontentfile_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadinductioncontentfile"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "File",
    name: "uploadinductioncontentfile_b_file",
    type: "string",
    required: true,
    default: "data",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadinductioncontentfile"],
      },
    },
    description:
      "The file to upload via multipart/form-data. Maximum 10 MB. Accepted formats: PDF, DOC, DOCX.",
  },
];
