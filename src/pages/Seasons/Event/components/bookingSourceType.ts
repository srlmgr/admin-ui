import { BookingSourceType } from "@buf/srlmgr_api.bufbuild_es/backend/common/v1/common_pb";

export function getBookingSourceTypeLabel(
	value: BookingSourceType,
): string {
	switch (value) {
		case BookingSourceType.UNSPECIFIED:
			return "Unspecified";
		case BookingSourceType.FINISH_POS:
			return "Finish Position";
		case BookingSourceType.QUALIFICATION_POS:
			return "Qualification Position";
		case BookingSourceType.LEAST_INCIDENTS:
			return "Least Incidents";
		case BookingSourceType.FASTEST_LAP:
			return "Fastest Lap";
		case BookingSourceType.TOP_N_FINISHERS:
			return "Top N Finishers";
		case BookingSourceType.INCIDENTS_EXCEEDED:
			return "Incidents Exceeded";
		case BookingSourceType.STEWARD_PENALTY:
			return "Steward Penalty";
		case BookingSourceType.TEAM_CONTRIBUTION:
			return "Team Contribution";
		case BookingSourceType.MANUAL_ADJUSTMENT:
			return "Manual Adjustment";
		case BookingSourceType.OFFTRACKS_EXCEEDED:
			return "Offtracks Exceeded";
		case BookingSourceType.LEGACY_POINTS:
			return "Legacy Points";
		case BookingSourceType.LEGACY_BONUS_POINTS:
			return "Legacy Bonus Points";
		case BookingSourceType.LEGACY_PENALTY_POINTS:
			return "Legacy Penalty Points";
		case BookingSourceType.FINISHED_RACE:
			return "Finished Race";
		default:
			return String(value);
	}
}
