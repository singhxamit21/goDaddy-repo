import axios from "axios";

const BASE_URL = import.meta.env.VITE_GITHUB_API_URL;
const ORG_NAME = import.meta.env.VITE_ORG_NAME;

export const githubApi = {
  getOrgRepos: async () => {
    const res = await axios.get(`${BASE_URL}/orgs/${ORG_NAME}/repos`);
    return res.data;
  },

  getRepoDetails: async (repoName) => {
    const res = await axios.get(`${BASE_URL}/repos/${ORG_NAME}/${repoName}`);
    return res.data;
  },
};
