import { BookingSourceType } from "@buf/srlmgr_api.bufbuild_es/backend/common/v1/common_pb";
import { describe, expect, it } from "vitest";
import { getBookingSourceTypeLabel } from "../bookingSourceType";

describe("booking source type labels", () => {
	it("labels the newly supported source types", () => {
		expect(getBookingSourceTypeLabel(
			BookingSourceType.OFFTRACKS_EXCEEDED,
		)).toBe("Offtracks Exceeded");
		expect(getBookingSourceTypeLabel(
			BookingSourceType.LEGACY_POINTS,
		)).toBe("Legacy Points");
		expect(getBookingSourceTypeLabel(
			BookingSourceType.LEGACY_BONUS_POINTS,
		)).toBe("Legacy Bonus Points");
		expect(getBookingSourceTypeLabel(
			BookingSourceType.LEGACY_PENALTY_POINTS,
		)).toBe("Legacy Penalty Points");
		expect(getBookingSourceTypeLabel(
			BookingSourceType.FINISHED_RACE,
		)).toBe("Finished Race");
	});
});
