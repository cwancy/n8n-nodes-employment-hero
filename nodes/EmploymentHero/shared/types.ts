export interface EmploymentHeroOperationSpec {
  method: string;
  path: string;
  pathParams?: string[];
  queryParams?: string[];
  queryCollection?: string;
  queryArrays?: string[];
  queryObjects?: string[];
  bodyRequired?: string[];
  bodyOptional?: string[];
  bodyCollection?: string;
  bodyJsonFields?: string[];
  bodyFileArrays?: string[];
  bodyFileSingles?: string[];
}
