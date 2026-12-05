import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { resolveTeamPhoto } from "./team-photo";

describe("local employee portraits", () => {
  test("recovers the old Srinivasa Rao photo link", () => {
    assert.equal(resolveTeamPhoto("https://nium-zenith-blue.lovable.app/__l5e/assets-v1/0a145b30-3a1f-4c8a-990e-c57ce596dbb1/team-slide4.jpg"), "/team/team-slide4.jpg");
  });
  test("recovers Thrilleshwar Rao's photo", () => {
    assert.equal(resolveTeamPhoto("/__l5e/assets-v1/1737323f-9ff4-4edd-b96d-a0bb89a5bed9/thrilleshwar-rao.jpg"), "/team/thrilleshwar-rao.jpg");
  });
  test("preserves replacement photos uploaded through admin", () => {
    const replacement = "https://photos.example.org/new-portrait.jpg";
    assert.equal(resolveTeamPhoto(replacement), replacement);
  });
  test("does not restore a removed photo", () => {
    assert.equal(resolveTeamPhoto(null), null);
  });
});