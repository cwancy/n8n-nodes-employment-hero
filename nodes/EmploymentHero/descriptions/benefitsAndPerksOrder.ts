import type { INodeProperties } from "n8n-workflow";

const resource = "benefitsAndPerksOrder";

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
        name: "Get Order",
        value: "getorder",
        action: "Get order",
      },
      {
        name: "Get Orders",
        value: "getorders",
        action: "Get orders",
      },
    ],
    default: "getorder",
  },

  {
    displayName: "Organisation ID",
    name: "getorder_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorder"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "getorder_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorder"],
      },
    },
    description:
      "The ID of the signed-in employee. Must be the employee making the request.",
  },

  {
    displayName: "Order ID",
    name: "getorder_p_order_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorder"],
      },
    },
    description:
      "The ID of the order to retrieve. Must be one of the signed-in employee's own orders.",
  },

  {
    displayName: "Organisation ID",
    name: "getorders_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorders"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "getorders_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorders"],
      },
    },
    description:
      "The ID of the signed-in employee. Must be the employee making the request.",
  },

  {
    displayName: "Filters",
    name: "filters_16",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorders"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getorders_q_end_date",
        type: "string",
        default: "",
        description:
          "Only return orders placed on or before this date (YYYY-MM-DD). Must be sent together with start_date.",
      },
      {
        displayName: "Item Per Page",
        name: "getorders_q_item_per_page",
        type: "number",
        default: 0,
        description:
          "Number of items per page (1,100). Values above 100 are capped at 100. (Default: 20, Min: 1, Max: 100).",
      },
      {
        displayName: "Page Index",
        name: "getorders_q_page_index",
        type: "number",
        default: 0,
        description:
          "Page number (must be a positive integer). (Default: 1, Min: 1).",
      },
      {
        displayName: "Search By Order ID",
        name: "getorders_q_search_by_order_id",
        type: "string",
        default: "",
        description:
          "Only return the order with this order number, as shown on the Order history page",
      },
      {
        displayName: "Search By Order Item ID",
        name: "getorders_q_search_by_order_item_id",
        type: "string",
        default: "",
        description:
          "Only return orders that contain the item with this order item number, as shown on the Order history page",
      },
      {
        displayName: "Start Date",
        name: "getorders_q_start_date",
        type: "string",
        default: "",
        description:
          "Only return orders placed on or after this date (YYYY-MM-DD). Must be sent together with end_date.",
      },
      {
        displayName: "Status",
        name: "getorders_q_status",
        type: "string",
        default: "",
        description:
          "Only return orders with this status. Send the parameter as a list (status[]=fulfilled&status[]=processing) to match several statuses. See the status field in the response for the possible values.",
      },
    ],
  },
];
