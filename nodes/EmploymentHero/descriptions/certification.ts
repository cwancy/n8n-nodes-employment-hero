import type { INodeProperties } from "n8n-workflow";

const resource = "certification";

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
        name: "Archive/Unarchive Certification",
        value: "archiveunarchivecertification",
        action: "Archive and unarchive certification",
      },
      {
        name: "Certification Polling Status",
        value: "certificationpollingstatus",
        action: "Certification polling status",
      },
      {
        name: "Create Certification",
        value: "createcertification",
        action: "Create certification",
      },
      {
        name: "Delete Certification",
        value: "deletecertification",
        action: "Delete certification",
      },
      {
        name: "Get Certification",
        value: "getcertification",
        action: "Get certification",
      },
      {
        name: "Get Certifications",
        value: "getcertifications",
        action: "Get certifications",
      },
      {
        name: "Update Certification",
        value: "updatecertification",
        action: "Update certification",
      },
      {
        name: "Upload Certification Files",
        value: "uploadcertificationfiles",
        action: "Upload certification files",
      },
    ],
    default: "archiveunarchivecertification",
  },

  {
    displayName: "Organisation ID",
    name: "archiveunarchivecertification_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveunarchivecertification"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Certification ID",
    name: "archiveunarchivecertification_p_certification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveunarchivecertification"],
      },
    },
  },

  {
    displayName: "Status",
    name: "archiveunarchivecertification_b_status",
    type: "boolean",
    required: true,
    default: false,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveunarchivecertification"],
      },
    },
    description: "Whether to archive the certification",
  },

  {
    displayName: "Organisation ID",
    name: "certificationpollingstatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["certificationpollingstatus"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_17",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["certificationpollingstatus"],
      },
    },
    options: [
      {
        displayName: "Polling Key",
        name: "certificationpollingstatus_q_polling_key",
        type: "string",
        default: "",
        description:
          "Required. Polling key returned from certification modification endpoints (e.g., update-certification).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "createcertification_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcertification"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createcertification_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcertification"],
      },
    },
    description: "Certification name (max 255 characters)",
  },

  {
    displayName: "Type",
    name: "createcertification_b_type",
    type: "options",
    required: true,
    default: "check",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcertification"],
      },
    },
    options: [
      {
        name: "Check",
        value: "check",
      },
      {
        name: "Licence",
        value: "licence",
      },
      {
        name: "Qualification",
        value: "qualification",
      },
      {
        name: "Training",
        value: "training",
      },
    ],
    description:
      "The category of the certification. Cannot be changed after creation.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_18",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createcertification"],
      },
    },
    options: [
      {
        displayName: "Access Restricted",
        name: "createcertification_b_access_restricted",
        type: "boolean",
        default: false,
        description:
          "Whether access is restricted to specific security groups. Cannot be changed after creation. Default: false.",
      },
      {
        displayName: "Additional Info Files",
        name: "createcertification_b_additional_info_files",
        type: "json",
        default: "[]",
        description: "Additional info file URLs",
      },
      {
        displayName: "Approval Required",
        name: "createcertification_b_approval_required",
        type: "boolean",
        default: false,
        description:
          "Whether approval is required for this certification Note: The approvers field is disabled if this option is false",
      },
      {
        displayName: "Approvers",
        name: "createcertification_b_approvers",
        type: "json",
        default: "{}",
        description: "Configuration for approving certifications",
      },
      {
        displayName: "Assignees",
        name: "createcertification_b_assignees",
        type: "json",
        default: "{}",
        description: "Configuration for assigning certifications",
      },
      {
        displayName: "Certification Number Allowed",
        name: "createcertification_b_certification_number_allowed",
        type: "boolean",
        default: false,
        description: "Whether certification number is allowed",
      },
      {
        displayName: "Confirm Driving Offenses",
        name: "createcertification_b_confirm_driving_offenses",
        type: "boolean",
        default: false,
        description:
          "Whether to enable the option for the assignee to confirm driving offenses when completing the certification",
      },
      {
        displayName: "County",
        name: "createcertification_b_county",
        type: "string",
        default: "",
        description:
          "County where certification applies (Valid for United Kingdom only)",
      },
      {
        displayName: "Description",
        name: "createcertification_b_description",
        type: "string",
        default: "",
        description: "Certification description",
      },
      {
        displayName: "Due Within Days",
        name: "createcertification_b_due_within_days",
        type: "number",
        default: 0,
        description: "Days to complete after assignment (min: 1)",
      },
      {
        displayName: "Frequency Attributes",
        name: "createcertification_b_frequency_attributes",
        type: "json",
        default: "{}",
        description: "Frequency configuration for recurring certifications",
      },
      {
        displayName: "Mandatory",
        name: "createcertification_b_mandatory",
        type: "boolean",
        default: false,
        description:
          "Whether this certification is mandatory. Cannot be changed after creation. Default: false.",
      },
      {
        displayName: "State",
        name: "createcertification_b_state",
        type: "options",
        default: "NSW",
        options: [
          {
            name: "ACT",
            value: "ACT",
          },
          {
            name: "NSW",
            value: "NSW",
          },
          {
            name: "NT",
            value: "NT",
          },
          {
            name: "QLD",
            value: "QLD",
          },
          {
            name: "SA",
            value: "SA",
          },
          {
            name: "TAS",
            value: "TAS",
          },
          {
            name: "VIC",
            value: "VIC",
          },
          {
            name: "WA",
            value: "WA",
          },
        ],
        description:
          "The regional state where the certification applies (Valid for Australia only)",
      },
      {
        displayName: "Supporting Documentation",
        name: "createcertification_b_supporting_documentation",
        type: "boolean",
        default: false,
        description: "Whether supporting documentation is required",
      },
      {
        displayName: "Territory",
        name: "createcertification_b_territory",
        type: "string",
        default: "",
        description:
          "Territory where certification applies (Valid for Global only)",
      },
      {
        displayName: "Use Expiry Date",
        name: "createcertification_b_use_expiry_date",
        type: "boolean",
        default: false,
        description:
          "Whether to use an expiry date for the certification Note: The frequency_attributes field is disabled if this option is true",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletecertification_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecertification"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Certification ID",
    name: "deletecertification_p_certification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletecertification"],
      },
    },
  },

  {
    displayName: "Organisation ID",
    name: "getcertification_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcertification"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Certification ID",
    name: "getcertification_p_certification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcertification"],
      },
    },
  },

  {
    displayName: "Organisation ID",
    name: "getcertifications_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcertifications"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_19",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getcertifications"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getcertifications_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Latest Version",
        name: "getcertifications_q_latest_version",
        type: "boolean",
        default: false,
        description:
          "Whether to return only the current (latest) version of each certification type. Defaults to returning all versions.",
      },
      {
        displayName: "Page Index",
        name: "getcertifications_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatecertification_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecertification"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Certification ID",
    name: "updatecertification_p_certification_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecertification"],
      },
    },
  },

  {
    displayName: "Update Fields",
    name: "fields_20",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatecertification"],
      },
    },
    options: [
      {
        displayName: "Additional Info Files",
        name: "updatecertification_b_additional_info_files",
        type: "json",
        default: "[]",
        description: "Additional info file URLs",
      },
      {
        displayName: "Approval Required",
        name: "updatecertification_b_approval_required",
        type: "boolean",
        default: false,
        description:
          "Whether approval is required for this certification Note: The approvers field is disabled if this option is false",
      },
      {
        displayName: "Approvers",
        name: "updatecertification_b_approvers",
        type: "json",
        default: "{}",
        description: "Configuration for approving certifications",
      },
      {
        displayName: "Assignees",
        name: "updatecertification_b_assignees",
        type: "json",
        default: "{}",
        description: "Configuration for assigning certifications",
      },
      {
        displayName: "Certification Number Allowed",
        name: "updatecertification_b_certification_number_allowed",
        type: "boolean",
        default: false,
        description: "Whether certification number is allowed",
      },
      {
        displayName: "Confirm Driving Offenses",
        name: "updatecertification_b_confirm_driving_offenses",
        type: "boolean",
        default: false,
        description:
          "Whether to enable the option for the assignee to confirm driving offenses when completing the certification",
      },
      {
        displayName: "County",
        name: "updatecertification_b_county",
        type: "string",
        default: "",
        description:
          "County where certification applies (Valid for United Kingdom only)",
      },
      {
        displayName: "Description",
        name: "updatecertification_b_description",
        type: "string",
        default: "",
        description: "Certification description",
      },
      {
        displayName: "Due Within Days",
        name: "updatecertification_b_due_within_days",
        type: "number",
        default: 0,
        description:
          "Days to complete after assignment (min: 1, or null for one-off)",
      },
      {
        displayName: "Frequency Attributes",
        name: "updatecertification_b_frequency_attributes",
        type: "json",
        default: "{}",
        description: "Frequency configuration for recurring certifications",
      },
      {
        displayName: "Name",
        name: "updatecertification_b_name",
        type: "string",
        default: "",
        description: "Certification name (max 255 characters)",
      },
      {
        displayName: "Reset Member Licence Status",
        name: "updatecertification_b_reset_member_licence_status",
        type: "boolean",
        default: false,
        description: "Whether to reset member licence status",
      },
      {
        displayName: "Send Notify Update Email",
        name: "updatecertification_b_send_notify_update_email",
        type: "boolean",
        default: false,
        description: "Whether to send notification email on update",
      },
      {
        displayName: "State",
        name: "updatecertification_b_state",
        type: "options",
        default: "NSW",
        options: [
          {
            name: "ACT",
            value: "ACT",
          },
          {
            name: "NSW",
            value: "NSW",
          },
          {
            name: "NT",
            value: "NT",
          },
          {
            name: "QLD",
            value: "QLD",
          },
          {
            name: "SA",
            value: "SA",
          },
          {
            name: "TAS",
            value: "TAS",
          },
          {
            name: "VIC",
            value: "VIC",
          },
          {
            name: "WA",
            value: "WA",
          },
        ],
        description:
          "The regional state where the certification applies (Valid for Australia only)",
      },
      {
        displayName: "Supporting Documentation",
        name: "updatecertification_b_supporting_documentation",
        type: "boolean",
        default: false,
        description: "Whether supporting documentation is required",
      },
      {
        displayName: "Territory",
        name: "updatecertification_b_territory",
        type: "string",
        default: "",
        description:
          "Territory where certification applies (Valid for Global only)",
      },
      {
        displayName: "Use Expiry Date",
        name: "updatecertification_b_use_expiry_date",
        type: "boolean",
        default: false,
        description:
          "Whether to use an expiry date for the certification Note: The frequency_attributes field is disabled if this option is true",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadcertificationfiles_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadcertificationfiles"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Files",
    name: "uploadcertificationfiles_b_files",
    type: "fixedCollection",
    typeOptions: {
      multipleValues: true,
    },
    placeholder: "Add File",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadcertificationfiles"],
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
      "Files to upload via multipart/form-data. Note: Maximum 3 files per request, each up to 10 MB. Allowed formats: JPG, JPEG, PNG, PDF, DOC, DOCX.",
  },
];
