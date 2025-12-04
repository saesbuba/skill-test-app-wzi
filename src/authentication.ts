import { ZObject, Bundle, Authentication } from "zapier-platform-core";

const test = async (zapier: ZObject, bundle: Bundle) => {
  const response = await zapier.request({
    url: "https://api.wistia.com/v1/account.json",
    headers: {
      Authorization: `Bearer ${bundle.authData.api_token}`,
    },
  });

  return response.data;
};

const authentication: Authentication = {
  type: "custom",
  fields: [
    {
      key: "api_token",
      label: "Wistia API Token",
      type: "string",
      required: true,
      helpText:
        "Your Wistia API token. You can find this in your Wistia account under Settings > API Access. Create a new token if you don't have one.",
    },
  ],
  test,
  // connectionLabel: "{{name}}",
  connectionLabel: "{{bundle.authData.api_token}}",
};

export default authentication;
