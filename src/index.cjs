'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	calcVehicleTax: { path: "/rest/vehicle_tax_calc", method: "POST" },
};

/** 자동차세 계산 */
function calcVehicleTax(input, options) {
	return request(OPS.calcVehicleTax, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		calcVehicleTax: bind(calcVehicleTax),
	};
}

module.exports = calcVehicleTax;
module.exports.default = calcVehicleTax;
Object.assign(module.exports, { calcVehicleTax, createClient, ApickError });
