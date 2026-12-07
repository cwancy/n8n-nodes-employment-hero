import type { INodeProperties } from "n8n-workflow";

const resource = "policy";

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
        name: "Archive Policy",
        value: "archivepolicy",
        action: "Archive policy",
      },
      {
        name: "Create Policy",
        value: "createpolicy",
        action: "Create policy",
      },
      {
        name: "Delete Policy",
        value: "deletepolicy",
        action: "Delete policy",
      },
      {
        name: "Get Policies",
        value: "getpolicies",
        action: "Get policies",
      },
      {
        name: "Get Policy",
        value: "getpolicy",
        action: "Get policy",
      },
      {
        name: "Get Policy Acknowledgements",
        value: "getpolicyacknowledgements",
        action: "Get policy acknowledgements",
      },
      {
        name: "Remind All Policies",
        value: "remindallpolicies",
        action: "Remind all policies",
      },
      {
        name: "Remind Policy",
        value: "remindpolicy",
        action: "Remind policy",
      },
      {
        name: "Share Policy",
        value: "sharepolicy",
        action: "Share policy",
      },
      {
        name: "Unarchive Policy",
        value: "unarchivepolicy",
        action: "Unarchive policy",
      },
    ],
    default: "archivepolicy",
  },

  {
    displayName: "Organisation ID",
    name: "archivepolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivepolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Policy ID",
    name: "archivepolicy_p_policy_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archivepolicy"],
      },
    },
    description: "The ID of the policy to archive",
  },

  {
    displayName: "Organisation ID",
    name: "createpolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createpolicy_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpolicy"],
      },
    },
    description: "Name of the policy. Must be unique within the organisation.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_122",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpolicy"],
      },
    },
    options: [
      {
        displayName: "Induction",
        name: "createpolicy_b_induction",
        type: "boolean",
        default: false,
        description:
          "Whether acknowledgement is mandatory for assigned members. Defaults to false.",
      },
    ],
  },

  {
    displayName: "File",
    name: "createpolicy_b_file",
    type: "string",
    required: true,
    default: "data",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpolicy"],
      },
    },
    description:
      "Policy document to upload. Accepted formats:.pdf.doc.docx.png. Maximum size: 10 MB.",
  },

  {
    displayName: "Organisation ID",
    name: "deletepolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletepolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Policy ID",
    name: "deletepolicy_p_policy_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletepolicy"],
      },
    },
    description: "The ID of the policy to permanently delete",
  },

  {
    displayName: "Organisation ID",
    name: "getpolicies_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpolicies"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_123",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpolicies"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getpolicies_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getpolicies_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getpolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Policy ID",
    name: "getpolicy_p_policy_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpolicy"],
      },
    },
    description: "The ID of the policy to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getpolicyacknowledgements_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpolicyacknowledgements"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_124",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpolicyacknowledgements"],
      },
    },
    options: [
      {
        displayName: "Group IDs",
        name: "getpolicyacknowledgements_q_group_ids",
        type: "json",
        default: "[]",
        description: "Filter by group UUIDs. Maximum 30.",
      },
      {
        displayName: "Item Per Page",
        name: "getpolicyacknowledgements_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Location IDs",
        name: "getpolicyacknowledgements_q_location_ids",
        type: "json",
        default: "[]",
        description: "Filter by work location UUIDs. Maximum 30.",
      },
      {
        displayName: "Member IDs",
        name: "getpolicyacknowledgements_q_member_ids",
        type: "json",
        default: "[]",
        description: "Limit results to specific member UUIDs. Maximum 30.",
      },
      {
        displayName: "Page Index",
        name: "getpolicyacknowledgements_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Policy IDs",
        name: "getpolicyacknowledgements_q_policy_ids",
        type: "json",
        default: "[]",
        description: "Limit results to specific policy UUIDs. Maximum 30.",
      },
      {
        displayName: "Status",
        name: "getpolicyacknowledgements_q_status",
        type: "options",
        default: "acknowledged",
        options: [
          {
            name: "Acknowledged",
            value: "acknowledged",
          },
          {
            name: "Outstanding",
            value: "outstanding",
          },
          {
            name: "Overdue",
            value: "overdue",
          },
        ],
        description:
          "Filter by acknowledgement status. Omit to return all three statuses.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "remindallpolicies_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["remindallpolicies"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Additional Fields",
    name: "fields_125",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["remindallpolicies"],
      },
    },
    options: [
      {
        displayName: "Policy IDs",
        name: "remindallpolicies_b_policy_ids",
        type: "json",
        default: "[]",
        description:
          "Limit reminders to specific policy UUIDs. Omit to include all active policies. Maximum 100.",
      },
      {
        displayName: "Status",
        name: "remindallpolicies_b_status",
        type: "options",
        default: "outstanding",
        options: [
          {
            name: "Outstanding",
            value: "outstanding",
          },
          {
            name: "Overdue",
            value: "overdue",
          },
        ],
        description:
          "Filter members by acknowledgement state. Omit to remind both outstanding and overdue members.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "remindpolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["remindpolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Items",
    name: "remindpolicy_b_items",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["remindpolicy"],
      },
    },
    description:
      "One or more policy,member pairs to send reminders for. Maximum 100.",
  },

  {
    displayName: "Organisation ID",
    name: "sharepolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["sharepolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Policy ID",
    name: "sharepolicy_p_policy_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["sharepolicy"],
      },
    },
    description: "The ID of the policy to share",
  },

  {
    displayName: "Additional Fields",
    name: "fields_126",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["sharepolicy"],
      },
    },
    options: [
      {
        displayName: "All Contractors",
        name: "sharepolicy_b_all_contractors",
        type: "boolean",
        default: false,
        description:
          "Whether to share with all contractors. Defaults to false.",
      },
      {
        displayName: "All Employees",
        name: "sharepolicy_b_all_employees",
        type: "boolean",
        default: false,
        description: "Whether to share with all employees. Defaults to false.",
      },
      {
        displayName: "All Volunteers",
        name: "sharepolicy_b_all_volunteers",
        type: "boolean",
        default: false,
        description: "Whether to share with all volunteers. Defaults to false.",
      },
      {
        displayName: "Employing Entity IDs",
        name: "sharepolicy_b_employing_entity_ids",
        type: "json",
        default: "[]",
        description: "UUIDs of employing entities to share the policy with",
      },
      {
        displayName: "Group IDs",
        name: "sharepolicy_b_group_ids",
        type: "json",
        default: "[]",
        description: "UUIDs of groups to share the policy with",
      },
      {
        displayName: "Location IDs",
        name: "sharepolicy_b_location_ids",
        type: "json",
        default: "[]",
        description: "UUIDs of work locations to share the policy with",
      },
      {
        displayName: "Member IDs",
        name: "sharepolicy_b_member_ids",
        type: "json",
        default: "[]",
        description: "UUIDs of specific members to share the policy with",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "unarchivepolicy_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivepolicy"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Policy ID",
    name: "unarchivepolicy_p_policy_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["unarchivepolicy"],
      },
    },
    description: "The ID of the policy to restore",
  },
];
