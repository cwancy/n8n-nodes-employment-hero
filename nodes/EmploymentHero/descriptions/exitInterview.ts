import type { INodeProperties } from "n8n-workflow";

const resource = "exitInterview";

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
        name: "Create Exit Interview",
        value: "createexitinterview",
        action: "Create exit interview",
      },
      {
        name: "Delete Exit Interview",
        value: "deleteexitinterview",
        action: "Delete exit interview",
      },
      {
        name: "Get Exit Interview",
        value: "getexitinterview",
        action: "Get exit interview",
      },
      {
        name: "Get Exit Interviews",
        value: "getexitinterviews",
        action: "Get exit interviews",
      },
      {
        name: "Publish Exit Interview",
        value: "publishexitinterview",
        action: "Publish exit interview",
      },
      {
        name: "Update Exit Interview",
        value: "updateexitinterview",
        action: "Update exit interview",
      },
    ],
    default: "createexitinterview",
  },

  {
    displayName: "Organisation ID",
    name: "createexitinterview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexitinterview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createexitinterview_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexitinterview"],
      },
    },
    description: "The name of the exit interview. Cannot be blank.",
  },

  {
    displayName: "Member IDs",
    name: "createexitinterview_b_member_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexitinterview"],
      },
    },
    description:
      "The IDs of the members to send the exit interview to. At least one ID is required. Each ID must belong to a member of the organisation. Duplicate IDs are removed. Unknown IDs return 422 and are listed in the error message.",
  },

  {
    displayName: "Start At",
    name: "createexitinterview_b_start_at",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexitinterview"],
      },
    },
    description:
      "The date and time the exit interview starts, in ISO 8601 format, for example 2027-06-01T00:00:00Z",
  },

  {
    displayName: "Additional Fields",
    name: "fields_68",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createexitinterview"],
      },
    },
    options: [
      {
        displayName: "Questions",
        name: "createexitinterview_b_questions",
        type: "json",
        default: "{}",
        description:
          "The questions of the exit interview, in the order given. Optional. At least one question is required before the exit interview can be published.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteexitinterview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteexitinterview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Exit Interview ID",
    name: "deleteexitinterview_p_exit_interview_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteexitinterview"],
      },
    },
    description: "The ID of the exit interview to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getexitinterview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexitinterview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Exit Interview ID",
    name: "getexitinterview_p_exit_interview_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexitinterview"],
      },
    },
    description: "The ID of the exit interview",
  },

  {
    displayName: "Organisation ID",
    name: "getexitinterviews_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexitinterviews"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_69",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getexitinterviews"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getexitinterviews_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getexitinterviews_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Statuses",
        name: "getexitinterviews_q_statuses",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Archived",
            value: "archived",
          },
          {
            name: "Draft",
            value: "draft",
          },
          {
            name: "Pending",
            value: "pending",
          },
          {
            name: "Published",
            value: "published",
          },
        ],
        description:
          "Only return exit interviews with any of these statuses. Omit to return exit interviews of every status.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "publishexitinterview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishexitinterview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Exit Interview ID",
    name: "publishexitinterview_p_exit_interview_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishexitinterview"],
      },
    },
    description: "The ID of the exit interview to publish",
  },

  {
    displayName: "Organisation ID",
    name: "updateexitinterview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateexitinterview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Exit Interview ID",
    name: "updateexitinterview_p_exit_interview_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateexitinterview"],
      },
    },
    description: "The ID of the exit interview to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_70",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateexitinterview"],
      },
    },
    options: [
      {
        displayName: "Member IDs",
        name: "updateexitinterview_b_member_ids",
        type: "json",
        default: "[]",
        description:
          "The full list of members to send the exit interview to. Replaces the existing list and cannot be empty. Each ID must belong to a member of the organisation. Unknown IDs return 422. If omitted, the existing members are kept.",
      },
      {
        displayName: "Name",
        name: "updateexitinterview_b_name",
        type: "string",
        default: "",
        description:
          "The revised name of the exit interview. Cannot be blank. If omitted, the existing name is kept.",
      },
      {
        displayName: "Questions",
        name: "updateexitinterview_b_questions",
        type: "json",
        default: "{}",
        description:
          "The full list of questions, in the order given. Replaces all existing questions. If omitted, the existing questions are kept.",
      },
      {
        displayName: "Start At",
        name: "updateexitinterview_b_start_at",
        type: "string",
        default: "",
        description:
          "The revised date and time the exit interview starts, in ISO 8601 format. If omitted, the existing start date is kept.",
      },
    ],
  },
];
