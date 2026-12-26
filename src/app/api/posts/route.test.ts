import { GET } from "./route";

test("lists posts", async () => {
  const response = await GET();
  expect(response.status).toBe(200);
});
