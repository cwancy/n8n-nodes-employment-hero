import type { INodeProperties } from "n8n-workflow";

const resource = "leaveRequest";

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
        name: "Approve Leave Request",
        value: "approveleaverequest",
        action: "Approve leave request",
      },
      {
        name: "Create Leave Request",
        value: "createleaverequest",
        action: "Create leave request",
      },
      {
        name: "Decline Leave Request",
        value: "declineleaverequest",
        action: "Decline leave request",
      },
      {
        name: "Delete Leave Request",
        value: "deleteleaverequest",
        action: "Delete leave request",
      },
      {
        name: "Get Employee Leave Requests",
        value: "getemployeeleaverequests",
        action: "Get employee leave requests",
      },
      {
        name: "Get Leave Request",
        value: "getleaverequest",
        action: "Get leave request",
      },
      {
        name: "Get Leave Requests",
        value: "getleaverequests",
        action: "Get leave requests",
      },
      {
        name: "Update Leave Request",
        value: "updateleaverequest",
        action: "Update leave request",
      },
      {
        name: "Upload Leave Request Files",
        value: "uploadleaverequestfiles",
        action: "Upload leave request files",
      },
    ],
    default: "approveleaverequest",
  },

  {
    displayName: "Organisation ID",
    name: "approveleaverequest_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveleaverequest"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "approveleaverequest_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveleaverequest"],
      },
    },
    description: "The ID of the employee who owns the leave request",
  },

  {
    displayName: "Leave Request ID",
    name: "approveleaverequest_p_leave_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["approveleaverequest"],
      },
    },
    description: "The ID of the leave request to approve",
  },

  {
    displayName: "Organisation ID",
    name: "createleaverequest_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createleaverequest"],
      },
    },
    description: "The ID of the organisation to create the leave request",
  },

  {
    displayName: "Employee ID",
    name: "createleaverequest_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createleaverequest"],
      },
    },
    description: "The ID of the employee to create the leave request for",
  },

  {
    displayName: "Leave Category ID",
    name: "createleaverequest_b_leave_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createleaverequest"],
      },
    },
    description: "The category ID of the leave request",
  },

  {
    displayName: "Start Date",
    name: "createleaverequest_b_start_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createleaverequest"],
      },
    },
    description: "The start date of the leave request (YYYY-MM-DD format)",
  },

  {
    displayName: "End Date",
    name: "createleaverequest_b_end_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createleaverequest"],
      },
    },
    description: "The end date of the leave request (YYYY-MM-DD format)",
  },

  {
    displayName: "Additional Fields",
    name: "fields_107",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createleaverequest"],
      },
    },
    options: [
      {
        displayName: "Comment",
        name: "createleaverequest_b_comment",
        type: "string",
        default: "",
        description: "The comment for the leave request",
      },
      {
        displayName: "File Upload IDs",
        name: "createleaverequest_b_file_upload_ids",
        type: "json",
        default: "[]",
        description:
          "An array of file IDs obtained from the Upload Leave Request Files endpoint. Maximum 10 files per leave request.",
      },
      {
        displayName: "Hours Per Day",
        name: "createleaverequest_b_hours_per_day",
        type: "json",
        default: "{}",
        description:
          "Array of objects specifying custom hours for specific dates",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "declineleaverequest_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineleaverequest"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "declineleaverequest_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineleaverequest"],
      },
    },
    description: "The ID of the employee who owns the leave request",
  },

  {
    displayName: "Leave Request ID",
    name: "declineleaverequest_p_leave_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineleaverequest"],
      },
    },
    description: "The ID of the leave request to decline",
  },

  {
    displayName: "Additional Fields",
    name: "fields_108",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["declineleaverequest"],
      },
    },
    options: [
      {
        displayName: "Reason",
        name: "declineleaverequest_b_reason",
        type: "string",
        default: "",
        description: "Optional reason for declining the leave request",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteleaverequest_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteleaverequest"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "deleteleaverequest_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteleaverequest"],
      },
    },
    description: "The ID of the employee whose leave request is being deleted",
  },

  {
    displayName: "Leave Request ID",
    name: "deleteleaverequest_p_leave_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteleaverequest"],
      },
    },
    description: "The ID of the leave request to permanently delete",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeeleaverequests_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeeleaverequests"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getemployeeleaverequests_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeeleaverequests"],
      },
    },
    description: "The ID of the employee whose leave requests to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_109",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeeleaverequests"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getemployeeleaverequests_q_end_date",
        type: "string",
        default: "",
        description: "The end date of the leave request (YYYY-MM-DD format)",
      },
      {
        displayName: "Item Per Page",
        name: "getemployeeleaverequests_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Leave Category ID",
        name: "getemployeeleaverequests_q_leave_category_id",
        type: "string",
        default: "",
        description: "The leave category of the leave requests",
      },
      {
        displayName: "Page Index",
        name: "getemployeeleaverequests_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "getemployeeleaverequests_q_start_date",
        type: "string",
        default: "",
        description: "The start date of the leave request (YYYY-MM-DD format)",
      },
      {
        displayName: "Statuses",
        name: "getemployeeleaverequests_q_statuses",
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
        ],
        description:
          "The status of the leave requests. Multiple values can be provided.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getleaverequest_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleaverequest"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "ID",
    name: "getleaverequest_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleaverequest"],
      },
    },
    description: "The ID of the leave request to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getleaverequests_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleaverequests"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_110",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleaverequests"],
      },
    },
    options: [
      {
        displayName: "Employee IDs",
        name: "getleaverequests_q_employee_ids",
        type: "json",
        default: "[]",
        description:
          "Only return leave requests for these employees. Up to 100 IDs; more than 100 returns 422. IDs that do not match any employee return no results.",
      },
      {
        displayName: "End Date",
        name: "getleaverequests_q_end_date",
        type: "string",
        default: "",
        description: "The end date of the leave request (YYYY-MM-DD format)",
      },
      {
        displayName: "Item Per Page",
        name: "getleaverequests_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Leave Category ID",
        name: "getleaverequests_q_leave_category_id",
        type: "string",
        default: "",
        description:
          "The leave category of the leave requests. Returns no results for a sensitive leave category the caller cannot view (the caller's own requests are still returned), and requests recorded against a payroll pay category never match.",
      },
      {
        displayName: "Leave Category IDs",
        name: "getleaverequests_q_leave_category_ids",
        type: "json",
        default: "[]",
        description:
          "Only return leave requests in these leave categories. Up to 100 IDs; more than 100 returns 422. Sensitive leave categories the caller cannot view, and IDs that do not match any category, return no results.",
      },
      {
        displayName: "Page Index",
        name: "getleaverequests_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Processed",
        name: "getleaverequests_q_processed",
        type: "boolean",
        default: false,
        description:
          "Whether to only return leave requests processed through payroll (true) or not yet processed (false). Partially processed leave requests are not processed and are returned with false.",
      },
      {
        displayName: "Start Date",
        name: "getleaverequests_q_start_date",
        type: "string",
        default: "",
        description: "The start date of the leave request (YYYY-MM-DD format)",
      },
      {
        displayName: "Statuses",
        name: "getleaverequests_q_statuses",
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
        ],
        description:
          "The status of the leave requests. Multiple values can be provided, up to a maximum of 100. Providing more than 100 returns 422.",
      },
      {
        displayName: "Submitted From",
        name: "getleaverequests_q_submitted_from",
        type: "string",
        default: "",
        description:
          "Only return leave requests submitted on or after this date, inclusive (YYYY-MM-DD format). Matches on created_at. Must not be later than submitted_to, or the request returns 422.",
      },
      {
        displayName: "Submitted To",
        name: "getleaverequests_q_submitted_to",
        type: "string",
        default: "",
        description:
          "Only return leave requests submitted on or before this date, inclusive (YYYY-MM-DD format). Matches on created_at. Must not be earlier than submitted_from, or the request returns 422.",
      },
      {
        displayName: "Updated Since",
        name: "getleaverequests_q_updated_since",
        type: "string",
        default: "",
        description:
          "Only return leave requests updated strictly after this time. Matches on updated_at. Use an ISO 8601 datetime, for example 2024-01-01T00:00:00Z. An invalid value returns 422.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateleaverequest_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleaverequest"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateleaverequest_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleaverequest"],
      },
    },
    description: "The ID of the employee whose leave request is being updated",
  },

  {
    displayName: "Leave Request ID",
    name: "updateleaverequest_p_leave_request_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleaverequest"],
      },
    },
    description: "The ID of the leave request to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_111",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleaverequest"],
      },
    },
    options: [
      {
        displayName: "Comment",
        name: "updateleaverequest_b_comment",
        type: "string",
        default: "",
        description:
          "A comment or note for the leave request. Omit to keep the existing comment.",
      },
      {
        displayName: "End Date",
        name: "updateleaverequest_b_end_date",
        type: "string",
        default: "",
        description:
          "The end date of the leave request in YYYY-MM-DD format. Omit to keep the existing value.",
      },
      {
        displayName: "File Upload IDs",
        name: "updateleaverequest_b_file_upload_ids",
        type: "json",
        default: "[]",
        description:
          "An array of file IDs obtained from the Upload Leave Request Files endpoint. Replaces all existing attachments. Pass an empty array to remove all attachments. Omit to keep the existing attachments. Maximum 10 files per leave request.",
      },
      {
        displayName: "Hours Per Day",
        name: "updateleaverequest_b_hours_per_day",
        type: "json",
        default: "{}",
        description:
          "Array of objects specifying custom hours for specific dates. Omit to keep the existing hours per day configuration.",
      },
      {
        displayName: "Leave Category ID",
        name: "updateleaverequest_b_leave_category_id",
        type: "string",
        default: "",
        description:
          "The UUID of the leave category. Omit to keep the existing category.",
      },
      {
        displayName: "Start Date",
        name: "updateleaverequest_b_start_date",
        type: "string",
        default: "",
        description:
          "The start date of the leave request in YYYY-MM-DD format. Omit to keep the existing value.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadleaverequestfiles_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadleaverequestfiles"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "uploadleaverequestfiles_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadleaverequestfiles"],
      },
    },
    description: "The ID of the employee to upload files for",
  },

  {
    displayName: "Files",
    name: "uploadleaverequestfiles_b_files",
    type: "fixedCollection",
    typeOptions: {
      multipleValues: true,
    },
    placeholder: "Add File",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadleaverequestfiles"],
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
      "Files to upload via multipart/form-data. Note: Maximum 3 files per request, each up to 10 MB. Allowed formats: PDF, JPG, JPEG, PNG, DOCX.",
  },
];
