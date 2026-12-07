import type { INodeProperties } from "n8n-workflow";

const resource = "form";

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
        name: "Approve Form Response",
        value: "approveformresponse",
        action: "Approve form response",
      },
      {
        name: "Archive Form",
        value: "archiveform",
        action: "Archive form",
      },
      {
        name: "Assign Form",
        value: "assignform",
        action: "Assign form",
      },
      {
        name: "Close Form",
        value: "closeform",
        action: "Close form",
      },
      {
        name: "Create Form",
        value: "createform",
        action: "Create form",
      },
      {
        name: "Decline Form Response",
        value: "declineformresponse",
        action: "Decline form response",
      },
      {
        name: "Delete Form",
        value: "deleteform",
        action: "Delete form",
      },
      {
        name: "Get Form",
        value: "getform",
        action: "Get form",
      },
      {
        name: "Get Form Assignments",
        value: "getformassignments",
        action: "Get form assignments",
      },
      {
        name: "Get Form Response",
        value: "getformresponse",
        action: "Get form response",
      },
      {
        name: "Get Form Responses",
        value: "getformresponses",
        action: "Get form responses",
      },
      {
        name: "Get Forms",
        value: "getforms",
        action: "Get forms",
      },
      {
        name: "Get Member Form Responses",
        value: "getmemberformresponses",
        action: "Get member form responses",
      },
      {
        name: "Publish Form",
        value: "publishform",
        action: "Publish form",
      },
      {
        name: "Update Form",
        value: "updateform",
        action: "Update form",
      },
    ],
    default: "approveformresponse",
  },

  {
    displayName: "Organisation ID",
    name: "approveformresponse_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveformresponse"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form ID",
    name: "approveformresponse_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveformresponse"],
      },
    },
    description: "The ID of the custom form",
  },

  {
    displayName: "Response ID",
    name: "approveformresponse_p_response_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveformresponse"],
      },
    },
    description: "The ID of the form response to approve",
  },

  {
    displayName: "Organisation ID",
    name: "archiveform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveform"],
      },
    },
    description: "The ID of the organisation the form belongs to",
  },

  {
    displayName: "Form ID",
    name: "archiveform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["archiveform"],
      },
    },
    description:
      "The ID of the form to archive. The form must currently be in active or completed status, and have at least one response.",
  },

  {
    displayName: "Organisation ID",
    name: "assignform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignform"],
      },
    },
    description: "The ID of the organisation the form belongs to",
  },

  {
    displayName: "Form ID",
    name: "assignform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignform"],
      },
    },
    description:
      "The ID of the form to assign. The form must currently be in active status.",
  },

  {
    displayName: "Assignees",
    name: "assignform_b_assignees",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignform"],
      },
    },
    description:
      "Who to create a to-do assignment for. Must specify all_members: true, or at least one of employee_ids, contractor_ids, group_ids, work_location_ids.",
  },

  {
    displayName: "Assignees Notification Policy",
    name: "assignform_b_assignees_notification_policy",
    type: "options",
    required: true,
    default: "none",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignform"],
      },
    },
    options: [
      {
        name: "All",
        value: "all",
      },
      {
        name: "None",
        value: "none",
      },
    ],
    description: "Who to notify that the form has been assigned to them",
  },

  {
    displayName: "Organisation ID",
    name: "closeform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["closeform"],
      },
    },
    description: "The ID of the organisation the form belongs to",
  },

  {
    displayName: "Form ID",
    name: "closeform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["closeform"],
      },
    },
    description:
      "The ID of the form to close. The form must currently be in active status.",
  },

  {
    displayName: "Organisation ID",
    name: "createform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createform"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createform_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createform"],
      },
    },
    description:
      "The name of the form. Must be unique within the organisation (max 255 characters).",
  },

  {
    displayName: "Category ID",
    name: "createform_b_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createform"],
      },
    },
    description:
      "The ID of the category to assign to this form. Must belong to the organisation.",
  },

  {
    displayName: "Sections",
    name: "createform_b_sections",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createform"],
      },
    },
    description: "The sections of the form. At least one section is required.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_71",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createform"],
      },
    },
    options: [
      {
        displayName: "Access",
        name: "createform_b_access",
        type: "json",
        default: "{}",
        description:
          "Who the form is assigned to. Required when publishing (draft is false); ignored for drafts. Provide all_members, or any combination of the specific recipient lists.",
      },
      {
        displayName: "Assignees Notification List",
        name: "createform_b_assignees_notification_list",
        type: "json",
        default: "{}",
        description:
          "The specific assignees to notify on publish. Required when assignees_notification_policy is specific. Must be a subset of access.",
      },
      {
        displayName: "Assignees Notification Policy",
        name: "createform_b_assignees_notification_policy",
        type: "options",
        default: "none",
        options: [
          {
            name: "All",
            value: "all",
          },
          {
            name: "None",
            value: "none",
          },
          {
            name: "Specific",
            value: "specific",
          },
        ],
        description:
          "Who is notified that the form has been assigned to them when it is published",
      },
      {
        displayName: "Description",
        name: "createform_b_description",
        type: "string",
        default: "",
        description: "An optional description of the form",
      },
      {
        displayName: "Draft",
        name: "createform_b_draft",
        type: "boolean",
        default: false,
        description:
          "Whether to when true, the form is created in draft state and is not published. When false (the default), the form is published immediately and access becomes required.",
      },
      {
        displayName: "Employee File View Policies",
        name: "createform_b_employee_file_view_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Affected Employee",
            value: "affected_employee",
          },
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Who can view submitted responses for this form in the employee file",
      },
      {
        displayName: "End Date",
        name: "createform_b_end_date",
        type: "string",
        default: "",
        description:
          "The date when the form expires, in YYYY-MM-DD format. Must be in the future.",
      },
      {
        displayName: "Notification Policies",
        name: "createform_b_notification_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "All Responded",
            value: "all_responded",
          },
          {
            name: "Daily Summary",
            value: "daily_summary",
          },
          {
            name: "Each Response",
            value: "each_response",
          },
        ],
        description:
          "Response notification policies. Use this array form when configuring multiple notification triggers; it does not include none.",
      },
      {
        displayName: "Notification Recipients",
        name: "createform_b_notification_recipients",
        type: "json",
        default: "{}",
        description:
          "Recipients to notify about responses, grouped by type. Used together with notification_policies.",
      },
      {
        displayName: "Submission Policies",
        name: "createform_b_submission_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Additional roles allowed to submit the form on behalf of the affected employee. self submission is always enabled and does not need to be specified.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "declineformresponse_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineformresponse"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form ID",
    name: "declineformresponse_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineformresponse"],
      },
    },
    description: "The ID of the custom form",
  },

  {
    displayName: "Response ID",
    name: "declineformresponse_p_response_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineformresponse"],
      },
    },
    description: "The ID of the form response to decline",
  },

  {
    displayName: "Reason",
    name: "declineformresponse_b_reason",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineformresponse"],
      },
    },
    description: "The reason the response is being declined",
  },

  {
    displayName: "Organisation ID",
    name: "deleteform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteform"],
      },
    },
    description: "The ID of the organisation the form belongs to",
  },

  {
    displayName: "Form ID",
    name: "deleteform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteform"],
      },
    },
    description:
      "The ID of the form to delete. Only draft and active forms that have no submitted responses can be deleted; completed and archived forms, or forms with responses, cannot.",
  },

  {
    displayName: "Organisation ID",
    name: "getform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getform"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form ID",
    name: "getform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getform"],
      },
    },
    description: "The ID of the custom form to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getformassignments_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformassignments"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form ID",
    name: "getformassignments_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformassignments"],
      },
    },
    description: "The ID of the form",
  },

  {
    displayName: "Filters",
    name: "filters_72",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformassignments"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getformassignments_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getformassignments_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Statuses",
        name: "getformassignments_q_statuses",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Completed",
            value: "completed",
          },
          {
            name: "Expired",
            value: "expired",
          },
          {
            name: "Pending",
            value: "pending",
          },
        ],
        description:
          "Filter assignments by completion status. Multiple values can be provided.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getformresponse_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformresponse"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form ID",
    name: "getformresponse_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformresponse"],
      },
    },
    description: "The ID of the custom form",
  },

  {
    displayName: "Response ID",
    name: "getformresponse_p_response_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformresponse"],
      },
    },
    description: "The ID of the form response to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getformresponses_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformresponses"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form ID",
    name: "getformresponses_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformresponses"],
      },
    },
    description: "The ID of the custom form",
  },

  {
    displayName: "Filters",
    name: "filters_73",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformresponses"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getformresponses_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Member ID",
        name: "getformresponses_q_member_id",
        type: "string",
        default: "",
        description:
          "Filter by the UUID of the member who submitted the response",
      },
      {
        displayName: "Page Index",
        name: "getformresponses_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Status",
        name: "getformresponses_q_status",
        type: "options",
        default: "submitted",
        options: [
          {
            name: "Approved",
            value: "approved",
          },
          {
            name: "Declined",
            value: "declined",
          },
          {
            name: "Pending",
            value: "pending",
          },
          {
            name: "Submitted",
            value: "submitted",
          },
        ],
        description: "Filter by approval status",
      },
      {
        displayName: "Submitted After",
        name: "getformresponses_q_submitted_after",
        type: "string",
        default: "",
        description: "Return responses submitted at or after this time",
      },
      {
        displayName: "Submitted Before",
        name: "getformresponses_q_submitted_before",
        type: "string",
        default: "",
        description: "Return responses submitted at or before this time",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getforms_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getforms"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_74",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getforms"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "getforms_q_category_id",
        type: "string",
        default: "",
        description: "Filter by category ID",
      },
      {
        displayName: "Form Type",
        name: "getforms_q_form_type",
        type: "options",
        default: "basic_form",
        options: [
          {
            name: "Basic Form",
            value: "basic_form",
          },
          {
            name: "Request Form",
            value: "request_form",
          },
        ],
        description: "Filter by form type",
      },
      {
        displayName: "Item Per Page",
        name: "getforms_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getforms_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Status",
        name: "getforms_q_status",
        type: "options",
        default: "draft",
        options: [
          {
            name: "Active",
            value: "active",
          },
          {
            name: "Archived",
            value: "archived",
          },
          {
            name: "Completed",
            value: "completed",
          },
          {
            name: "Draft",
            value: "draft",
          },
        ],
        description: "Filter by form status",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getmemberformresponses_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmemberformresponses"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Member ID",
    name: "getmemberformresponses_p_member_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmemberformresponses"],
      },
    },
    description: "The ID of the member",
  },

  {
    displayName: "Filters",
    name: "filters_75",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getmemberformresponses"],
      },
    },
    options: [
      {
        displayName: "Form Type",
        name: "getmemberformresponses_q_form_type",
        type: "options",
        default: "basic_form",
        options: [
          {
            name: "Basic Form",
            value: "basic_form",
          },
          {
            name: "Request Form",
            value: "request_form",
          },
        ],
        description: "Filter responses by the type of the form they belong to",
      },
      {
        displayName: "From Date",
        name: "getmemberformresponses_q_from_date",
        type: "string",
        default: "",
        description:
          "Return responses submitted on or after this date (YYYY-MM-DD)",
      },
      {
        displayName: "Item Per Page",
        name: "getmemberformresponses_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getmemberformresponses_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Sort",
        name: "getmemberformresponses_q_sort",
        type: "options",
        default: "created_at",
        options: [
          {
            name: "Created At",
            value: "created_at",
          },
          {
            name: "Created At (Descending)",
            value: "-created_at",
          },
          {
            name: "Form Name",
            value: "form_name",
          },
          {
            name: "Form Name (Descending)",
            value: "-form_name",
          },
          {
            name: "Status",
            value: "status",
          },
          {
            name: "Status (Descending)",
            value: "-status",
          },
        ],
        description:
          "Sort order for the results. Prefix with - for descending order.",
      },
      {
        displayName: "Statuses",
        name: "getmemberformresponses_q_statuses",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Approved",
            value: "approved",
          },
          {
            name: "Declined",
            value: "declined",
          },
          {
            name: "Pending",
            value: "pending",
          },
          {
            name: "Submitted",
            value: "submitted",
          },
        ],
        description:
          "Filter by approval statuses. Multiple values can be provided.",
      },
      {
        displayName: "To Date",
        name: "getmemberformresponses_q_to_date",
        type: "string",
        default: "",
        description:
          "Return responses submitted on or before this date (YYYY-MM-DD)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "publishform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishform"],
      },
    },
    description: "The ID of the organisation the form belongs to",
  },

  {
    displayName: "Form ID",
    name: "publishform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishform"],
      },
    },
    description:
      "The ID of the form to publish. The form must currently be in draft status.",
  },

  {
    displayName: "Access",
    name: "publishform_b_access",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishform"],
      },
    },
    description:
      "Who is granted access to the form. Must specify all_members: true, or at least one of employee_ids, contractor_ids, group_ids, work_location_ids.",
  },

  {
    displayName: "Assignees Notification Policy",
    name: "publishform_b_assignees_notification_policy",
    type: "options",
    required: true,
    default: "none",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishform"],
      },
    },
    options: [
      {
        name: "All",
        value: "all",
      },
      {
        name: "None",
        value: "none",
      },
      {
        name: "Specific",
        value: "specific",
      },
    ],
    description:
      "Who to notify that the form has been assigned to them. (Default: all).",
  },

  {
    displayName: "Additional Fields",
    name: "fields_76",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["publishform"],
      },
    },
    options: [
      {
        displayName: "Assignees Notification List",
        name: "publishform_b_assignees_notification_list",
        type: "json",
        default: "{}",
        description:
          "Who to notify when assignees_notification_policy is specific. Required in that case, and must be a subset of access.",
      },
      {
        displayName: "End Date",
        name: "publishform_b_end_date",
        type: "string",
        default: "",
        description:
          "The date access to the form ends, in YYYY-MM-DD format. Cannot be in the past.",
      },
      {
        displayName: "Notification Policies",
        name: "publishform_b_notification_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "All Responded",
            value: "all_responded",
          },
          {
            name: "Daily Summary",
            value: "daily_summary",
          },
          {
            name: "Each Response",
            value: "each_response",
          },
        ],
        description:
          "Submission notification routing policies, when to notify recipients of a form submission. Omit to leave any existing routing configuration unchanged, or pass [] to explicitly clear it.",
      },
      {
        displayName: "Notification Recipients",
        name: "publishform_b_notification_recipients",
        type: "json",
        default: "{}",
        description: "Who receives submission notifications",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateform_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateform"],
      },
    },
    description: "The ID of the organisation the form belongs to",
  },

  {
    displayName: "Form ID",
    name: "updateform_p_form_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateform"],
      },
    },
    description: "The ID of the form to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_77",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateform"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "updateform_b_category_id",
        type: "string",
        default: "",
        description:
          "The ID of the category to assign to this form. Must belong to the organisation.",
      },
      {
        displayName: "Description",
        name: "updateform_b_description",
        type: "string",
        default: "",
        description: "A description of the form",
      },
      {
        displayName: "Employee File View Policies",
        name: "updateform_b_employee_file_view_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Affected Employee",
            value: "affected_employee",
          },
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Who can view submitted responses for this form in the employee file. Pass an empty array to clear all policies.",
      },
      {
        displayName: "Name",
        name: "updateform_b_name",
        type: "string",
        default: "",
        description:
          "The name of the form. Must be unique within the organisation (max 255 characters).",
      },
      {
        displayName: "Notification Policies",
        name: "updateform_b_notification_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "All Responded",
            value: "all_responded",
          },
          {
            name: "Daily Summary",
            value: "daily_summary",
          },
          {
            name: "Each Response",
            value: "each_response",
          },
        ],
        description:
          "Response notification policies. Pass an empty array to disable response notifications.",
      },
      {
        displayName: "Notification Recipients",
        name: "updateform_b_notification_recipients",
        type: "json",
        default: "{}",
        description:
          "Recipients to notify about responses, grouped by type. Used together with notification_policies.",
      },
      {
        displayName: "Sections",
        name: "updateform_b_sections",
        type: "json",
        default: "{}",
        description:
          "The sections of the form. Draft forms only, returns 422 if the form is active, completed, or archived. When provided, replaces all existing sections entirely. At least one section is required. Omit this field to leave existing sections unchanged.",
      },
      {
        displayName: "Submission Policies",
        name: "updateform_b_submission_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Additional roles allowed to submit the form on behalf of the affected employee. self submission is always enabled and does not need to be specified. Pass an empty array to clear all additional policies.",
      },
    ],
  },
];
