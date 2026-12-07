export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CalcVehicleTaxInput {
	/** 차종입니다. `승용`(기본)·`승합`·`화물`·`특수`·`3륜이하` 중 하나입니다. 예: `승용` */
	vehicle_type?: string;
	/** 승용 배기량(cc)입니다. 50~10000 사이 정수이며 `vehicle_type`이 승용일 때 필요합니다. 전기·수소차는 생략하고 `fuel`을 보냅니다. 쉼표와 공백은 지우고 읽습니다(예: `1,998`). 소수점·음수·단위 글자(`cc`)가 있으면 실패합니다. */
	cc?: number;
	/** 연료입니다. `전기`·`수소`이면 배기량 없이 정액으로 계산합니다. 예: `전기` */
	fuel?: string;
	/** 차령(년)입니다. 0~40 사이 정수이며 생략하면 0으로 계산합니다. 비영업용 승용만 경감합니다. 예: `5` */
	car_age_years?: number;
	/** 영업용이면 `true`입니다. 생략하면 비영업용입니다. 영업용 승용은 cc당 18·19·24원이고 차령 경감·지방교육세가 없습니다. */
	business_use?: boolean;
	/** 승합 구분입니다. `고속버스`·`대형전세버스`·`소형전세버스`·`대형일반버스`·`소형일반버스` 중 하나이며 `vehicle_type`이 승합일 때 필요합니다. */
	bus_type?: string;
	/** 화물 적재정량(kg)입니다. `vehicle_type`이 화물일 때 필요합니다. 10,000kg 초과분은 10,000kg마다 영업용 1만원·비영업용 3만원을 더합니다. 예: `5000` */
	load_kg?: number;
	/** 특수차 구분입니다. `small`·`large` 또는 `소형`·`대형`이며 `vehicle_type`이 특수일 때 필요합니다. */
	special_size?: string;
	/** 과세연도입니다. 2011년부터 올해까지의 정수이며 생략하면 올해입니다. 예: `2026` */
	year?: number;
}
/** 자동차세 계산 */
export function calcVehicleTax(input: CalcVehicleTaxInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	calcVehicleTax(input: CalcVehicleTaxInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof calcVehicleTax;
export default main;
