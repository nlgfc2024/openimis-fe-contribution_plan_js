import { PAYMENT_PLAN_FIXED_TYPE_CONF, PAYMENT_PLAN_TYPE, PAYMENT_PLAN_TYPE_LIST } from './constants';

export function isBase64Encoded(str) {
    // Base64 encoded strings can only contain characters from [A-Za-z0-9+/=]
    const base64RegExp = /^[A-Za-z0-9+/=]+$/;
    return base64RegExp.test(str);
}

export function isEmptyObject(obj) {
    return Object.keys(obj).length === 0;
}

// The configured fixed payment plan type, or null when users may choose (an unknown value counts as none).
export function getFixedPaymentPlanType(modulesManager) {
    const defaultType = PAYMENT_PLAN_TYPE.BENEFIT_PLAN;
    const type = modulesManager.getConf('fe-contribution_plan', PAYMENT_PLAN_FIXED_TYPE_CONF, defaultType);
    return PAYMENT_PLAN_TYPE_LIST.includes(type) ? type : null;
}
