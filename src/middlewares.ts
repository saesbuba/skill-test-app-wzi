import type {
  BeforeRequestMiddleware,
  HttpRequestOptionsWithUrl,
  ZObject,
  Bundle,
} from "zapier-platform-core";

const addAuthorizationToken: BeforeRequestMiddleware = (
  request: HttpRequestOptionsWithUrl,
  zapier: ZObject,
  bundle: Bundle
) => {
  if (bundle.authData.api_token) {
    request.headers = request.headers || {};
    request.headers["Authorization"] = `Bearer ${bundle.authData.api_token}`;
  }

  return request;
};

export const before = [addAuthorizationToken];
export const after = [];
