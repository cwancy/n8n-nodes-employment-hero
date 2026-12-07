import type { INodeProperties } from "n8n-workflow";

const resource = "clockEvent";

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
        name: "Clock In",
        value: "clockin",
        action: "Clock in",
      },
      {
        name: "Clock Out",
        value: "clockout",
        action: "Clock out",
      },
    ],
    default: "clockin",
  },

  {
    displayName: "Organisation ID",
    name: "clockin_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["clockin"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "clockin_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["clockin"],
      },
    },
    description: "The ID of the employee to clock in",
  },

  {
    displayName: "Additional Fields",
    name: "fields_21",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["clockin"],
      },
    },
    options: [
      {
        displayName: "Device Timezone",
        name: "clockin_b_device_timezone",
        type: "string",
        default: "",
        description:
          'IANA timezone name of the employee device (e.g. "Australia/Sydney"). When provided, improves accuracy of overlap checks and automatic shift linking for employees in non-UTC timezones.',
      },
      {
        displayName: "Note",
        name: "clockin_b_note",
        type: "string",
        default: "",
        description: "An optional note to attach to the clock-in event",
      },
      {
        displayName: "Shift Details",
        name: "clockin_b_shift_details",
        type: "json",
        default: "{}",
        description:
          "Optional details to link the clock-in to a rostered shift or position",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "clockout_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["clockout"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "clockout_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["clockout"],
      },
    },
    description: "The ID of the employee to clock out",
  },

  {
    displayName: "Additional Fields",
    name: "fields_22",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["clockout"],
      },
    },
    options: [
      {
        displayName: "Device Timezone",
        name: "clockout_b_device_timezone",
        type: "string",
        default: "",
        description:
          'IANA timezone name of the employee device (e.g. "Australia/Sydney"). Used to ensure note timestamps are recorded in the correct local time.',
      },
      {
        displayName: "Note",
        name: "clockout_b_note",
        type: "string",
        default: "",
        description: "An optional note to attach to the clock-out event",
      },
    ],
  },
];
