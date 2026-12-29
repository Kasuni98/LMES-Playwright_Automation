const requiredEnv = (name) => {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
};

export const VALID_OTP = requiredEnv('LMES_VALID_OTP');

export const USERS = {
    ADMIN: { email: requiredEnv('LMES_ADMIN_EMAIL'), password: requiredEnv('LMES_ADMIN_PASSWORD'), role: 'Admin', dashboardUrl: '/dashboard/admin' },
    HELP_DESK: { email: requiredEnv('LMES_HELP_DESK_EMAIL'), password: requiredEnv('LMES_HELP_DESK_PASSWORD'), role: 'Help Desk', dashboardUrl: '/dashboard/helpdesk' },
    DOCTOR: { email: requiredEnv('LMES_DOCTOR_EMAIL'), password: requiredEnv('LMES_DOCTOR_PASSWORD'), role: 'Doctor', dashboardUrl: '/dashboard/doctor' },
    EXTERNAL_ORG: { email: requiredEnv('LMES_EXTERNAL_ORG_EMAIL'), password: requiredEnv('LMES_EXTERNAL_ORG_PASSWORD'), role: 'Organization', dashboardUrl: '/dashboard/external-org' },
};
