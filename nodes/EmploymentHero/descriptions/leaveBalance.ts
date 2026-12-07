import type { INodeProperties } from "n8n-workflow";

const resource = "leaveBalance";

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
        name: "Bulk Update Leave Balances",
        value: "bulkupdateleavebalances",
        action: "Bulk update leave balances",
      },
      {
        name: "Get Leave Balances",
        value: "getleavebalances",
        action: "Get leave balances",
      },
      {
        name: "Update Leave Balance",
        value: "updateleavebalance",
        action: "Update leave balance",
      },
    ],
    default: "bulkupdateleavebalances",
  },

  {
    displayName: "Organisation ID",
    name: "bulkupdateleavebalances_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkupdateleavebalances"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Updates",
    name: "bulkupdateleavebalances_b_updates",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkupdateleavebalances"],
      },
    },
    description:
      "List of leave balance updates to apply. Maximum 30 items per request.",
  },

  {
    displayName: "Organisation ID",
    name: "getleavebalances_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleavebalances"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getleavebalances_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleavebalances"],
      },
    },
    description: "The ID of the employee whose leave balances to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_105",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getleavebalances"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getleavebalances_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Leave Category IDs",
        name: "getleavebalances_q_leave_category_ids",
        type: "json",
        default: "[]",
        description:
          "Only return leave balances in these leave categories. Up to 100 IDs; more than 100 returns 422.",
      },
      {
        displayName: "Page Index",
        name: "getleavebalances_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateleavebalance_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleavebalance"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateleavebalance_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleavebalance"],
      },
    },
    description: "The ID of the employee whose leave balance to update",
  },

  {
    displayName: "ID",
    name: "updateleavebalance_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleavebalance"],
      },
    },
    description: "The ID of the leave balance to update",
  },

  {
    displayName: "Accrued Amount",
    name: "updateleavebalance_b_accrued_amount",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleavebalance"],
      },
    },
    description: "The new accrued leave balance amount to set",
  },

  {
    displayName: "Reason",
    name: "updateleavebalance_b_reason",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateleavebalance"],
      },
    },
    description: "The reason for this adjustment (used for audit trail)",
  },
];
