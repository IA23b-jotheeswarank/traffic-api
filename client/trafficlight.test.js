//require supertest
const request = require("supertest");
//url of localserver is assigned to app
const app = "http://localhost:3000";

describe("GET /api/welcome", () => {
    it("welcome message", async () => {
        const res = await request(app).get("/api/welcome");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("Welcome to Traffic-Light!");
        expect(res.body.status).toBe("success");
    });
});

describe("GET /api/trafficlight", () => {
    it("out of order", async () => {
        const res = await request(app).get("/api/trafficlight");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("OUT OF ORDER");
        expect(res.body.status).toBe("success");
    });
});

describe("GET /api/trafficlight/:color", () => {
    it("red", async () => {
        const res = await request(app).get("/api/trafficlight/red");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("DON'T WALK!");
    });

    it("green", async () => {
        const res = await request(app).get("/api/trafficlight/green");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("WALK!");
    });

    it("orange", async () => {
        const res = await request(app).get("/api/trafficlight/orange");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("ATTENTION!");
    });
});