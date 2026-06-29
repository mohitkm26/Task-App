const test = require('node:test'); const assert = require('node:assert/strict');
const { requireTenant, scopedWhere } = require('../dist/src/tenancy/tenant-context');
test('requires tenant and user context', () => { assert.throws(() => requireTenant({ tenantId: 't1' }), /Tenant and user/); });
test('scopes queries by tenant', () => { assert.deepEqual(scopedWhere({ tenantId:'t1', userId:'u1', roles:[] }, { status:'TODO' }), { status:'TODO', tenantId:'t1' }); });
