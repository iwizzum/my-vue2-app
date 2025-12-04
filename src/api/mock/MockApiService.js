import { appConfig } from "@/assets/scripts/js/AppConfig";
import { mockDb } from "./MockDb";

export class MockApiService {
  async get(url) {
    // LIST USERS
    if (url === appConfig.API_URL.USERS) {
      return [...mockDb.users];
    }

    // SINGLE USE
    const match = url.match(new RegExp(`^${appConfig.API_URL.USERS}/(\\d+)$`));
    if (match) {
      const id = Number(match[1]);
      const user = mockDb.users.find(u => u.id === id);
      if (!user) throw new Error("User not found");
      return user;
    }

    throw new Error(`Unknown GET ${url}`);
  }


  async post(url, data) {
    switch (url) {
      case appConfig.API_URL.USERS: {
        const newUser = {
          id: mockDb.nextId("users"),
          created_at: new Date().toISOString(),
          ...data
        };

        mockDb.users.push(newUser);
        return newUser;
      }
      case appConfig.API_URL.companies: {
        const newCompany = {
          id: mockDb.nextId("companies"),
          created_at: new Date().toISOString(),
          ...data
        };

        mockDb.companies.push(newCompany);
        return newCompany;
      }
    }

    throw new Error("Unknown POST " + url);
  }

  async put(url, data) {
    let match = url.match(new RegExp(`^${appConfig.API_URL.USERS}/(\\d+)$`));
    if (match) {
      const id = Number(match[1]);
      const index = mockDb.users.findIndex(u => u.id === id);
      if (index === -1) throw new Error("User not found");
      mockDb.users[index] = { ...mockDb.users[index], ...data };
      return mockDb.users[index];
    }

    match = url.match(new RegExp(`^${appConfig.API_URL.USERS}/(\\d+)$`));
    if (match) {
      const id = Number(match[1]);
      const index = mockDb.companies.findIndex(c => c.id === id);
      if (index === -1) throw new Error("Company not found");
      mockDb.companies[index] = { ...mockDb.companies[index], ...data };
      return mockDb.companies[index];
    }

    throw new Error("Unknown PUT " + url);
  }

  async delete(url) {
    const match = url.match(new RegExp(`^${appConfig.API_URL.USERS}/(\\d+)$`));
    if (match) {
      const id = Number(match[1]);
      const index = mockDb.users.findIndex(u => u.id === id);
      if (index === -1) throw new Error("User not found");
      const removed = mockDb.users.splice(index, 1)[0];
      return removed;
    }

    throw new Error("Unknown DELETE " + url);
  }
}
