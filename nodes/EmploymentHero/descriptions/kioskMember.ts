import type { INodeProperties } from "n8n-workflow";

const resource = "kioskMember";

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
        name: "Bulk Grant Kiosk Access",
        value: "bulkgrantkioskaccess",
        action: "Bulk grant kiosk access",
      },
      {
        name: "Bulk Revoke Kiosk Access",
        value: "bulkrevokekioskaccess",
        action: "Bulk revoke kiosk access",
      },
      {
        name: "Get Kiosk Members",
        value: "getkioskmembers",
        action: "Get kiosk members",
      },
    ],
    default: "bulkgrantkioskaccess",
  },

  {
    displayName: "Organisation ID",
    name: "bulkgrantkioskaccess_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkgrantkioskaccess"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Member IDs",
    name: "bulkgrantkioskaccess_b_member_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkgrantkioskaccess"],
      },
    },
    description: "IDs of the members to grant Kiosk access to",
  },

  {
    displayName: "Organisation ID",
    name: "bulkrevokekioskaccess_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkrevokekioskaccess"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Member IDs",
    name: "bulkrevokekioskaccess_b_member_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkrevokekioskaccess"],
      },
    },
    description:
      "IDs of members to revoke Hero Time Clock access from. Maximum 50 members per request.",
  },

  {
    displayName: "Update Fields",
    name: "fields_99",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkrevokekioskaccess"],
      },
    },
    options: [
      {
        displayName: "Notify Members",
        name: "bulkrevokekioskaccess_b_notify_members",
        type: "boolean",
        default: false,
        description:
          "Whether to send email notifications to affected members after revoking access (Default: false)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getkioskmembers_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getkioskmembers"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_100",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getkioskmembers"],
      },
    },
    options: [
      {
        displayName: "Cost Centre UUIDs",
        name: "getkioskmembers_q_cost_centre_uuids",
        type: "json",
        default: "[]",
        description:
          "Filter by cost centre UUIDs. Applicable for organisations without advanced rostering.",
      },
      {
        displayName: "Item Per Page",
        name: "getkioskmembers_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Kiosk Access Statuses",
        name: "getkioskmembers_q_kiosk_access_statuses",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Awaiting Passcode",
            value: "awaiting_passcode",
          },
          {
            name: "Disabled",
            value: "disabled",
          },
          {
            name: "Enabled",
            value: "enabled",
          },
        ],
        description: "Filter by Hero Time Clock access status",
      },
      {
        displayName: "Page Index",
        name: "getkioskmembers_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Sort",
        name: "getkioskmembers_q_sort",
        type: "options",
        default: "name",
        options: [
          {
            name: "Kiosk Access Status",
            value: "kiosk_access_status",
          },
          {
            name: "Kiosk Access Status (Descending)",
            value: "-kiosk_access_status",
          },
          {
            name: "Name",
            value: "name",
          },
          {
            name: "Name (Descending)",
            value: "-name",
          },
        ],
        description:
          "Sort order for the results. Prefix with - for descending order.",
      },
      {
        displayName: "Work Site UUIDs",
        name: "getkioskmembers_q_work_site_uuids",
        type: "json",
        default: "[]",
        description:
          "Filter by work site UUIDs. Applicable for organisations with advanced rostering.",
      },
    ],
  },
];
