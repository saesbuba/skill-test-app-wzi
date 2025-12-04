import {
  defineInputFields,
  defineCreate,
  type CreatePerform,
  type InferInputData,
  ZObject,
  Bundle,
} from "zapier-platform-core";

const inputFields = defineInputFields([
  { key: "name", label: "Media name", required: true },
  { key: "description", label: "Media description", required: false },
  { key: "url", label: "URL media location", required: true },
]);

const createMedia = (async (zapier: ZObject, bundle: Bundle) => {
  const response = await zapier.request({
    method: "POST",
    url: "https://upload.wistia.com/",
    body: {
      name: bundle.inputData.name,
      url: bundle.inputData.url,
      ...(bundle.inputData.description ? { description: bundle.inputData.description } : {}),
    },
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  return response.data;
}) satisfies CreatePerform<InferInputData<typeof inputFields>>;

export default defineCreate({
  key: "media",
  noun: "Media",
  display: {
    label: "Create Media",
    description: "Creates a new media, probably with input from previous steps.",
  },
  operation: {
    perform: createMedia,
    inputFields,
    sample: {
      id: 141641433,
      hashed_id: "cax2d59nc3",
      progress: 0.0,
      type: "Video",
      archived: false,
      name: "Video 3",
      created: "2025-12-04T00:02:36+00:00",
      updated: "2025-12-04T00:02:36+00:00",
      description: "Video 3 description",
      status: "queued",
      thumbnail: {
        url: "https://fast.wistia.com/assets/images/zebra/elements/dashed-thumbnail.png",
        width: 200,
        height: 120,
      },
      account_id: 2296362,
    },
    cleanInputData: false,
  },
});
