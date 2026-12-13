import { resolveMappings, updateResultEntry } from "@/api/events";
import {
	ResultEntrySchema,
	ResultEntrySimulationState,
	ResultEntryState,
} from "@buf/srlmgr_api.bufbuild_es/backend/common/v1/common_pb";
import { create } from "@bufbuild/protobuf";
import { describe, expect, it, vi } from "vitest";

const { resolve, update } = vi.hoisted(() => ({
	resolve: vi.fn(),
	update: vi.fn(),
}));

vi.mock("@/api/grpcClients", () => ({
	getImportClient: () => ({ resolveMappings: resolve }),
	getCommandClient: () => ({ updateResultEntry: update }),
}));

describe("resolveMappings", () => {
	it("returns the number of unresolved mappings from the new response", async () => {
		resolve.mockResolvedValue({
			unresolvedMappings: [{}, {}],
		});

		await expect(resolveMappings({ gridId: 4 })).resolves.toBe(2);
		expect(resolve).toHaveBeenCalledWith({ raceGridId: 4 });
	});
});

describe("updateResultEntry", () => {
	it("includes the simulation state in the update request", async () => {
		const resultEntry = create(ResultEntrySchema, {
			id: 12,
			raceGridId: 4,
			driverId: 8,
			carModelVariantId: 3,
			finishingPosition: 2,
			completedLaps: 30,
			fastestLapTimeMs: 95_000,
			incidents: 1,
			state: ResultEntryState.NORMAL,
			adminNotes: "Post-race adjustment",
			simulationState: ResultEntrySimulationState.DNF,
		});

		await updateResultEntry(resultEntry);

		expect(update).toHaveBeenCalledWith(
			expect.objectContaining({
				resultEntryId: 12,
				simulationState: ResultEntrySimulationState.DNF,
			}),
		);
	});
});
