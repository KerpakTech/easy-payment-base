import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BaseGateway } from '../index.js';

describe('@easy-payment/base BaseGateway', () => {
    it('assigns constructor options onto the instance', () => {
        const gw = new BaseGateway({ CLIENT_ID: 'x', region: 'am' });
        assert.equal(gw.CLIENT_ID, 'x');
        assert.equal(gw.region, 'am');
    });

    it('rejects unimplemented card and order methods', async () => {
        const gw = new BaseGateway({});
        await assert.rejects(() => gw.attachCard(), /not implemented/);
        await assert.rejects(() => gw.payOrder(), /not implemented/);
        await assert.rejects(() => gw.freezeOrder(), /not implemented/);
        await assert.rejects(() => gw.depositOrder(), /not implemented/);
        await assert.rejects(() => gw.reverseOrder(), /not implemented/);
        await assert.rejects(() => gw.refundOrder(), /not implemented/);
    });
});
