import type { INodeProperties } from "n8n-workflow";

const resource = "performanceReview";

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
        name: "Create Performance Review",
        value: "createperformancereview",
        action: "Create performance review",
      },
      {
        name: "Delete Performance Review",
        value: "deleteperformancereview",
        action: "Delete performance review",
      },
      {
        name: "Get Performance Review",
        value: "getperformancereview",
        action: "Get performance review",
      },
      {
        name: "Get Performance Review Participant Results",
        value: "getperformancereviewparticipantresults",
        action: "Get performance review participant results",
      },
      {
        name: "List Performance Review Participants",
        value: "listperformancereviewparticipants",
        action: "List performance review participants",
      },
      {
        name: "List Performance Reviews",
        value: "listperformancereviews",
        action: "List performance reviews",
      },
      {
        name: "Update Performance Review",
        value: "updateperformancereview",
        action: "Update performance review",
      },
      {
        name: "Upload Performance Review File",
        value: "uploadperformancereviewfile",
        action: "Upload performance review file",
      },
    ],
    default: "createperformancereview",
  },

  {
    displayName: "Organisation ID",
    name: "createperformancereview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createperformancereview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createperformancereview_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createperformancereview"],
      },
    },
    description: "The review title",
  },

  {
    displayName: "Review Template IDs",
    name: "createperformancereview_b_review_template_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createperformancereview"],
      },
    },
    description: "IDs of the review templates to use",
  },

  {
    displayName: "Additional Fields",
    name: "fields_118",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createperformancereview"],
      },
    },
    options: [
      {
        displayName: "Allowed Manager Roles",
        name: "createperformancereview_b_allowed_manager_roles",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Indirect Manager",
            value: "indirect_manager",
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
        description: "Manager roles allowed to view the review",
      },
      {
        displayName: "Description",
        name: "createperformancereview_b_description",
        type: "string",
        default: "",
        description: "The review description",
      },
      {
        displayName: "Employee End Date",
        name: "createperformancereview_b_employee_end_date",
        type: "string",
        default: "",
        description:
          "The employee review end date. Required for fixed date reviews. Note: Only used when fixed_date is true (fixed date reviews). When the employee review window closes.",
      },
      {
        displayName: "Employee Lock Out Date",
        name: "createperformancereview_b_employee_lock_out_date",
        type: "string",
        default: "",
        description:
          "The employee lock out date. Must be after the end date. Required for fixed date reviews. Note: Only used when fixed_date is true (fixed date reviews). After this date employees can no longer edit.",
      },
      {
        displayName: "Employee Lock Out Days",
        name: "createperformancereview_b_employee_lock_out_days",
        type: "number",
        default: 0,
        description:
          "Days after the period ends before employees are locked out. Note: Only used when fixed_date is false (continuous reviews). Relative equivalent of employee_lock_out_date: employees are locked out this many days after their period ends.",
      },
      {
        displayName: "Employee Period Days",
        name: "createperformancereview_b_employee_period_days",
        type: "number",
        default: 0,
        description:
          "Days in the employee review period. Note: Only used when fixed_date is false (continuous reviews). Together with employee_period_months, sets the length of each employee review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Employee Period Months",
        name: "createperformancereview_b_employee_period_months",
        type: "number",
        default: 0,
        description:
          "Months in the employee review period. Note: Only used when fixed_date is false (continuous reviews). Together with employee_period_days, sets the length of each employee review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Employee Response Visibility",
        name: "createperformancereview_b_employee_response_visibility",
        type: "options",
        default: "visibility_own_responses_only",
        options: [
          {
            name: "Visibility All Published Responses",
            value: "visibility_all_published_responses",
          },
          {
            name: "Visibility All Responses On Specific Date",
            value: "visibility_all_responses_on_specific_date",
          },
          {
            name: "Visibility Own Responses Only",
            value: "visibility_own_responses_only",
          },
        ],
        description:
          "What employees can see of review responses. visibility_all_responses_on_specific_date is only available for fixed date reviews and requires employee_responses_release_date.",
      },
      {
        displayName: "Employee Responses Release Date",
        name: "createperformancereview_b_employee_responses_release_date",
        type: "string",
        default: "",
        description:
          "Required when employee_response_visibility is visibility_all_responses_on_specific_date",
      },
      {
        displayName: "Employee Start Date",
        name: "createperformancereview_b_employee_start_date",
        type: "string",
        default: "",
        description:
          "The employee review start date. Required for fixed date reviews. Note: Only used when fixed_date is true (fixed date reviews). When employees can start their review.",
      },
      {
        displayName: "Exclude Pending Employees",
        name: "createperformancereview_b_exclude_pending_employees",
        type: "boolean",
        default: false,
        description: "Whether to exclude pending employees. Defaults to false.",
      },
      {
        displayName: "File IDs",
        name: "createperformancereview_b_file_ids",
        type: "json",
        default: "[]",
        description:
          "File handles returned by the file upload endpoint to attach to the review",
      },
      {
        displayName: "Fixed Date",
        name: "createperformancereview_b_fixed_date",
        type: "boolean",
        default: false,
        description:
          "Whether to create a fixed date review. Defaults to true and uses the date fields; false creates a continuous review using the period fields.",
      },
      {
        displayName: "Group IDs",
        name: "createperformancereview_b_group_ids",
        type: "json",
        default: "[]",
        description: "IDs of the teams whose members are included",
      },
      {
        displayName: "Location IDs",
        name: "createperformancereview_b_location_ids",
        type: "json",
        default: "[]",
        description: "IDs of the locations whose members are included",
      },
      {
        displayName: "Manager Lock Out Days",
        name: "createperformancereview_b_manager_lock_out_days",
        type: "number",
        default: 0,
        description:
          "Days after the period ends before managers are locked out. Note: Only used when fixed_date is false (continuous reviews). Relative equivalent of reviewer_lock_out_date: managers are locked out this many days after their period ends.",
      },
      {
        displayName: "Member IDs",
        name: "createperformancereview_b_member_ids",
        type: "json",
        default: "[]",
        description: "IDs of the employees to include",
      },
      {
        displayName: "Organisation Division IDs",
        name: "createperformancereview_b_organisation_division_ids",
        type: "json",
        default: "[]",
        description: "IDs of the divisions whose members are included",
      },
      {
        displayName: "Pre Launch Reminder Days",
        name: "createperformancereview_b_pre_launch_reminder_days",
        type: "number",
        default: 0,
        description:
          "Days before launch to send a reminder. Minimum 1. Note: Only used when fixed_date is true (fixed date reviews). Sets how far ahead of the start date the reminder is sent.",
      },
      {
        displayName: "Publish Draft Responses On Lock Out",
        name: "createperformancereview_b_publish_draft_responses_on_lock_out",
        type: "boolean",
        default: false,
        description:
          "Whether to publish draft responses when the review locks out",
      },
      {
        displayName: "Reviewer End Date",
        name: "createperformancereview_b_reviewer_end_date",
        type: "string",
        default: "",
        description:
          "The reviewer review end date. Required for fixed date reviews. Note: Only used when fixed_date is true (fixed date reviews). When the reviewer review window closes.",
      },
      {
        displayName: "Reviewer Lock Out Date",
        name: "createperformancereview_b_reviewer_lock_out_date",
        type: "string",
        default: "",
        description:
          "The reviewer lock out date. Must be after the end date. Required for fixed date reviews. Note: Only used when fixed_date is true (fixed date reviews). After this date reviewers can no longer edit.",
      },
      {
        displayName: "Reviewer Period Days",
        name: "createperformancereview_b_reviewer_period_days",
        type: "number",
        default: 0,
        description:
          "Days in the reviewer review period. Note: Only used when fixed_date is false (continuous reviews). Together with reviewer_period_months, sets the length of each reviewer review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Reviewer Period Months",
        name: "createperformancereview_b_reviewer_period_months",
        type: "number",
        default: 0,
        description:
          "Months in the reviewer review period. Note: Only used when fixed_date is false (continuous reviews). Together with reviewer_period_days, sets the length of each reviewer review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Reviewer Start Date",
        name: "createperformancereview_b_reviewer_start_date",
        type: "string",
        default: "",
        description:
          "The reviewer review start date. Required for fixed date reviews. Note: Only used when fixed_date is true (fixed date reviews). When reviewers can start their reviews.",
      },
      {
        displayName: "Reviewer Types",
        name: "createperformancereview_b_reviewer_types",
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
          "Reviewer types. Defaults to primary_manager when omitted. Note: Only used when fixed_date is true (fixed date reviews). Chooses which managers review each employee.",
      },
      {
        displayName: "Send Reminder Days",
        name: "createperformancereview_b_send_reminder_days",
        type: "number",
        default: 0,
        description:
          "Days before the period ends to send reminders. Note: Only used when fixed_date is false (continuous reviews). Reminders go out this many days before each period ends. Only applied when continuous review grace periods are enabled for the organisation.",
      },
      {
        displayName: "Send Reminders At",
        name: "createperformancereview_b_send_reminders_at",
        type: "string",
        default: "",
        description:
          "The date reminders are sent. Note: Only used when fixed_date is true (fixed date reviews). Sets one fixed calendar date for reminders.",
      },
      {
        displayName: "Use Overall Score",
        name: "createperformancereview_b_use_overall_score",
        type: "boolean",
        default: false,
        description: "Whether to use an overall score",
      },
      {
        displayName: "Use Weighted Questions",
        name: "createperformancereview_b_use_weighted_questions",
        type: "boolean",
        default: false,
        description:
          "Whether to use weighted questions. Requires use_overall_score to be true.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteperformancereview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteperformancereview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Performance Review ID",
    name: "deleteperformancereview_p_performance_review_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteperformancereview"],
      },
    },
    description: "The ID of the review period",
  },

  {
    displayName: "Organisation ID",
    name: "getperformancereview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getperformancereview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Performance Review ID",
    name: "getperformancereview_p_performance_review_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getperformancereview"],
      },
    },
    description: "The ID of the review period",
  },

  {
    displayName: "Organisation ID",
    name: "getperformancereviewparticipantresults_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getperformancereviewparticipantresults"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Performance Review ID",
    name: "getperformancereviewparticipantresults_p_performance_review_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getperformancereviewparticipantresults"],
      },
    },
    description: "The ID of the review period",
  },

  {
    displayName: "Employee ID",
    name: "getperformancereviewparticipantresults_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getperformancereviewparticipantresults"],
      },
    },
    description:
      "The ID of the employee being reviewed. Use the employee_id returned by the participants endpoint.",
  },

  {
    displayName: "Organisation ID",
    name: "listperformancereviewparticipants_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listperformancereviewparticipants"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Performance Review ID",
    name: "listperformancereviewparticipants_p_performance_review_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listperformancereviewparticipants"],
      },
    },
    description: "The ID of the review period",
  },

  {
    displayName: "Filters",
    name: "filters_119",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listperformancereviewparticipants"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "listperformancereviewparticipants_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "listperformancereviewparticipants_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "listperformancereviews_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listperformancereviews"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_120",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listperformancereviews"],
      },
    },
    options: [
      {
        displayName: "Archived",
        name: "listperformancereviews_q_archived",
        type: "boolean",
        default: false,
        description:
          "Whether to filter by archived status. Omit to return both archived and active review periods.",
      },
      {
        displayName: "Item Per Page",
        name: "listperformancereviews_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "listperformancereviews_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateperformancereview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateperformancereview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Performance Review ID",
    name: "updateperformancereview_p_performance_review_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateperformancereview"],
      },
    },
    description: "The ID of the review period",
  },

  {
    displayName: "Update Fields",
    name: "fields_121",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateperformancereview"],
      },
    },
    options: [
      {
        displayName: "Allowed Manager Roles",
        name: "updateperformancereview_b_allowed_manager_roles",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Indirect Manager",
            value: "indirect_manager",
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
        description: "Manager roles allowed to view the review",
      },
      {
        displayName: "Archived",
        name: "updateperformancereview_b_archived",
        type: "boolean",
        default: false,
        description: "Whether to archive the review period",
      },
      {
        displayName: "Description",
        name: "updateperformancereview_b_description",
        type: "string",
        default: "",
        description: "The review description",
      },
      {
        displayName: "Employee End Date",
        name: "updateperformancereview_b_employee_end_date",
        type: "string",
        default: "",
        description:
          "The employee review end date. Note: Only used when fixed_date is true (fixed date reviews). When the employee review window closes.",
      },
      {
        displayName: "Employee Lock Out Date",
        name: "updateperformancereview_b_employee_lock_out_date",
        type: "string",
        default: "",
        description:
          "The employee lock out date. Must be after the end date. Note: Only used when fixed_date is true (fixed date reviews). After this date employees can no longer edit.",
      },
      {
        displayName: "Employee Lock Out Days",
        name: "updateperformancereview_b_employee_lock_out_days",
        type: "number",
        default: 0,
        description:
          "Days after the period ends before employees are locked out. Note: Only used when fixed_date is false (continuous reviews). Relative equivalent of employee_lock_out_date: employees are locked out this many days after their period ends.",
      },
      {
        displayName: "Employee Period Days",
        name: "updateperformancereview_b_employee_period_days",
        type: "number",
        default: 0,
        description:
          "Days in the employee review period. Note: Only used when fixed_date is false (continuous reviews). Together with employee_period_months, sets the length of each employee review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Employee Period Months",
        name: "updateperformancereview_b_employee_period_months",
        type: "number",
        default: 0,
        description:
          "Months in the employee review period. Note: Only used when fixed_date is false (continuous reviews). Together with employee_period_days, sets the length of each employee review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Employee Response Visibility",
        name: "updateperformancereview_b_employee_response_visibility",
        type: "options",
        default: "visibility_own_responses_only",
        options: [
          {
            name: "Visibility All Published Responses",
            value: "visibility_all_published_responses",
          },
          {
            name: "Visibility All Responses On Specific Date",
            value: "visibility_all_responses_on_specific_date",
          },
          {
            name: "Visibility Own Responses Only",
            value: "visibility_own_responses_only",
          },
        ],
        description:
          "What employees can see of review responses. visibility_all_responses_on_specific_date is only available for fixed date reviews and requires employee_responses_release_date.",
      },
      {
        displayName: "Employee Responses Release Date",
        name: "updateperformancereview_b_employee_responses_release_date",
        type: "string",
        default: "",
        description:
          "Required when employee_response_visibility is visibility_all_responses_on_specific_date",
      },
      {
        displayName: "Employee Start Date",
        name: "updateperformancereview_b_employee_start_date",
        type: "string",
        default: "",
        description:
          "The employee review start date. Note: Only used when fixed_date is true (fixed date reviews). When employees can start their review.",
      },
      {
        displayName: "File IDs",
        name: "updateperformancereview_b_file_ids",
        type: "json",
        default: "[]",
        description:
          "File handles returned by the file upload endpoint to attach to the review",
      },
      {
        displayName: "Manager Lock Out Days",
        name: "updateperformancereview_b_manager_lock_out_days",
        type: "number",
        default: 0,
        description:
          "Days after the period ends before managers are locked out. Note: Only used when fixed_date is false (continuous reviews). Relative equivalent of reviewer_lock_out_date: managers are locked out this many days after their period ends.",
      },
      {
        displayName: "Name",
        name: "updateperformancereview_b_name",
        type: "string",
        default: "",
        description: "The review title",
      },
      {
        displayName: "Pre Launch Reminder Days",
        name: "updateperformancereview_b_pre_launch_reminder_days",
        type: "number",
        default: 0,
        description:
          "Days before launch to send a reminder. Minimum 1. Note: Only used when fixed_date is true (fixed date reviews). Sets how far ahead of the start date the reminder is sent.",
      },
      {
        displayName: "Publish Draft Responses On Lock Out",
        name: "updateperformancereview_b_publish_draft_responses_on_lock_out",
        type: "boolean",
        default: false,
        description:
          "Whether to publish draft responses when the review locks out",
      },
      {
        displayName: "Review Template IDs",
        name: "updateperformancereview_b_review_template_ids",
        type: "json",
        default: "[]",
        description: "IDs of the review templates to use",
      },
      {
        displayName: "Reviewer End Date",
        name: "updateperformancereview_b_reviewer_end_date",
        type: "string",
        default: "",
        description:
          "The reviewer review end date. Note: Only used when fixed_date is true (fixed date reviews). When the reviewer review window closes.",
      },
      {
        displayName: "Reviewer Lock Out Date",
        name: "updateperformancereview_b_reviewer_lock_out_date",
        type: "string",
        default: "",
        description:
          "The reviewer lock out date. Must be after the end date. Note: Only used when fixed_date is true (fixed date reviews). After this date reviewers can no longer edit.",
      },
      {
        displayName: "Reviewer Period Days",
        name: "updateperformancereview_b_reviewer_period_days",
        type: "number",
        default: 0,
        description:
          "Days in the reviewer review period. Note: Only used when fixed_date is false (continuous reviews). Together with reviewer_period_months, sets the length of each reviewer review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Reviewer Period Months",
        name: "updateperformancereview_b_reviewer_period_months",
        type: "number",
        default: 0,
        description:
          "Months in the reviewer review period. Note: Only used when fixed_date is false (continuous reviews). Together with reviewer_period_days, sets the length of each reviewer review. Omitted values default to 0, and months and days cannot both be 0.",
      },
      {
        displayName: "Reviewer Start Date",
        name: "updateperformancereview_b_reviewer_start_date",
        type: "string",
        default: "",
        description:
          "The reviewer review start date. Note: Only used when fixed_date is true (fixed date reviews). When reviewers can start their reviews.",
      },
      {
        displayName: "Reviewer Types",
        name: "updateperformancereview_b_reviewer_types",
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
          "Reviewer types. Defaults to primary_manager when omitted. Note: Only used when fixed_date is true (fixed date reviews). Chooses which managers review each employee.",
      },
      {
        displayName: "Send Reminder Days",
        name: "updateperformancereview_b_send_reminder_days",
        type: "number",
        default: 0,
        description:
          "Days before the period ends to send reminders. Note: Only used when fixed_date is false (continuous reviews). Reminders go out this many days before each period ends. Only applied when continuous review grace periods are enabled for the organisation.",
      },
      {
        displayName: "Send Reminders At",
        name: "updateperformancereview_b_send_reminders_at",
        type: "string",
        default: "",
        description:
          "The date reminders are sent. Note: Only used when fixed_date is true (fixed date reviews). Sets one fixed calendar date for reminders.",
      },
      {
        displayName: "Use Overall Score",
        name: "updateperformancereview_b_use_overall_score",
        type: "boolean",
        default: false,
        description: "Whether to use an overall score",
      },
      {
        displayName: "Use Weighted Questions",
        name: "updateperformancereview_b_use_weighted_questions",
        type: "boolean",
        default: false,
        description:
          "Whether to use weighted questions. Requires use_overall_score to be true.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadperformancereviewfile_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadperformancereviewfile"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "File",
    name: "uploadperformancereviewfile_b_file",
    type: "string",
    required: true,
    default: "data",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadperformancereviewfile"],
      },
    },
    description:
      "The file to upload via multipart/form-data. Maximum 10 MB. Accepted formats: JPG, JPEG, PNG, PDF, DOC, DOCX.",
  },
];
