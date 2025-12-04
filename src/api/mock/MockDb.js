export class MockDb {
  constructor() {
    this.reset();
  }

  reset() {
    this.companies = [
      { id: 1, name: "Google", created_at: "2023-01-01" },
      { id: 2, name: "Amazon", created_at: "2023-01-01" }
    ];

    this.users = [
      { id: 1, name: "Alice", email: "alice@gmail.com", company_id: 1, created_at: "2023-01-01" },
      { id: 2, name: "Bob", email: "bob@gmail.com", company_id: 2, created_at: "2023-01-01" },
      { id: 3, name: "Charlie", email: "charlie@gmail.com", company_id: 1, created_at: "2023-01-01" }
    ];
  }

  // Auto ID
  nextId(collection) {
    const list = this[collection];
    return list.length === 0 ? 1 : Math.max(...list.map(x => x.id)) + 1;
  }
}

export const mockDb = new MockDb();
