import type { INodeProperties } from "n8n-workflow";

const resource = "publicHolidayCalendar";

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
        name: "Create Public Holiday Calendar",
        value: "createpublicholidaycalendar",
        action: "Create public holiday calendar",
      },
      {
        name: "Delete Public Holiday Calendar",
        value: "deletepublicholidaycalendar",
        action: "Delete public holiday calendar",
      },
      {
        name: "Get Public Holiday Calendar",
        value: "getpublicholidaycalendar",
        action: "Get public holiday calendar",
      },
      {
        name: "Get Public Holiday Calendar Templates",
        value: "getpublicholidaycalendartemplates",
        action: "Get public holiday calendar templates",
      },
      {
        name: "Get Public Holiday Calendars",
        value: "getpublicholidaycalendars",
        action: "Get public holiday calendars",
      },
      {
        name: "Update Public Holiday Calendar",
        value: "updatepublicholidaycalendar",
        action: "Update public holiday calendar",
      },
    ],
    default: "createpublicholidaycalendar",
  },

  {
    displayName: "Organisation ID",
    name: "createpublicholidaycalendar_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpublicholidaycalendar"],
      },
    },
    description: "The ID of the organisation (UUID)",
  },

  {
    displayName: "Name",
    name: "createpublicholidaycalendar_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpublicholidaycalendar"],
      },
    },
    description:
      "Name of the calendar. Must be unique among the calendars of the organisation for the same year.",
  },

  {
    displayName: "Work Location IDs",
    name: "createpublicholidaycalendar_b_work_location_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpublicholidaycalendar"],
      },
    },
    description:
      "IDs of the work locations (UUIDs) the calendar applies to. Cannot be empty.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_131",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createpublicholidaycalendar"],
      },
    },
    options: [
      {
        displayName: "Disabled Public Holiday IDs",
        name: "createpublicholidaycalendar_b_disabled_public_holiday_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of template public holidays (UUIDs) to disable in a standard calendar",
      },
      {
        displayName: "Exclude Part Time Employee",
        name: "createpublicholidaycalendar_b_exclude_part_time_employee",
        type: "boolean",
        default: false,
        description:
          "Whether part-time employees are excluded from the public holidays in this calendar",
      },
      {
        displayName: "Public Holidays",
        name: "createpublicholidaycalendar_b_public_holidays",
        type: "json",
        default: "{}",
        description: "Public holidays for a custom calendar",
      },
      {
        displayName: "Template ID",
        name: "createpublicholidaycalendar_b_template_id",
        type: "string",
        default: "",
        description:
          "Required for standard calendars. Must be one of the IDs returned by the Get Public Holiday Calendar Templates endpoint for the organisation's country.",
      },
      {
        displayName: "Type",
        name: "createpublicholidaycalendar_b_type",
        type: "options",
        default: "standard",
        options: [
          {
            name: "Custom",
            value: "custom",
          },
          {
            name: "Standard",
            value: "standard",
          },
        ],
        description:
          "Calendar type. Defaults to standard. A standard calendar is created from a template; a custom calendar has holidays supplied by you.",
      },
      {
        displayName: "Work Site IDs",
        name: "createpublicholidaycalendar_b_work_site_ids",
        type: "json",
        default: "[]",
        description: "IDs of the work sites (UUIDs) the calendar applies to",
      },
      {
        displayName: "Year",
        name: "createpublicholidaycalendar_b_year",
        type: "number",
        default: 0,
        description: "The year the calendar covers. Used for custom calendars.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletepublicholidaycalendar_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletepublicholidaycalendar"],
      },
    },
    description: "The ID of the organisation (UUID)",
  },

  {
    displayName: "Calendar ID",
    name: "deletepublicholidaycalendar_p_calendar_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletepublicholidaycalendar"],
      },
    },
    description: "The ID of the public holiday calendar to delete (UUID)",
  },

  {
    displayName: "Organisation ID",
    name: "getpublicholidaycalendar_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpublicholidaycalendar"],
      },
    },
    description: "The ID of the organisation (UUID)",
  },

  {
    displayName: "Calendar ID",
    name: "getpublicholidaycalendar_p_calendar_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpublicholidaycalendar"],
      },
    },
    description: "The ID of the public holiday calendar (UUID)",
  },

  {
    displayName: "Organisation ID",
    name: "getpublicholidaycalendartemplates_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpublicholidaycalendartemplates"],
      },
    },
    description: "The ID of the organisation (UUID)",
  },

  {
    displayName: "Filters",
    name: "filters_132",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpublicholidaycalendartemplates"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getpublicholidaycalendartemplates_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getpublicholidaycalendartemplates_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getpublicholidaycalendars_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpublicholidaycalendars"],
      },
    },
    description: "The ID of the organisation (UUID)",
  },

  {
    displayName: "Filters",
    name: "filters_133",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpublicholidaycalendars"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getpublicholidaycalendars_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getpublicholidaycalendars_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Year",
        name: "getpublicholidaycalendars_q_year",
        type: "number",
        default: 0,
        description: "Only return calendars for this year",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatepublicholidaycalendar_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepublicholidaycalendar"],
      },
    },
    description: "The ID of the organisation (UUID)",
  },

  {
    displayName: "Calendar ID",
    name: "updatepublicholidaycalendar_p_calendar_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepublicholidaycalendar"],
      },
    },
    description: "The ID of the public holiday calendar to update (UUID)",
  },

  {
    displayName: "Update Fields",
    name: "fields_134",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatepublicholidaycalendar"],
      },
    },
    options: [
      {
        displayName: "Disabled Public Holiday IDs",
        name: "updatepublicholidaycalendar_b_disabled_public_holiday_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of public holidays (UUIDs) to disable. A holiday cannot be in both enabled_public_holiday_ids and disabled_public_holiday_ids.",
      },
      {
        displayName: "Enabled Public Holiday IDs",
        name: "updatepublicholidaycalendar_b_enabled_public_holiday_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of public holidays (UUIDs) to enable. A holiday cannot be in both enabled_public_holiday_ids and disabled_public_holiday_ids.",
      },
      {
        displayName: "Exclude Part Time Employee",
        name: "updatepublicholidaycalendar_b_exclude_part_time_employee",
        type: "boolean",
        default: false,
        description:
          "Whether part-time employees are excluded from the public holidays in this calendar",
      },
      {
        displayName: "Name",
        name: "updatepublicholidaycalendar_b_name",
        type: "string",
        default: "",
        description:
          "New name of the calendar. Must be unique among the calendars of the organisation for the same year.",
      },
      {
        displayName: "Public Holidays",
        name: "updatepublicholidaycalendar_b_public_holidays",
        type: "json",
        default: "{}",
        description:
          "Holidays to add, change or remove. Only allowed on a custom calendar.",
      },
      {
        displayName: "Work Location IDs",
        name: "updatepublicholidaycalendar_b_work_location_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of the work locations (UUIDs) the calendar applies to. Cannot be empty.",
      },
      {
        displayName: "Work Site IDs",
        name: "updatepublicholidaycalendar_b_work_site_ids",
        type: "json",
        default: "[]",
        description: "IDs of the work sites (UUIDs) the calendar applies to",
      },
    ],
  },
];
