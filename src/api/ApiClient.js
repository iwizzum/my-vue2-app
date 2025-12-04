import axios from "axios";
import { appConfig } from "@/assets/scripts/js/AppConfig";
import { MockApiService } from "./mock/MockApiService";

export class ApiClient {
  constructor() {
    this.isMock = appConfig.APP_CONFIG.MOCK_MODE;

    if (this.isMock) {
      this.client = new MockApiService();
    } else {
      this.client = axios.create({
        baseURL: appConfig.APP_CONFIG.BASE_URL,
        headers: { "Content-Type": "application/json" },
        // timeout: 5000, // optional timeout
      });
    }
  }

  delay(ms = 200) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async request(method, url, body = null) {
    if (this.isMock) {
      await this.delay(); // make sure to await the delay
      return this.client[method](url, body);
    }

    try {
      const options = { method, url, data: body };
      const response = await this.client.request(options);
      return response.data; // Axios automatically parses JSON
    } catch (err) {
      // Axios error handling
      if (err.response) {
        // server returned a response outside 2xx
        throw new Error(err.response.data || err.response.statusText);
      } else if (err.request) {
        // no response received
        throw new Error("No response from server");
      } else {
        // something else
        throw err;
      }
    }
  }

  get(url) { return this.request("get", url); }
  post(url, b) { return this.request("post", url, b); }
  put(url, b) { return this.request("put", url, b); }
  delete(url) { return this.request("delete", url); }
}
