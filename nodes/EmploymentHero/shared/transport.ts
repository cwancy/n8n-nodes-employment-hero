import type {
  IDataObject,
  IExecuteFunctions,
  IHttpRequestMethods,
} from "n8n-workflow";
import { NodeOperationError } from "n8n-workflow";
import type { EmploymentHeroOperationSpec } from "./types";

const BASE_URL = "https://api.employmenthero.com/api";

const NON_ALPHANUMERIC = /[^A-Za-z0-9]+/g;

function parameterName(
  operation: string,
  section: string,
  apiName: string,
): string {
  const cleaned = apiName
    .replace(NON_ALPHANUMERIC, "_")
    .replace(/^_+|_+$/g, "");

  return `${operation}_${section}_${cleaned}`;
}

function parseJson(
  context: IExecuteFunctions,
  value: unknown,
  label: string,
  itemIndex: number,
): unknown {
  if (typeof value !== "string") {
    return value;
  }

  const text = value.trim();

  if (text === "") {
    return undefined;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new NodeOperationError(
      context.getNode(),
      `${label} is not valid JSON.`,
      { itemIndex },
    );
  }
}

function buildQuery(
  context: IExecuteFunctions,
  operation: string,
  spec: EmploymentHeroOperationSpec,
  itemIndex: number,
): IDataObject {
  const query: IDataObject = {};

  if (!spec.queryParams?.length) {
    return query;
  }

  const filters = context.getNodeParameter(
    spec.queryCollection ?? "",
    itemIndex,
    {},
  ) as IDataObject;

  for (const apiName of spec.queryParams) {
    const paramName = parameterName(operation, "q", apiName);

    const rawValue = filters[paramName];

    if (rawValue === undefined || rawValue === null || rawValue === "") {
      continue;
    }

    if (spec.queryObjects?.includes(apiName)) {
      const object = parseJson(
        context,
        rawValue,
        `The ${apiName} filter`,
        itemIndex,
      );

      if (object && typeof object === "object" && !Array.isArray(object)) {
        for (const [key, value] of Object.entries(object as IDataObject)) {
          if (value !== undefined && value !== null && value !== "") {
            query[`${apiName}[${key}]`] = value as IDataObject[string];
          }
        }
      }

      continue;
    }

    if (spec.queryArrays?.includes(apiName)) {
      const array = parseJson(
        context,
        rawValue,
        `The ${apiName} filter`,
        itemIndex,
      );

      if (Array.isArray(array) && array.length > 0) {
        query[apiName.replace(/\[\]$/, "")] = array as IDataObject[string];
      }

      continue;
    }

    query[apiName] = rawValue as IDataObject[string];
  }

  return query;
}

function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null || value === "") {
    return true;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (typeof value === "object") {
    return Object.keys(value as IDataObject).length === 0;
  }

  return false;
}

function buildBody(
  context: IExecuteFunctions,
  operation: string,
  spec: EmploymentHeroOperationSpec,
  itemIndex: number,
): IDataObject | undefined {
  const body: IDataObject = {};

  for (const apiName of spec.bodyRequired ?? []) {
    const raw = context.getNodeParameter(
      parameterName(operation, "b", apiName),
      itemIndex,
    );

    const value = spec.bodyJsonFields?.includes(apiName)
      ? parseJson(context, raw, `The ${apiName} field`, itemIndex)
      : raw;

    body[apiName] = value as IDataObject[string];
  }

  if (spec.bodyOptional?.length) {
    const additional = context.getNodeParameter(
      spec.bodyCollection ?? "",
      itemIndex,
      {},
    ) as IDataObject;

    for (const apiName of spec.bodyOptional) {
      const raw = additional[parameterName(operation, "b", apiName)];

      const value = spec.bodyJsonFields?.includes(apiName)
        ? parseJson(context, raw, `The ${apiName} field`, itemIndex)
        : raw;

      if (!isEmpty(value)) {
        body[apiName] = value as IDataObject[string];
      }
    }
  }

  if (Object.keys(body).length === 0) {
    return undefined;
  }

  return body;
}

async function toUploadedFile(
  context: IExecuteFunctions,
  propertyName: string,
  itemIndex: number,
): Promise<IDataObject> {
  const metadata = context.helpers.assertBinaryData(itemIndex, propertyName);

  const data = await context.helpers.getBinaryDataBuffer(
    itemIndex,
    propertyName,
  );

  return {
    value: data,
    options: {
      filename: metadata.fileName,
      contentType: metadata.mimeType,
    },
  } as unknown as IDataObject;
}

async function buildFormData(
  context: IExecuteFunctions,
  operation: string,
  spec: EmploymentHeroOperationSpec,
  itemIndex: number,
): Promise<IDataObject | undefined> {
  const form: IDataObject = {};

  for (const apiName of spec.bodyFileSingles ?? []) {
    const propertyName = String(
      context.getNodeParameter(
        parameterName(operation, "b", apiName),
        itemIndex,
      ),
    );

    form[apiName] = await toUploadedFile(context, propertyName, itemIndex);
  }

  for (const apiName of spec.bodyFileArrays ?? []) {
    const collection = context.getNodeParameter(
      parameterName(operation, "b", apiName),
      itemIndex,
      {},
    ) as IDataObject;

    const entries = (collection.file ?? []) as IDataObject[];

    const files: IDataObject[] = [];

    for (const entry of entries) {
      const propertyName = String(entry.binaryProperty ?? "data");

      files.push(await toUploadedFile(context, propertyName, itemIndex));
    }

    if (files.length === 1) {
      form[apiName] = files[0];
    } else if (files.length > 1) {
      form[apiName] = files;
    }
  }

  if (Object.keys(form).length === 0) {
    return undefined;
  }

  return form;
}

export async function executeEmploymentHeroOperation(
  this: IExecuteFunctions,
  operation: string,
  spec: EmploymentHeroOperationSpec,
  itemIndex: number,
): Promise<IDataObject> {
  let url = `${BASE_URL}${spec.path}`;

  for (const apiName of spec.pathParams ?? []) {
    const value = this.getNodeParameter(
      parameterName(operation, "p", apiName),
      itemIndex,
    );

    url = url.replace(`{${apiName}}`, encodeURIComponent(String(value)));
  }

  const query = buildQuery(this, operation, spec, itemIndex);

  const body = buildBody(this, operation, spec, itemIndex);

  const formData = await buildFormData(this, operation, spec, itemIndex);

  const response = await this.helpers.httpRequestWithAuthentication.call(
    this,
    "employmentHeroOAuth2Api",
    {
      method: spec.method as IHttpRequestMethods,
      url,
      ...(Object.keys(query).length > 0 ? { qs: query } : {}),
      ...(formData ? { formData } : { json: true }),
      ...(body ? { body } : {}),
    },
  );

  return response as IDataObject;
}
