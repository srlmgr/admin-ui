import {
	ResultEntryState,
	ResultEntrySimulationState,
	type ResultEntry,
} from "@buf/srlmgr_api.bufbuild_es/backend/common/v1/common_pb";
import {
	Col,
	Form,
	Input,
	InputNumber,
	Modal,
	Row,
	Select,
	Switch,
} from "antd";
import { useEffect } from "react";

type EditResultRowFormValues = {
	finishingPosition: number;
	carNumber: string;
	rawDriverName: string;
	startingPosition: number;
	completedLaps: number;
	qualiTimeMs: number;
	fastestLapTimeMs: number;
	incidents: number;
	offtracks: number;
	totalTimeMs: number;
	state: ResultEntry["state"];
	simulationState: ResultEntry["simulationState"];
	adminNotes: string;
	rawTeamName: string;
	rawCarName: string;
	isGuestDriver: boolean;
};

type EditResultRowModalProps = {
	open: boolean;
	row: ResultEntry | null;
	isSaving: boolean;
	onCancel: () => void;
	onSubmit: (updatedRow: ResultEntry) => Promise<void>;
};

function formatStateLabel(state: ResultEntry["state"]): string {
	switch (state) {
		case ResultEntryState.MAPPING_ERROR:
			return "Mapping error";
		case ResultEntryState.NORMAL:
			return "Normal";
		case ResultEntryState.DQ:
			return "DQ";
		case ResultEntryState.IGNORE:
			return "Ignore";
		case ResultEntryState.DNF:
			return "DNF";
		default:
			return "Unspecified";
	}
}

const stateOptions = Object.entries(ResultEntryState)
	.filter((entry) => typeof entry[1] === "number")
	.map(([, value]) => {
		const state = value as ResultEntry["state"];
		return {
			label: formatStateLabel(state),
			value: state,
		};
	});

function formatSimulationStateLabel(
	state: ResultEntry["simulationState"],
): string {
	switch (state) {
		case ResultEntrySimulationState.FINISHED:
			return "Finished";
		case ResultEntrySimulationState.DNF:
			return "DNF";
		case ResultEntrySimulationState.DQ:
			return "DQ";
		case ResultEntrySimulationState.DNS:
			return "DNS";
		default:
			return "Unspecified";
	}
}

const simulationStateOptions = Object.entries(ResultEntrySimulationState)
	.filter((entry) => typeof entry[1] === "number")
	.map(([, value]) => {
		const state = value as ResultEntry["simulationState"];
		return {
			label: formatSimulationStateLabel(state),
			value: state,
		};
	});

export function EditResultRowModal({
	open,
	row,
	isSaving,
	onCancel,
	onSubmit,
}: EditResultRowModalProps) {
	const [form] = Form.useForm<EditResultRowFormValues>();

	useEffect(() => {
		if (!open || !row) {
			return;
		}

		form.setFieldsValue({
			finishingPosition: row.finishingPosition,
			carNumber: row.carNumber,
			rawDriverName: row.rawDriverName,
			startingPosition: row.startingPosition,
			completedLaps: row.completedLaps,
			qualiTimeMs: row.qualiTimeMs,
			fastestLapTimeMs: row.fastestLapTimeMs,
			incidents: row.incidents,
			offtracks: row.offtracks,
			totalTimeMs: row.totalTimeMs,
			state: row.state,
			simulationState: row.simulationState,
			adminNotes: row.adminNotes,
			rawTeamName: row.rawTeamName,
			rawCarName: row.rawCarName,
			isGuestDriver: row.isGuestDriver,
		});
	}, [form, open, row]);

	const handleSubmit = async () => {
		if (!row) {
			return;
		}

		const values = await form.validateFields();
		await onSubmit({
			...row,
			...values,
		});
		form.resetFields();
	};

	return (
		<Modal
			title="Edit result row"
			open={open}
			onCancel={onCancel}
			onOk={() => void handleSubmit()}
			okText="Save"
			okButtonProps={{ loading: isSaving }}
			width={640}
			destroyOnHidden
		>
			<Form form={form} layout="vertical" size="small">
				<Row gutter={8}>
					<Col span={6}>
						<Form.Item label="Pos" name="finishingPosition">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
					<Col span={6}>
						<Form.Item label="#" name="carNumber">
							<Input />
						</Form.Item>
					</Col>
					<Col span={6}>
						<Form.Item label="Start" name="startingPosition">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
					<Col span={6}>
						<Form.Item label="Laps" name="completedLaps">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={8}>
					<Col span={8}>
						<Form.Item label="Raw Driver" name="rawDriverName">
							<Input />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item label="Raw Team" name="rawTeamName">
							<Input />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item label="Raw Car" name="rawCarName">
							<Input />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={8}>
					<Col span={8}>
						<Form.Item label="Quali (ms)" name="qualiTimeMs">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item label="Fastest (ms)" name="fastestLapTimeMs">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
					<Col span={8}>
						<Form.Item label="Total (ms)" name="totalTimeMs">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={8}>
					<Col span={4}>
						<Form.Item label="Inc" name="incidents">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
					<Col span={4}>
						<Form.Item label="Offtracks" name="offtracks">
							<InputNumber min={0} style={{ width: "100%" }} />
						</Form.Item>
					</Col>
					<Col span={4}>
						<Form.Item label="State" name="state">
							<Select options={stateOptions} />
						</Form.Item>
					</Col>
					<Col span={6}>
						<Form.Item
							label="Simulation State"
							name="simulationState"
						>
							<Select options={simulationStateOptions} />
						</Form.Item>
					</Col>
					<Col span={6}>
						<Form.Item
							label="Guest"
							name="isGuestDriver"
							valuePropName="checked"
						>
							<Switch size="small" />
						</Form.Item>
					</Col>
				</Row>

				<Form.Item label="Admin Notes" name="adminNotes">
					<Input.TextArea rows={2} />
				</Form.Item>
			</Form>
		</Modal>
	);
}
