import { defineTrigger, ZObject, Bundle, PollingTriggerPerform } from "zapier-platform-core";

const listMedias: PollingTriggerPerform = async (zapier: ZObject, bundle: Bundle) => {
  const { hashedId, projectId, sortDirection } = bundle.inputData;

  const params: Record<string, any> = {};
  if (hashedId) params.hashed_id = hashedId;
  if (projectId) params.project_id = projectId;
  if (sortDirection !== undefined && sortDirection !== null) params.sort_direction = sortDirection;

  const response = await zapier.request({
    url: "https://api.wistia.com/v1/medias",
    params,
  });

  return response.data;
};

export default defineTrigger({
  key: "media" as const,
  noun: "Media",
  display: {
    label: "New Media",
    description: "Triggers when a new media is created.",
  },
  operation: {
    type: "polling",
    perform: listMedias,
    inputFields: [
      {
        key: "hashedId",
        type: "string",
        dynamic: "media.hashed.id",
        helpText: "Find the media by hashed_id.",
        required: false,
      },
      {
        key: "projectId",
        type: "string",
        helpText: "A hashed ID specifying the project from which you would like to get results.",
        required: false,
      },
      {
        key: "sortDirection",
        type: "number",
        helpText: "Ordering Sort Direction (0 = desc, 1 = asc; default is 1)",
        required: false,
        choices: { "0": 0, "1": 1 },
      },
    ],
    sample: {
      id: 141626568,
      hashed_id: "axnel0grmf",
      progress: 0.0,
      type: "Video",
      archived: false,
      name: "Video 1",
      created: "2025-12-03T18:48:40+00:00",
      updated: "2025-12-03T18:48:40+00:00",
      description: "Video 1 description",
      status: "queued",
      thumbnail: {
        url: "https://fast.wistia.com/assets/images/zebra/elements/dashed-thumbnail.png",
        width: 200,
        height: 120,
      },
      tags: [],
      assets: [],
      project: {
        id: 10269205,
        hashed_id: "ps5611ku14",
        name: "Uploads on 2025-12-03",
      },
    },
    cleanInputData: false,
  },
});
